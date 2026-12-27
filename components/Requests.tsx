import { requests } from '@/lib/content';

export function Requests() {
  return (
    <section id="requests">
      <div className="wrap">
        <h2>{requests.heading}</h2>
        <p className="lead">{requests.lead}</p>
        <div className="rfs">
          {requests.items.map((r) => (
            <article key={r.title}><h3>{r.title}</h3><p>{r.problem}</p><p>{r.want}</p></article>
          ))}
        </div>
        <p className="after">{requests.after}</p>
      </div>
    </section>
  );
}
