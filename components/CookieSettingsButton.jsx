'use client';

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('elortech:cookie-settings'))}
      style={{ font: '600 16px var(--font-body), Arial, sans-serif', background: '#14213D', color: '#F7F6F2', border: 0, padding: '13px 24px', borderRadius: 999, cursor: 'pointer', minHeight: 44, marginTop: 16 }}
    >
      Change my cookie choice
    </button>
  );
}
