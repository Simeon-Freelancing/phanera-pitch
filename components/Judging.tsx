import type { CSSProperties } from 'react';
import { judging } from '@/lib/content';

export function Judging() {
  return (
    <section className="judge dk" id="judging">
      <div className="wrap cols">
        <div><h2>{judging.heading}</h2><p className="lead">{judging.lead}</p></div>
        <div className="crit">
          {judging.criteria.map((c) => (
            <div key={c.name}>
              <b>{c.name}</b><em>{c.points}</em>
              <i style={{ '--w': c.points } as CSSProperties} />
              <span>{c.question}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
