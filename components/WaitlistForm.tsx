'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Loader } from 'lucide-react';

type AccountRole = 'customer' | 'worker' | 'business';
type SignupField = {
  key: string;
  label: string;
  type: 'text' | 'number' | 'select';
  required: boolean;
  options?: string[];
  maxLength?: number;
  hint?: string;
};
type ServiceCategory = {
  id: string;
  slug: string;
  name: string;
  isOther: boolean;
  groupName: string;
  signupFields: SignupField[];
};
type ComplianceDocument = { version: string; title: string; text: string };

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi',
  'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
  'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'FCT',
];

interface WaitlistFormProps {
  defaultType?: AccountRole;
  onSuccess?: () => void;
}

export default function WaitlistForm({ defaultType, onSuccess }: WaitlistFormProps) {
  const [role, setRole] = useState<AccountRole>(defaultType || 'customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [state, setState] = useState('');
  const [lga, setLga] = useState('');
  const [agencyCode, setAgencyCode] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [hasCac, setHasCac] = useState('');
  const [cacNumber, setCacNumber] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [yearsExperience, setYearsExperience] = useState('');
  const [skillLevel, setSkillLevel] = useState('');
  const [otherService, setOtherService] = useState('');
  const [complianceAccepted, setComplianceAccepted] = useState(false);
  const [categoryDetails, setCategoryDetails] = useState<Record<string, string>>({});
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [compliance, setCompliance] = useState<ComplianceDocument | null>(null);
  const [loadingMeta, setLoadingMeta] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (role !== 'worker') return;
    const controller = new AbortController();
    setLoadingMeta(true);
    Promise.all([
      fetch('/api/handly/categories', { signal: controller.signal }).then(async (r) => {
        if (!r.ok) throw new Error('Could not load service categories.');
        return r.json();
      }),
      fetch('/api/handly/compliance', { signal: controller.signal }).then(async (r) => {
        if (!r.ok) throw new Error('Could not load the service-provider agreement.');
        return r.json();
      }),
    ])
      .then(([taxonomy, agreement]) => {
        const flat: ServiceCategory[] = [];
        for (const group of taxonomy.groups || []) {
          for (const sub of group.subcategories || []) {
            flat.push({
              id: sub.id,
              slug: sub.slug,
              name: sub.name,
              isOther: Boolean(sub.isOther),
              groupName: group.name,
              signupFields: Array.isArray(sub.signupFields) ? sub.signupFields : [],
            });
          }
        }
        setCategories(flat);
        setCompliance(agreement);
      })
      .catch((err) => {
        if (err instanceof Error && err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoadingMeta(false));
    return () => controller.abort();
  }, [role]);

  const selectedCategory = useMemo(
    () => categories.find((item) => item.id === categoryId) || null,
    [categories, categoryId],
  );

  const updateCategory = (value: string) => {
    setCategoryId(value);
    setCategoryDetails({});
    setOtherService('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !phone.trim() || !password || !state || !lga.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (password.length < 8) {
      setError('Your password must contain at least 8 characters.');
      return;
    }
    if (role === 'worker') {
      if (!categoryId || !selectedCategory) {
        setError('Select your service category.');
        return;
      }
      if (!yearsExperience || Number(yearsExperience) < 0 || !Number.isInteger(Number(yearsExperience))) {
        setError('Enter your years of experience.');
        return;
      }
      if (!['BEGINNER', 'INTERMEDIATE', 'EXPERT'].includes(skillLevel)) {
        setError('Select your skill level.');
        return;
      }
      if (!complianceAccepted) {
        setError('You must accept the service-provider agreement.');
        return;
      }
      const missing = selectedCategory.signupFields.find(
        (field) => field.required && !String(categoryDetails[field.key] || '').trim(),
      );
      if (missing) {
        setError(`Please provide: ${missing.label}`);
        return;
      }
      if (selectedCategory.isOther && !otherService.trim()) {
        setError('Please describe the service you offer.');
        return;
      }
    }
    if (role === 'business' && !businessName.trim()) {
      setError('Enter your business name.');
      return;
    }
    if (role === 'business' && !['yes', 'no'].includes(hasCac)) {
      setError('Please select whether your business is CAC registered.');
      return;
    }
    if (role === 'business' && hasCac === 'yes' && !cacNumber.trim()) {
      setError('Enter your CAC / RC number.');
      return;
    }

    const payload: Record<string, unknown> = {
      role,
      fullName: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password,
      state,
      lga: lga.trim(),
      ...(agencyCode.trim() ? { agencyCode: agencyCode.trim() } : {}),
    };

    if (role === 'worker' && selectedCategory) {
      const categoryLabel = selectedCategory.isOther && otherService.trim()
        ? `${selectedCategory.groupName} · ${selectedCategory.name}: ${otherService.trim()}`
        : `${selectedCategory.groupName} · ${selectedCategory.name}`;
      payload.skills = categoryLabel;
      payload.category = categoryLabel;
      payload.categoryId = selectedCategory.id;
      payload.yearsExperience = Number(yearsExperience);
      payload.skillLevel = skillLevel;
      payload.complianceAccepted = true;
      payload.categoryDetails = categoryDetails;
    }

    if (role === 'business') {
      payload.businessDisplayName = businessName.trim();
      payload.hasCac = hasCac === 'yes';
      if (hasCac === 'yes') {
        payload.cacNumber = cacNumber.trim();
        payload.bankAccountKind = 'COMPANY';
      } else {
        payload.bankAccountKind = 'PERSONAL';
      }
    }

    setLoading(true);
    try {
      const response = await fetch('/api/handly/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = Array.isArray(result.message)
          ? result.message.join(', ')
          : result.message || 'Account creation failed. Please try again.';
        throw new Error(message);
      }

      setSuccess(true);
      setPassword('');
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Account creation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-handly-200 bg-handly-50 p-6">
        <h3 className="text-lg font-semibold text-handly-900 mb-2">Your HANDLY account is ready.</h3>
        <p className="text-handly-800">
          Your account has been created in HANDLY's main system. You can use the same email and password to sign in to the HANDLY app.
        </p>
        <p className="mt-3 text-sm text-handly-700">
          {role === 'worker'
            ? 'Your service-provider profile will remain pending until the required verification and review steps are completed.'
            : 'Keep your login details safe. You can now continue with HANDLY.'}
        </p>
        <a href="/account" className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-handly-600 px-5 py-3 text-sm font-semibold text-white hover:bg-handly-700">
          Continue to my account <ArrowRight size={17} />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!defaultType && (
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">I want to join HANDLY as a:</label>
          <div className="grid grid-cols-3 gap-2">
            {(['customer', 'worker', 'business'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => { setRole(item); setError(''); }}
                className={`rounded-lg border px-2 py-3 text-sm font-semibold capitalize transition-colors ${role === item ? 'border-handly-600 bg-handly-50 text-handly-800' : 'border-gray-200 text-gray-600 hover:border-handly-300'}`}
              >
                {item === 'worker' ? 'Service provider' : item === 'customer' ? 'Customer' : 'Business'}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <label htmlFor="signup-name" className="mb-1 block text-sm font-medium text-gray-700">Full name *</label>
        <input id="signup-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" placeholder="Your full name" />
      </div>
      <div>
        <label htmlFor="signup-email" className="mb-1 block text-sm font-medium text-gray-700">Email address *</label>
        <input id="signup-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor="signup-phone" className="mb-1 block text-sm font-medium text-gray-700">Phone number *</label>
        <input id="signup-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" placeholder="+234 801 234 5678" />
      </div>
      <div>
        <label htmlFor="signup-password" className="mb-1 block text-sm font-medium text-gray-700">Create password *</label>
        <input id="signup-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" minLength={8} required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" placeholder="At least 8 characters" />
      </div>

      {role === 'business' && (
        <>
          <div>
            <label htmlFor="business-name" className="mb-1 block text-sm font-medium text-gray-700">Business name *</label>
            <input id="business-name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} required className="w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="Your business name" />
          </div>
          <div>
            <label htmlFor="business-cac" className="mb-1 block text-sm font-medium text-gray-700">Is your business CAC registered? *</label>
            <select id="business-cac" value={hasCac} onChange={(e) => setHasCac(e.target.value)} required className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3">
              <option value="">Select an option</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          {hasCac === 'yes' && (
            <div>
              <label htmlFor="business-cac-number" className="mb-1 block text-sm font-medium text-gray-700">CAC / RC number *</label>
              <input id="business-cac-number" value={cacNumber} onChange={(e) => setCacNumber(e.target.value)} required className="w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="Enter CAC / RC number" />
            </div>
          )}
        </>
      )}

      {role === 'worker' && (
        <>
          <div>
            <label htmlFor="worker-category" className="mb-1 block text-sm font-medium text-gray-700">Service category *</label>
            <select id="worker-category" value={categoryId} onChange={(e) => updateCategory(e.target.value)} required disabled={loadingMeta || categories.length === 0} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3">
              <option value="">{loadingMeta ? 'Loading categories…' : 'Select your service'}</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>{item.groupName} — {item.name}</option>
              ))}
            </select>
            {selectedCategory?.isOther && (
              <input value={otherService} onChange={(e) => setOtherService(e.target.value)} className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="Describe the service you offer *" required />
            )}
          </div>
          {selectedCategory?.signupFields.map((field) => (
            <div key={field.key}>
              <label htmlFor={`category-${field.key}`} className="mb-1 block text-sm font-medium text-gray-700">{field.label}{field.required ? ' *' : ''}</label>
              {field.type === 'select' ? (
                <select id={`category-${field.key}`} value={categoryDetails[field.key] || ''} required={field.required} onChange={(e) => setCategoryDetails((prev) => ({ ...prev, [field.key]: e.target.value }))} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3">
                  <option value="">Select an option</option>
                  {(field.options || []).map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              ) : (
                <input id={`category-${field.key}`} type={field.type === 'number' ? 'number' : 'text'} value={categoryDetails[field.key] || ''} required={field.required} maxLength={field.type === 'text' ? (field.maxLength || 128) : undefined} onChange={(e) => setCategoryDetails((prev) => ({ ...prev, [field.key]: e.target.value }))} className="w-full rounded-lg border border-gray-300 px-4 py-3" placeholder={field.hint || field.label} />
              )}
            </div>
          ))}
          <div>
            <label htmlFor="years-experience" className="mb-1 block text-sm font-medium text-gray-700">Years of experience *</label>
            <input id="years-experience" type="number" min="0" step="1" value={yearsExperience} onChange={(e) => setYearsExperience(e.target.value)} required className="w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="e.g. 3" />
          </div>
          <div>
            <label htmlFor="skill-level" className="mb-1 block text-sm font-medium text-gray-700">Skill level *</label>
            <select id="skill-level" value={skillLevel} onChange={(e) => setSkillLevel(e.target.value)} required className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3">
              <option value="">Select your level</option>
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="EXPERT">Expert</option>
            </select>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-sm font-semibold text-gray-900">{compliance?.title || 'Service-provider agreement'}</p>
            {compliance?.text && <p className="mt-2 max-h-36 overflow-y-auto whitespace-pre-wrap text-xs leading-5 text-gray-600">{compliance.text}</p>}
            <label className="mt-3 flex items-start gap-3 text-sm text-gray-700">
              <input type="checkbox" checked={complianceAccepted} onChange={(e) => setComplianceAccepted(e.target.checked)} className="mt-1" />
              <span>I have read and agree to the HANDLY service-provider agreement. *</span>
            </label>
          </div>
        </>
      )}

      <div>
        <label htmlFor="signup-state" className="mb-1 block text-sm font-medium text-gray-700">State *</label>
        <select id="signup-state" value={state} onChange={(e) => setState(e.target.value)} required className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3">
          <option value="">Select your state</option>
          {NIGERIAN_STATES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="signup-lga" className="mb-1 block text-sm font-medium text-gray-700">LGA *</label>
        <input id="signup-lga" value={lga} onChange={(e) => setLga(e.target.value)} required className="w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="Your local government area" />
      </div>
      <div>
        <label htmlFor="agency-code" className="mb-1 block text-sm font-medium text-gray-700">Referral code (optional)</label>
        <input id="agency-code" value={agencyCode} onChange={(e) => setAgencyCode(e.target.value)} className="w-full rounded-lg border border-gray-300 px-4 py-3" placeholder="Enter a referral code if you have one" />
      </div>

      {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <button type="submit" disabled={loading || (role === 'worker' && loadingMeta)} className="flex w-full items-center justify-center gap-2 rounded-lg bg-handly-600 py-3.5 font-semibold text-white transition-colors hover:bg-handly-700 disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? <><Loader size={19} className="animate-spin" /> Creating account…</> : <>Create HANDLY account <ArrowRight size={19} /></>}
      </button>
      <p className="text-center text-xs text-gray-500">
        Already have an account? <a href="/login" className="font-semibold text-handly-700 hover:underline">Sign in here</a> or use the HANDLY mobile app.
      </p>
    </form>
  );
}
