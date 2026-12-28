import { NextResponse } from 'next/server';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function validate(values) {
  const errors = {};

  if (values.fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.propertyType !== 'Residential' && values.propertyType !== 'Commercial') {
    errors.propertyType = 'Please select Residential or Commercial.';
  }
  if (values.message.length < 5) {
    errors.message = 'Please describe your property requirements.';
  }

  return errors;
}

/**
 * POST /api/enquiry
 *
 * Validates a contact-form enquiry on the server. When ENQUIRY_WEBHOOK_URL is
 * set, the enquiry is forwarded to that endpoint (Formspree, Make, Zapier,
 * n8n, a CRM or your own API); otherwise it is logged on the server.
 */
export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 },
    );
  }

  const values = {
    fullName: cleanString(payload?.fullName, 120),
    phone: cleanString(payload?.phone, 30),
    email: cleanString(payload?.email, 160),
    propertyType: cleanString(payload?.propertyType, 40),
    message: cleanString(payload?.message, 3000),
  };

  const errors = validate(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const enquiry = {
    ...values,
    submittedAt: new Date().toISOString(),
  };

  console.info(
    '[enquiry]',
    JSON.stringify({
      fullName: enquiry.fullName,
      phone: enquiry.phone,
      email: enquiry.email,
      propertyType: enquiry.propertyType,
      submittedAt: enquiry.submittedAt,
    }),
  );

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...enquiry,
        source: 'smarthomeproperties.in website',
      }),
      signal: controller.signal,
      cache: 'no-store',
    });

    if (!webhookResponse.ok) {
      throw new Error(`Webhook responded with status ${webhookResponse.status}`);
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error('[enquiry] webhook delivery failed:', error);
    return NextResponse.json(
      { ok: false, error: 'We could not deliver your enquiry right now.' },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
