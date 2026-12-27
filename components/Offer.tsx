import { offers } from '@/lib/content';

export function Offer() {
  return (
    <section className="offer dk" aria-label="What is on offer">
      <div className="wrap">
        {offers.map((o) => <div key={o.big}><b>{o.big}</b><span>{o.text}</span></div>)}
      </div>
    </section>
  );
}
