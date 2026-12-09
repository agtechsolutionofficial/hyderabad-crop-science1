import { useState } from 'react';
// Lazy image with skeleton + graceful fallback so a failed URL never shows a broken icon.
export default function Img({ src, alt, className = '', imgClassName = '', eager = false, ...rest }) {
  const [state, setState] = useState('loading');
  return (
    <div className={`relative overflow-hidden bg-emerald/10 ${className}`}>
      {state === 'loading' && <div className="skeleton absolute inset-0" aria-hidden="true" />}
      {state === 'error' ? (
        <div role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center bg-emerald text-gold/70">
          <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M32 50V26M32 34c-8 0-12-5-12-12 8 0 12 5 12 12zm0 6c8 0 12-5 12-12-8 0-12 5-12 12z" /></svg>
        </div>
      ) : (
        <img
          src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
          onLoad={() => setState('loaded')} onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-700 ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
          {...rest}
        />
      )}
    </div>
  );
}
