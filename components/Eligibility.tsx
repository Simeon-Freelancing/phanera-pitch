import { eligibility as e } from '@/lib/content';

export function Eligibility() {
  return (
    <section className="fit dk tl" id="who">
      <div className="wrap">
        <h2>{e.heading}</h2>
        <div className="cols">
          <div className="yes"><h3>{e.yesTitle}</h3><ul>{e.yes.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="no"><h3>{e.noTitle}</h3><ul>{e.no.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
