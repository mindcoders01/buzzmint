export function Field({ label, name, error, required, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-bold">
        {label}{required && <span className="text-violet"> *</span>}
      </label>
      {children}
      {error && <p role="alert" className="mt-1.5 text-[13px] font-semibold text-red-600">{error}</p>}
    </div>
  );
}

export function Input({ label, name, value, onChange, error, required, type = 'text', placeholder, className, autoComplete }) {
  return (
    <Field label={label} name={name} error={error} required={required} className={className}>
      <input id={`f-${name}`} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={!!error} className={`input ${error ? 'input-error' : ''}`} />
    </Field>
  );
}

export function Select({ label, name, value, onChange, error, required, options, placeholder = 'Select…', className }) {
  return (
    <Field label={label} name={name} error={error} required={required} className={className}>
      <select id={`f-${name}`} name={name} value={value} onChange={onChange} aria-invalid={!!error} className={`input ${error ? 'input-error' : ''}`}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </Field>
  );
}

export function Textarea({ label, name, value, onChange, error, placeholder, className }) {
  return (
    <Field label={label} name={name} error={error} className={className}>
      <textarea id={`f-${name}`} name={name} value={value} onChange={onChange} placeholder={placeholder} rows={4} maxLength={1000} aria-invalid={!!error} className={`input resize-y ${error ? 'input-error' : ''}`} />
    </Field>
  );
}

// Bots ke liye hidden trap field. Insaan ise nahi dekhte.
export function Honeypot({ value, onChange }) {
  return (
    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} /></label>
    </div>
  );
}

export function FormStatus({ status, serverError, onReset, successTitle, successText }) {
  if (status === 'success') {
    return (
      <div role="status" className="grid animate-fade-in place-items-center gap-4 rounded-[28px] bg-mint px-6 py-14 text-center">
        <span className="grid h-16 w-16 animate-pop place-items-center rounded-full bg-violet text-white">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
        </span>
        <h3 className="text-3xl text-mint-deep">{successTitle}</h3>
        <p className="max-w-md text-mint-deep/80">{successText}</p>
        <button type="button" onClick={onReset} className="btn-ghost bg-white">Ek aur form bharein</button>
      </div>
    );
  }
  if (status === 'error' && serverError) {
    return <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{serverError}</p>;
  }
  return null;
}