import type { Field } from '@/lib/fields';

export function FormField({ field: f, error }: { field: Field; error?: string }) {
  const id = `f-${f.name}`;
  const shared = {
    id,
    name: f.name,
    required: f.required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-err` : undefined,
  };
  const message = error && <p className="err" id={`${id}-err`}>{error}</p>;

  if (f.type === 'checkbox') {
    const link = f.name === 'confirm_accurate' ? ['#rules', 'rules'] : f.name === 'consent_privacy' ? ['#privacy', 'privacy notice'] : null;
    return (
      <>
        <label className="check" htmlFor={id}>
          <input type="checkbox" value="Yes" {...shared} />
          <span>
            {f.label}
            {link && <> <a href={link[0]}>{link[1]}</a>{f.name === 'consent_privacy' ? ' explains.' : '.'}</>}
          </span>
        </label>
        {message}
      </>
    );
  }

  return (
    <div className={f.full ? 'full' : undefined}>
      <label htmlFor={id}>{f.label}{f.hint && <small>{f.hint}</small>}</label>
      {f.type === 'select' ? (
        <select {...shared} defaultValue="">
          <option value="">Choose one</option>
          {f.options!.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : f.type === 'textarea' ? (
        <textarea {...shared} maxLength={f.max} />
      ) : f.type === 'file' ? (
        <input {...shared} type="file" accept="application/pdf,.pdf" />
      ) : (
        <input {...shared} type={f.type} maxLength={f.max ?? 300} placeholder={f.placeholder} autoComplete={f.autoComplete} inputMode={f.inputMode} />
      )}
      {message}
    </div>
  );
}
