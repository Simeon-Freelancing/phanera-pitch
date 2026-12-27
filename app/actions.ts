'use server';

import { Resend } from 'resend';
import { window_ } from '@/lib/content';
import { allFields, HONEYPOT } from '@/lib/fields';
import { clean, deckFile, validate, type Errors } from '@/lib/validate';

export type Result = { ok: true } | { ok: false; message: string; errors?: Errors };

const FAILED =
  'Your application did not go through. Your answers are still here. Please try again, or remove the file and paste a link to your deck instead.';

export async function submitApplication(data: FormData): Promise<Result> {
  // Bots fill the hidden field. Tell them it worked and send nothing.
  if (clean(data.get(HONEYPOT))) return { ok: true };

  if (process.env.ACCEPT_OUTSIDE_DATES !== 'true') {
    const now = Date.now();
    if (now < Date.parse(window_.opens)) return { ok: false, message: 'Applications are not open yet.' };
    if (now >= Date.parse(window_.closes)) return { ok: false, message: 'Applications are now closed.' };
  }

  const errors = validate(data);
  if (Object.keys(errors).length) return { ok: false, message: 'Some answers need your attention.', errors };

  const file = deckFile(data);
  let attachment: Buffer | undefined;
  if (file) {
    attachment = Buffer.from(await file.arrayBuffer());
    if (attachment.subarray(0, 5).toString() !== '%PDF-')
      return { ok: false, message: 'One answer needs your attention.', errors: { deck: 'Please upload a PDF file.' } };
  }

  const { RESEND_API_KEY, APPLICATIONS_FROM, APPLICATIONS_TO } = process.env;
  if (!RESEND_API_KEY || !APPLICATIONS_FROM || !APPLICATIONS_TO) {
    console.error('Application not sent: RESEND_API_KEY, APPLICATIONS_FROM or APPLICATIONS_TO is missing.');
    return { ok: false, message: FAILED };
  }

  const oneLine = (s: string) => s.replace(/\s+/g, ' ');
  const company = oneLine(clean(data.get('company')));
  const text = allFields
    .filter((f) => f.type !== 'file')
    .map((f) => `${f.type === 'checkbox' ? f.name : f.label}\n${clean(data.get(f.name)) || '-'}`)
    .join('\n\n');

  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: APPLICATIONS_FROM,
      to: APPLICATIONS_TO,
      replyTo: clean(data.get('email')),
      subject: `Pitch application: ${company}`,
      text,
      attachments: attachment
        ? [{ filename: `${company.replace(/[^\p{L}\p{N} _-]/gu, '').trim() || 'pitch'} deck.pdf`, content: attachment }]
        : undefined,
    });
    if (error) {
      console.error('Resend rejected the application:', error.name, error.message);
      return { ok: false, message: FAILED };
    }
  } catch (e) {
    console.error('Resend request failed:', e);
    return { ok: false, message: FAILED };
  }
  return { ok: true };
}
