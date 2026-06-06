import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-center px-5 py-10"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <span
          className="material-symbols-outlined"
          style={{ fontSize: '40px', color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}
        >
          security
        </span>
        <h1
          className="font-bold tracking-tight"
          style={{ fontSize: '28px', color: 'var(--color-on-surface)' }}
        >
          CyberShield AI
        </h1>
      </div>

      {/* Status Cards */}
      <div className="w-full max-w-sm flex flex-col gap-4 mb-10">
        <div
          className="flex items-center gap-4 p-4 rounded-2xl"
          style={{
            backgroundColor: 'var(--color-surface-container-low)',
            border: '1px solid var(--color-outline-variant)',
          }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--color-secondary-container)' }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '20px', color: 'var(--color-on-secondary-container)', fontVariationSettings: "'FILL' 1" }}
            >
              wifi_protected_setup
            </span>
          </div>
          <div>
            <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-on-surface)' }}>
              Network Scanner
            </p>
            <p style={{ fontSize: '12px', color: 'var(--color-primary)' }}>Safe — No threats detected</p>
          </div>
        </div>

        <div
          className="flex items-center gap-4 p-4 rounded-2xl"
          style={{
            backgroundColor: 'var(--color-surface-container-low)',
            border: '1px solid var(--color-outline-variant)',
          }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'rgba(255,180,171,0.15)' }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '20px', color: 'var(--color-error)', fontVariationSettings: "'FILL' 1" }}
            >
              privacy_tip
            </span>
          </div>
          <div>
            <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-on-surface)' }}>
              Privacy Audit
            </p>
            <p style={{ fontSize: '12px', color: 'var(--color-error)' }}>1 Issue Found</p>
          </div>
        </div>
      </div>

      {/* Hidden entry — "Other Features" */}
      <button
        id="btn-other-features"
        onClick={() => navigate('/pin')}
        className="w-full max-w-sm py-4 rounded-2xl font-semibold transition-all duration-200 active:scale-[0.97]"
        style={{
          backgroundColor: 'var(--color-surface-container)',
          color: 'var(--color-on-surface-variant)',
          border: '1px solid var(--color-outline-variant)',
          fontSize: '16px',
        }}
      >
        Other Features
      </button>

      <p
        className="mt-8 text-center"
        style={{ fontSize: '12px', color: 'var(--color-outline)', maxWidth: '240px' }}
      >
        Your AI-powered safety assistant. All data encrypted.
      </p>
    </div>
  );
}
