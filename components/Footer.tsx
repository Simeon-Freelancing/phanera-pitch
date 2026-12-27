import { footer, site } from '@/lib/content';
import { Mark } from './Mark';

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <div className="brand" style={{ marginBottom: 12 }}><Mark />{site.name}</div>
          <p>{site.location}<br /><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <div>{footer.map((t) => <p key={t}>{t}</p>)}</div>
      </div>
    </footer>
  );
}
