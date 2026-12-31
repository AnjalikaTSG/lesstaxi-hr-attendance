import { useState } from 'react';

function EyeIcon({ crossed }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {crossed && <path d="M4 4l16 16" />}
    </svg>
  );
}

export function PasswordInput({ label, name, error, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <div className="password">
        <input id={name} name={name} type={visible ? 'text' : 'password'} aria-invalid={Boolean(error)} {...props} />
        <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>
          <EyeIcon crossed={visible} />
        </button>
      </div>
      {error && <small className="error">{error}</small>}
    </div>
  );
}
