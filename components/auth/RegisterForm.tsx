'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type AccountType = 'customer' | 'worker' | 'business';
type Compliance = { version?: string; title?: string; text?: string };
type ServiceCategory = { id: string; name: string; isOther?: boolean; signupFields?: unknown[] };
type CategoryGroup = { id: string; name: string; subcategories: ServiceCategory[] };

const fieldClass = 'mt-2 w-full rounded-xl border border-[#d8e5dc] bg-white px-4 py-3 text-sm outline-none focus:border-[#0e6b55]';
const labelClass = 'block text-sm font-semibold text-[#173c32]';

export default function RegisterForm() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<AccountType>('customer');
  const [compliance, setCompliance] = useState<Compliance | null>(null);
  const [categoryGroups, setCategoryGroups] = useState<CategoryGroup[]>([]);
  const [categoryError, setCategoryError] = useState('');
  const [complianceError, setComplianceError] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (accountType !== 'worker') return;
    let active = true;
    fetch('/api/auth/compliance', { cache: 'no-store' })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Could not load the worker agreement.');
        if (active) { setCompliance(data); setComplianceError(''); }
      })
      .catch(err => {
        if (active) setComplianceError(err instanceof Error ? err.message : 'Could not load the worker agreement.');
      });
    fetch('/api/auth/categories', { cache: 'no-store' })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Could not load service categories.');
        if (active) setCategoryGroups(Array.isArray(data.groups) ? data.groups : []);
      })
      .catch(err => {
        if (active) setCategoryError(err instanceof Error ? err.message : 'Could not load service categories.');
      });
    return () => { active = false; };
  }, [accountType]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const payload: Record<string, unknown> = {
      fullName: String(form.get('fullName') || ''),
      email: String(form.get('email') || ''),
      phone: String(form.get('phone') || ''),
      password: String(form.get('password') || ''),
      state: String(form.get('state') || ''),
      lga: String(form.get('lga') || ''),
    };

    let action = 'register-customer';
    if (accountType === 'worker') {
      action = 'register-worker';
      payload.categoryId = selectedCategoryId;
      payload.skills = String(form.get('skills') || '');
      payload.yearsExperience = Number(form.get('yearsExperience') || 0);
      payload.skillLevel = String(form.get('skillLevel') || 'BEGINNER');
      payload.complianceAccepted = accepted;
    }
    if (accountType === 'business') {
      action = 'register-business';
      payload.businessDisplayName = String(form.get('businessDisplayName') || '');
      payload.hasCac = form.get('hasCac') === 'on';
      payload.cacNumber = String(form.get('cacNumber') || '');
      payload.bankAccountKind = String(form.get('bankAccountKind') || '');
    }

    try {
      const response = await fetch('/api/auth/' + action, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not create your HANDLY account.');
      router.replace('/account');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create your HANDLY account.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      <label className={labelClass}>
        I want to join HANDLY as
        <select value={accountType} onChange={e => { setAccountType(e.target.value as AccountType); setAccepted(false); }} className={fieldClass}>
          <option value="customer">Customer</option>
          <option value="worker">Service professional</option>
          <option value="business">Business</option>
        </select>
      </label>

      <label className={labelClass}>Full name<input name="fullName" required minLength={2} maxLength={255} autoComplete="name" className={fieldClass} /></label>
      <label className={labelClass}>Email address<input name="email" type="email" required autoComplete="email" className={fieldClass} /></label>
      <label className={labelClass}>Phone number<input name="phone" type="tel" required minLength={7} maxLength={32} autoComplete="tel" className={fieldClass} /></label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>State<input name="state" required className={fieldClass} /></label>
        <label className={labelClass}>LGA<input name="lga" required className={fieldClass} /></label>
      </div>
      <label className={labelClass}>Password<input name="password" type="password" required minLength={8} maxLength={128} autoComplete="new-password" className={fieldClass} /></label>

      {accountType === 'worker' && (
        <div className="space-y-5 rounded-2xl border border-[#e0eae3] bg-[#f7fbf8] p-5">
          <p className="font-bold text-[#0a3028]">Professional details</p>
          <label className={labelClass}>Service category<select required value={selectedCategoryId} onChange={e => setSelectedCategoryId(e.target.value)} className={fieldClass}><option value="">Choose your service</option>{categoryGroups.map(group => <optgroup key={group.id} label={group.name}>{group.subcategories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</optgroup>)}</select></label>
          {categoryError && <p role="alert" className="text-sm text-red-700">{categoryError}</p>}
          <label className={labelClass}>Skills<textarea name="skills" rows={3} placeholder="Describe your skills" className={fieldClass} /></label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>Years of experience<input name="yearsExperience" type="number" min={0} step={1} required className={fieldClass} /></label>
            <label className={labelClass}>Skill level<select name="skillLevel" required className={fieldClass}><option value="BEGINNER">Beginner</option><option value="INTERMEDIATE">Intermediate</option><option value="EXPERT">Expert</option></select></label>
          </div>
          <div className="rounded-xl border border-[#d8e5dc] bg-white p-4">
            <p className="font-semibold text-[#173c32]">{compliance?.title || 'Worker compliance agreement'}</p>
            {complianceError ? <p role="alert" className="mt-2 text-sm text-red-700">{complianceError}</p> : compliance?.text ? <p className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap text-sm leading-6 text-[#596d63]">{compliance.text}</p> : <p className="mt-2 text-sm text-[#6d7d75]">Loading the current HANDLY agreement…</p>}
            {compliance?.version && <p className="mt-2 text-xs text-[#6d7d75]">Agreement version: {compliance.version}</p>}
          </div>
          <label className="flex items-start gap-3 text-sm leading-6 text-[#40584d]">
            <input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} disabled={!compliance?.version || !!complianceError} className="mt-1 h-4 w-4 accent-[#0e6b55]" />
            I have read and agree to the HANDLY worker compliance agreement.
          </label>
        </div>
      )}

      {accountType === 'business' && (
        <div className="space-y-5 rounded-2xl border border-[#e0eae3] bg-[#f7fbf8] p-5">
          <p className="font-bold text-[#0a3028]">Business details</p>
          <label className={labelClass}>Business name<input name="businessDisplayName" required minLength={2} className={fieldClass} /></label>
          <label className="flex items-center gap-3 text-sm text-[#40584d]"><input name="hasCac" type="checkbox" className="h-4 w-4 accent-[#0e6b55]" /> My business is CAC registered</label>
          <label className={labelClass}>CAC number (if registered)<input name="cacNumber" className={fieldClass} /></label>
          <label className={labelClass}>Bank account type<select name="bankAccountKind" className={fieldClass}><option value="">Select if applicable</option><option value="COMPANY">Company account</option><option value="PERSONAL">Personal account</option></select></label>
          <p className="text-xs leading-5 text-[#6d7d75]">HANDLY's backend applies the required business and banking verification rules.</p>
        </div>
      )}

      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button disabled={busy || (accountType === 'worker' && (!accepted || !compliance?.version || !!complianceError || !selectedCategoryId || !!categoryError))} className="button-green w-full justify-center disabled:cursor-not-allowed disabled:opacity-60">{busy ? 'Creating account…' : 'Create HANDLY account'}</button>
      <p className="text-center text-sm text-[#6d7d75]">Already have a HANDLY account? <Link href="/account/login" className="font-semibold text-[#0e6b55]">Sign in</Link></p>
      <p className="text-xs leading-5 text-[#84948b]">Use the same email and password as your HANDLY mobile app account. Partner registration is not offered here because its backend feature flag has not yet been confirmed.</p>
    </form>
  );
}
