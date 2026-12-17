import { NextRequest, NextResponse } from 'next/server';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ContactFormData>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }

    if (name.length > 120 || email.length > 254 || subject.length > 160 || message.length > 5000) {
      return NextResponse.json({ error: 'One or more fields are too long.' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    // Do not claim delivery until a real email or ticket provider is configured.
    console.error('Contact form delivery is not configured; submission was not accepted.');
    return NextResponse.json(
      { error: 'Our contact inbox is not connected yet. Please email handlysupport@gmail.com or contact us on WhatsApp: https://wa.me/2349076530908.' },
      { status: 503 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request. Please try again.' }, { status: 400 });
  }
}
