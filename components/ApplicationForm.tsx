'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { submitApplication } from '@/app/actions';
import { apply, dates, site } from '@/lib/content';
import { consents, groups, HONEYPOT } from '@/lib/fields';
import { validate, type Errors } from '@/lib/validate';
import { FormField } from './FormField';
import { usePhase } from './usePhase';

const DRAFT_KEY = 'phanera-pitch-2027';

export function ApplicationForm() {
  const state = usePhase();
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed' | 'sent'>('idle');

  // Restore unsent answers saved on this device.
  useEffect(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? '{}');
      for (const el of Array.from(form.current!.elements) as HTMLInputElement[]) {
        if (!(el.name in draft) || el.type === 'file') continue;
        if (el.type === 'checkbox') el.checked = draft[el.name];
        else el.value = draft[el.name];
      }
    } catch {}
  }, []);

  useEffect(() => { if (status === 'sent') done.current?.focus(); }, [status]);

  function saveDraft() {
    const draft: Record<string, string | boolean> = {};
    for (const el of Array.from(form.current!.elements) as HTMLInputElement[]) {
      if (!el.name || el.type === 'file' || el.name === HONEYPOT) continue;
      draft[el.name] = el.type === 'checkbox' ? el.checked : el.value;
    }
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); } catch {}
  }

  function showErrors(found: Errors) {
    setErrors(found);
    const count = Object.keys(found).length;
    setMessage(count === 1 ? 'One answer needs your attention.' : `${count} answers need your attention.`);
    // Focus the first problem in page order.
    const first = (Array.from(form.current!.elements) as HTMLInputElement[]).find((el) => found[el.name]);
    first?.focus();
  }

  // onSubmit rather than <form action>, because React clears the form after an action, even a failed one.
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(form.current!);
    const found = validate(data);
    if (Object.keys(found).length) return showErrors(found);

    setErrors({});
    setStatus('sending');
    setMessage('Please keep this page open while your deck uploads.');
    try {
      const result = await submitApplication(data);
      if (result.ok) {
        try { localStorage.removeItem(DRAFT_KEY); } catch {}
        setStatus('sent');
        return;
      }
      setStatus('failed');
      if (result.errors) showErrors(result.errors);
      else setMessage(result.message);
    } catch {
      setStatus('failed');
      setMessage('Your application did not go through. Your answers are still here. Check your connection and try again, or remove the file and paste a link to your deck instead.');
    }
  }

  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  const waiting = !state || (state.phase !== 'open' && !state.test);
  const closed = state?.phase === 'closed' && !state.test;
  const buttonText = status === 'sending' ? 'Sending…'
    : state?.phase === 'soon' && !state.test ? `Applications open on ${dates.open}`
    : status === 'failed' ? 'Try again' : 'Send application';

  if (status === 'sent')
    return <div className="done" ref={done} tabIndex={-1}><h3>{apply.doneTitle}</h3><p>{apply.done} {mail}.</p></div>;

  return (
    <>
      {closed && <div className="done"><h3>{apply.closedTitle}</h3><p>{apply.closed} {mail}.</p></div>}
      <form ref={form} noValidate onSubmit={onSubmit} onInput={saveDraft} hidden={closed}>
        <p className="hp" aria-hidden="true">
          <label>Leave this empty <input name={HONEYPOT} tabIndex={-1} autoComplete="off" /></label>
        </p>
        {groups.map((g) => (
          <fieldset key={g.legend}>
            <legend>{g.legend}</legend>
            <div className="row">
              {g.fields.map((f) => <FormField key={f.name} field={f} error={errors[f.name]} />)}
            </div>
          </fieldset>
        ))}
        {consents.map((f) => <FormField key={f.name} field={f} error={errors[f.name]} />)}
        <button className="btn" type="submit" disabled={waiting || status === 'sending'}>{buttonText}</button>
        <p id="msg" role="status">{message}</p>
        <p className="note">{apply.note}</p>
      </form>
    </>
  );
}
