import {FC, FormEvent, memo, useState} from 'react';

import {contact} from '../../../data/data';
import {ContactType} from '../../../data/dataDef';

const endpoint = process.env.NEXT_PUBLIC_CONTACT_URL;

const ContactForm: FC = memo(() => {
  const [status, setStatus] = useState<'idle' | 'draft' | 'sending' | 'sent' | 'error'>('idle');
  const sending = status === 'sending';
  const recipient = contact.items.find(item => item.type === ContactType.Email);
  if (!recipient?.href) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (sending) return;
    if (endpoint) {
      setStatus('sending');
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(Object.fromEntries(fields)),
          signal: controller.signal,
        });
        if (response.status !== 204) throw new Error('Submission unconfirmed');
        form.reset();
        setStatus('sent');
      } catch {
        setStatus('error');
      } finally {
        window.clearTimeout(timeout);
      }
      return;
    }
    const body = `${fields.get('message')}\r\n\r\n${fields.get('name')} <${fields.get('email')}>`;
    setStatus('draft');
    window.location.href = `${recipient.href}?subject=Portfolio%20inquiry&body=${encodeURIComponent(body)}`;
  };

  const inputClasses =
    'bg-neutral-700 border-0 focus:border-0 focus:outline-none focus:ring-1 focus:ring-orange-600 rounded-md placeholder:text-neutral-400 placeholder:text-sm text-neutral-200 text-sm';

  return (
    <form
      className="grid min-h-[320px] grid-cols-1 gap-y-4"
      method="POST"
      onChange={() => setStatus('idle')}
      onSubmit={handleSubmit}>
      <input
        aria-label="Name"
        className={inputClasses}
        disabled={sending}
        maxLength={100}
        name="name"
        placeholder="Name"
        required
        type="text"
      />
      <input
        aria-label="Email"
        autoComplete="email"
        className={inputClasses}
        disabled={sending}
        maxLength={254}
        name="email"
        placeholder="Email"
        required
        type="email"
      />
      <textarea
        aria-label="Message"
        className={inputClasses}
        disabled={sending}
        maxLength={250}
        name="message"
        placeholder="Message"
        required
        rows={6}
      />
      <input autoComplete="off" hidden name="website" tabIndex={-1} />
      {!endpoint && (
        <p className="text-sm text-neutral-300" id="draft-help">
          You’ll review and send your message in your email app.
        </p>
      )}
      <button
        aria-describedby={endpoint ? undefined : 'draft-help'}
        className="w-max rounded-full border-2 border-orange-600 bg-stone-900 px-4 py-2 text-sm font-medium text-white shadow-md outline-none hover:bg-stone-800 focus:ring-2 focus:ring-orange-600 focus:ring-offset-2 focus:ring-offset-stone-800"
        disabled={sending}
        type="submit">
        {endpoint ? (sending ? 'Sending…' : 'Send Message') : 'Open email draft'}
      </button>
      <p className="text-sm text-neutral-200" role="status">
        {status === 'sent' && 'Thanks! Your message was accepted for delivery.'}
        {status === 'error' && `I couldn’t confirm delivery. Please email ${recipient.text} directly.`}
        {status === 'draft' && (
          <>
            Send the draft in your email app. If it didn’t open, copy your message and email{' '}
            <strong>{recipient.text}</strong> directly.
          </>
        )}
      </p>
    </form>
  );
});

ContactForm.displayName = 'ContactForm';
export default ContactForm;
