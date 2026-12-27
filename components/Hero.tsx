import { hero, phoneChat, site } from '@/lib/content';
import { Mark } from './Mark';
import { Status } from './Status';

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="copy">
          <h1>{site.title}</h1>
          <p>{hero.intro}</p>
          <div className="cta">
            <a className="btn" href="#apply">{hero.primaryCta}</a>
            <a className="btn ghost" href="#requests">{hero.secondaryCta}</a>
          </div>
          <Status />
        </div>
        <div className="art" role="img" aria-label={phoneChat.label}>
          <Mark style={{ '--l': '#1B6F68', '--s': 'transparent' } as React.CSSProperties} />
          <div className="phone">
            <div className="screen">
              <div className="bar">{phoneChat.title}<small>{phoneChat.subtitle}</small></div>
              <div className="chat">
                {phoneChat.messages.map((m) => (
                  <div key={m.text} className={m.mine ? 'me' : undefined}>
                    {m.reading && <b>{m.reading}</b>}{m.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
