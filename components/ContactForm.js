'use client';

import { useState } from 'react';
import { SITE } from '@/lib/site';

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  email: '',
  propertyType: '',
  message: '',
};

// Error keys double as the shared suffix for each field's error element id
// (e.g. error key "name" -> input #field-name + message #error-name).
const FIELD_IDS = {
  name: 'field-name',
  phone: 'field-phone',
  email: 'field-email',
  type: 'field-type',
  message: 'field-message',
};

// Maps form value keys to their validation error key.
const ERROR_KEY_BY_FIELD = {
  fullName: 'name',
  phone: 'phone',
  email: 'email',
  propertyType: 'type',
  message: 'message',
};

function validate(values) {
  const errors = {};

  if (values.fullName.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.propertyType !== 'Residential' && values.propertyType !== 'Commercial') {
    errors.type = 'Please select Residential or Commercial.';
  }
  if (values.message.trim().length < 5) {
    errors.message = 'Please describe your property requirements.';
  }

  return errors;
}

const inputClass =
  'w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

/**
 * Enquiry form ported from the Stitch design. Client-side validation mirrors
 * the original rules; valid submissions are POSTed to /api/enquiry, which
 * forwards them to ENQUIRY_WEBHOOK_URL when configured.
 */
export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [submittedName, setSubmittedName] = useState('');

  const handleChange = (field) => (event) => {
    const { value } = event.target;
    const errorKey = ERROR_KEY_BY_FIELD[field];
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[errorKey]) return prev;
      const next = { ...prev };
      delete next[errorKey];
      return next;
    });
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const errorKeys = Object.keys(nextErrors);
    if (errorKeys.length > 0) {
      setStatus('idle');
      const firstField = document.getElementById(FIELD_IDS[errorKeys[0]]);
      if (firstField) firstField.focus();
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) throw new Error('Request failed');

      setSubmittedName(values.fullName.trim().split(/\s+/)[0]);
      setValues(INITIAL_VALUES);
      setStatus('success');
    } catch (error) {
      setStatus('error');
    }
  };

  const errorSpan = (field) => (
    <span
      id={`error-${field}`}
      className="font-body text-body-sm text-light-error"
      hidden={!errors[field]}
    >
      {errors[field] || ''}
    </span>
  );

  const ariaProps = (field) => ({
    'aria-invalid': errors[field] ? 'true' : undefined,
    'aria-describedby': errors[field] ? `error-${field}` : undefined,
  });

  return (
    <form
      id="enquiry-form"
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-gutter-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface">Full Name</span>
          <input
            id="field-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={handleChange('fullName')}
            className={inputClass}
            {...ariaProps('name')}
          />
          {errorSpan('name')}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface">Phone Number</span>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={values.phone}
            onChange={handleChange('phone')}
            className={inputClass}
            {...ariaProps('phone')}
          />
          {errorSpan('phone')}
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface">Email Address</span>
          <input
            id="field-email"
            name="email"
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange('email')}
            className={inputClass}
            {...ariaProps('email')}
          />
          {errorSpan('email')}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface">
            Property Requirement
          </span>
          <select
            id="field-type"
            name="propertyType"
            required
            value={values.propertyType}
            onChange={handleChange('propertyType')}
            className={inputClass}
            {...ariaProps('type')}
          >
            <option value="">Select requirement</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
          </select>
          {errorSpan('type')}
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-light-on-surface">
          Message / Property Requirements
        </span>
        <textarea
          id="field-message"
          name="message"
          rows="4"
          required
          maxLength={2000}
          placeholder="Tell us whether you are looking to buy or sell plots, constructed houses, or commercial properties..."
          value={values.message}
          onChange={handleChange('message')}
          className={inputClass}
          {...ariaProps('message')}
        />
        {errorSpan('message')}
      </label>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="magnetic-btn inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg transition-transform duration-state-change hover:bg-dark-primary-container hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-wait disabled:opacity-70"
        >
          <span>{status === 'submitting' ? 'Sending Enquiry…' : 'Submit Enquiry'}</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            send
          </span>
        </button>
      </div>

      <div
        id="form-confirmation"
        hidden={status !== 'success'}
        role="status"
        aria-live="polite"
        className="rounded-lg bg-light-surface-container-low border border-accent p-gutter-lg flex flex-col gap-gutter-xs"
      >
        <span className="font-title text-title-md text-light-primary">
          {submittedName ? `Thank you, ${submittedName} — your enquiry has been received.` : 'Thank you — your enquiry has been received.'}
        </span>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Our team will review your property requirements and get back to you shortly. For
          anything urgent, call{' '}
          <a href={SITE.phoneHref} className="font-semibold text-light-primary underline underline-offset-4">
            {SITE.phoneDisplay}
          </a>{' '}
          now.
        </p>
      </div>

      <div
        hidden={status !== 'error'}
        role="alert"
        className="rounded-lg bg-light-surface-container-low border border-light-error p-gutter-lg flex flex-col gap-gutter-xs"
      >
        <span className="font-title text-title-md text-light-error">
          We could not send your enquiry.
        </span>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Please try again in a moment, or call{' '}
          <a href={SITE.phoneHref} className="font-semibold text-light-primary underline underline-offset-4">
            {SITE.phoneDisplay}
          </a>{' '}
          to speak with our team directly.
        </p>
      </div>
    </form>
  );
}
