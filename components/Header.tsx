import { nav, site } from '@/lib/content';
import { Mark } from './Mark';

export function Header() {
  return (
    <header>
      <div className="wrap">
        <div className="brand"><Mark />{site.name}</div>
        <nav aria-label="Main">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a className="btn" href="#apply">Apply</a>
        </nav>
      </div>
    </header>
  );
}
