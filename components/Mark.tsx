import type { CSSProperties } from 'react';

// The Phanera logo. Override --l (left petal) or --s (stem) through `style`.
export function Mark({ style }: { style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" style={style}>
      <ellipse cx="135" cy="190" rx="65" ry="140" transform="rotate(-20 135 190)" fill="var(--l,#1B6F68)" />
      <ellipse cx="262" cy="190" rx="68" ry="140" transform="rotate(22 262 190)" fill="#D9822B" fillOpacity=".85" />
      <rect x="195" y="80" width="10" height="276" fill="var(--s,#0F2E33)" />
    </svg>
  );
}
