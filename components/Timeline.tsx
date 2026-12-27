import { timeline } from '@/lib/content';

export function Timeline() {
  return (
    <section className="dates" id="dates">
      <div className="wrap">
        <h2>{timeline.heading}</h2>
        <ol className="steps">
          {timeline.steps.map((s) => (
            <li key={s.when} className={s.key ? 'hot' : undefined}><b>{s.when}</b><span>{s.what}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
