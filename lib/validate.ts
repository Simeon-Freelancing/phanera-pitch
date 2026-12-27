// Runs in the browser for quick feedback, and again on the server where it counts.
import { allFields, MAX_DECK_MB } from './fields';

export type Errors = Record<string, string>;
const DEFAULT_MAX = 300;

export const clean = (v: FormDataEntryValue | null) =>
  typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim() : '';

export function deckFile(data: FormData): File | null {
  const f = data.get('deck');
  return f && typeof f !== 'string' && f.size > 0 ? f : null;
}

export function validate(data: FormData): Errors {
  const errors: Errors = {};
  for (const f of allFields) {
    if (f.type === 'file') continue;
    const value = clean(data.get(f.name));
    if (!value) {
      if (f.required) errors[f.name] = f.type === 'checkbox' ? 'Please tick this box to apply.' : 'Please fill this in.';
    } else if (f.type === 'email' && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value)) {
      errors[f.name] = 'Please check this email address.';
    } else if (f.options && !f.options.includes(value)) {
      errors[f.name] = 'Please choose one of the options.';
    } else if (value.length > (f.max ?? DEFAULT_MAX)) {
      errors[f.name] = 'This answer is too long.';
    }
  }
  const file = deckFile(data);
  const link = clean(data.get('deck_link'));
  if (!file && !link) errors.deck = 'Please upload your deck or paste a link to it.';
  else if (file && !/\.pdf$/i.test(file.name)) errors.deck = 'Please upload a PDF file.';
  else if (file && file.size > MAX_DECK_MB * 1024 * 1024)
    errors.deck = `This file is over ${MAX_DECK_MB} MB. Save a smaller PDF, or remove it and paste a link.`;
  else if (link && !/^(https?:\/\/)?[^\s.]+\.\S+$/i.test(link)) errors.deck_link = 'Please check this link.';
  return errors;
}
