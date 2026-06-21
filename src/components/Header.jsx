import { useState } from 'react';

export default function Header({ downloading, onDownload, saved, onReset, showToast }) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleReset = () => {
    if (showResetConfirm) {
      onReset();
      setShowResetConfirm(false);
      showToast('Resume data cleared.', 'info');
    } else {
      setShowResetConfirm(true);
      setTimeout(() => setShowResetConfirm(false), 3000);
    }
  };

  return (
    <header className="app-header glass" role="banner">
      <div className="header-brand">
        <div className="brand-logo" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="url(#logoGrad)" />
            <path d="M8 10h10M8 14h8M8 18h6M20 18l4 4-4 4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div>
          <h1 className="brand-name gradient-text">ResumeForge</h1>
          <p className="brand-sub">Professional Resume Builder</p>
        </div>
      </div>

      <nav className="header-actions" aria-label="Header actions">
        {saved && (
          <span className="save-indicator" role="status" aria-live="polite">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Saved
          </span>
        )}

        <button
          className={`btn btn-secondary btn-sm ${showResetConfirm ? 'btn-danger' : ''}`}
          onClick={handleReset}
          id="btn-reset"
          title="Clear all resume data"
        >
          {showResetConfirm ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              Confirm Clear?
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 .49-3.51" />
              </svg>
              Reset
            </>
          )}
        </button>

        <button
          className="btn btn-primary btn-sm"
          onClick={onDownload}
          disabled={downloading}
          id="btn-download-pdf"
          aria-label="Download resume as PDF"
        >
          {downloading ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Generating…
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download PDF
            </>
          )}
        </button>
      </nav>
    </header>
  );
}
