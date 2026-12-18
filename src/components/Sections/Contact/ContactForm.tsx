import {CheckCircleIcon} from '@heroicons/react/24/outline';
import {FC, FormEvent, memo, useEffect, useRef, useState} from 'react';

import {contact} from '../../../data/data';
import {ContactType} from '../../../data/dataDef';

const endpoint = process.env.NEXT_PUBLIC_CONTACT_URL;
const messageLimit = 2000;

const validate = (form: HTMLFormElement) => {
  const fields = new FormData(form);
  const email = form.elements.namedItem('email') as HTMLInputElement;
  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {};
  if (!String(fields.get('name')).trim()) errors.name = 'What should I call you? A first name is plenty.';
  if (!email.value.trim()) {
    errors.email = 'I’d love to reply. What’s your email address?';
  } else if (email.validity.typeMismatch || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email.value)) {
    errors.email = 'Could you double-check your email? It should look like alex@example.com.';
  }
  if (!String(fields.get('message')).trim()) errors.message = 'Tell me a little about your project or opportunity.';
  return errors;
};

const ContactForm: FC = memo(() => {
  const [status, setStatus] = useState<'idle' | 'draft' | 'sending' | 'sent' | 'error'>('idle');
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [firstName, setFirstName] = useState('');
  const [messageLength, setMessageLength] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const restart = useRef(false);

  useEffect(() => {
    if (status === 'sent') heading.current?.focus();
    if (restart.current) {
      nameInput.current?.focus();
      restart.current = false;
    }
  }, [status]);

  const sending = status === 'sending';
  const recipient = contact.items.find(item => item.type === ContactType.Email);
  if (!recipient?.href) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (sending) return;
    const problems = validate(form);
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      const field = form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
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
        setFirstName(
          String(fields.get('name') ?? '')
            .trim()
            .split(/\s+/)[0],
        );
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

  const buttonClasses =
    'w-max rounded-full border-2 border-orange-600 bg-stone-900 px-4 py-2 text-sm font-medium text-white shadow-md outline-none hover:bg-stone-800 focus:ring-2 focus:ring-orange-600 focus:ring-offset-2 focus:ring-offset-stone-800';

  if (status === 'sent') {
    return (
      <div className="flex min-h-[320px] flex-col items-start justify-center gap-4 rounded-lg bg-neutral-900/50 p-6 text-neutral-200 sm:p-8">
        <h3 className="flex items-center gap-2 text-xl font-bold text-white outline-none" ref={heading} tabIndex={-1}>
          <CheckCircleIcon aria-hidden="true" className="h-7 w-7 text-orange-500" />
          Message sent!
        </h3>
        <p className="break-words [overflow-wrap:anywhere]">
          Thanks{firstName && `, ${firstName}`}! Your message is on its way.
        </p>
        <p>I’ve automated quite a bit around here, but I still reply to emails myself.</p>
        <button
          className={buttonClasses}
          onClick={() => {
            restart.current = true;
            setFirstName('');
            setMessageLength(0);
            setStatus('idle');
          }}
          type="button">
          Send another message
        </button>
      </div>
    );
  }

  const inputClasses =
    'rounded-md border border-neutral-400 bg-neutral-700 text-base text-white focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-300';

  return (
    <form
      className="grid min-h-[320px] grid-cols-1 gap-y-4"
      method="POST"
      noValidate
      onChange={event => {
        setStatus('idle');
        if (Object.keys(errors).length) setErrors(validate(event.currentTarget));
      }}
      onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-white" htmlFor="contact-name">
          What’s your name?
        </label>
        <input
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          aria-invalid={!!errors.name}
          className={inputClasses}
          disabled={sending}
          id="contact-name"
          maxLength={100}
          name="name"
          ref={nameInput}
          required
          type="text"
        />
        {errors.name && (
          <p className="text-sm text-orange-300" id="contact-name-error">
            {errors.name}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-white" htmlFor="contact-email">
          What’s your email address?
        </label>
        <input
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          aria-invalid={!!errors.email}
          autoComplete="email"
          className={inputClasses}
          disabled={sending}
          id="contact-email"
          maxLength={254}
          name="email"
          required
          type="email"
        />
        {errors.email && (
          <p className="text-sm text-orange-300" id="contact-email-error">
            {errors.email}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-white" htmlFor="contact-message">
          What are you working on?
        </label>
        <textarea
          aria-describedby={errors.message ? 'contact-message-error contact-count' : 'contact-count'}
          aria-invalid={!!errors.message}
          className={inputClasses}
          disabled={sending}
          id="contact-message"
          maxLength={messageLimit}
          name="message"
          onChange={event => setMessageLength(event.currentTarget.value.length)}
          required
          rows={8}
        />
        <p
          aria-atomic="true"
          className="text-right text-sm tabular-nums text-neutral-300"
          id="contact-count"
          role="status">
          {messageLength.toLocaleString('en-US')} / {messageLimit.toLocaleString('en-US')}
          <span className="sr-only"> characters</span>
        </p>
        {errors.message && (
          <p className="text-sm text-orange-300" id="contact-message-error">
            {errors.message}
          </p>
        )}
      </div>
      <input autoComplete="off" hidden name="website" tabIndex={-1} />
      {!endpoint && (
        <p className="text-sm text-neutral-300" id="draft-help">
          You’ll review and send your message in your email app.
        </p>
      )}
      <button
        aria-describedby={endpoint ? undefined : 'draft-help'}
        className={buttonClasses}
        disabled={sending}
        type="submit">
        {endpoint ? (sending ? 'Sending…' : 'Send it my way') : 'Open email draft'}
      </button>
      <p className="text-sm text-neutral-200" role="status">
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
