import { useState } from 'react';
import './contact-form.css';

const EMAIL_ADDRESS = 'hemanth@aequitasai.com';
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'company', label: 'Company', type: 'text', autoComplete: 'organization' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
];

const buildMailto = ({ name, company, email, workflow }) => {
  const subject = `Workflow enquiry from ${company}`;
  const body = `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\nWorkflow:\n${workflow}`;
  return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

function ContactHero() {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Without a form backend, hand the message to the visitor's email app.
    if (!ENDPOINT) {
      window.location.href = buildMailto(data);
      setStatus('drafted');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section className="contact-page-hero relative py-20 sm:py-28" id="contact">
      <div className="contact-form-shell">
        <header className="contact-form-heading">
          <h1>Tell us the workflow.</h1>
          <p>
            Describe the work, and the systems it touches. You can also write to{' '}
            <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>.
          </p>
        </header>

        <form className="contact-form" onSubmit={handleSubmit}>
          {FIELDS.map((field) => (
            <label key={field.name}>
              <span>{field.label}</span>
              <input name={field.name} type={field.type} autoComplete={field.autoComplete} required />
            </label>
          ))}
          <label>
            <span>The workflow</span>
            <textarea name="workflow" rows={5} required />
          </label>

          <button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : ENDPOINT ? 'Send' : 'Open email draft'}
          </button>

          <p className="contact-form-status" role="status">
            {status === 'drafted' && `Your email app should open with the message filled in. It is not sent until you send it. If nothing opens, write to ${EMAIL_ADDRESS}.`}
            {status === 'sent' && 'Message sent. We usually reply within one business day.'}
            {status === 'failed' && `The message did not send. Please email ${EMAIL_ADDRESS}.`}
          </p>
        </form>
      </div>
    </section>
  );
}

export default ContactHero;
