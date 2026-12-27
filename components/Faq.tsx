'use client';

import { useEffect } from 'react';
import { faq } from '@/lib/content';

export function Faq() {
  // Links to #rules or #privacy open the matching panel.
  useEffect(() => {
    const open = () => {
      const el = document.getElementById(location.hash.slice(1));
      if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView(); }
    };
    open();
    addEventListener('hashchange', open);
    return () => removeEventListener('hashchange', open);
  }, []);

  return (
    <section id="questions" className="dk tl">
      <div className="wrap">
        <h2>{faq.heading}</h2>
        <div className="qa">
          {faq.questions.map((x, i) => (
            <details key={x.q} open={i === 0}><summary>{x.q}</summary><div><p>{x.a}</p></div></details>
          ))}
          <details id="rules">
            <summary>{faq.rulesTitle}</summary>
            <div><ul>{faq.rules.map((r) => <li key={r}>{r}</li>)}</ul></div>
          </details>
          <details id="privacy">
            <summary>{faq.privacyTitle}</summary>
            <div>
              {faq.privacy.map((p) => (
                <p key={p.title}>
                  <strong>{p.title}</strong> {p.text}
                  {p.link && <> <a href={p.link.href}>{p.link.label}</a>.</>}
                </p>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
