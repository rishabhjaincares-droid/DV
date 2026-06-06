import { useNavigate } from 'react-router-dom';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  showEmergency?: boolean;
  showShieldIcon?: boolean;
}

export default function TopAppBar({
  title = 'S-Connect',
  showBack = false,
  showEmergency = true,
  showShieldIcon = true,
}: TopAppBarProps) {
  const navigate = useNavigate();

  return (
    <header
      className="w-full top-0 sticky z-40 flex items-center justify-between px-5 py-2 pt-safe"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      <div className="flex items-center gap-2">
        {showBack ? (
          <button
            id="btn-back"
            onClick={() => navigate(-1)}
            className="p-2 rounded-full transition-colors active:scale-95"
            style={{ color: 'var(--color-primary)' }}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        ) : showShieldIcon ? (
          <span
            className="material-symbols-outlined"
            style={{ color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}
          >
            security
          </span>
        ) : null}
        <span
          className="font-bold"
          style={{ fontSize: '20px', lineHeight: '1.4', color: 'var(--color-on-surface-variant)' }}
        >
          {title}
        </span>
      </div>

      {showEmergency && (
        <button
          id="btn-emergency"
          onClick={() => navigate('/sos')}
          className="p-2 rounded-full transition-colors active:scale-95"
          style={{
            backgroundColor: 'rgba(255,180,171,0.12)',
            color: 'var(--color-error)',
          }}
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            emergency_home
          </span>
        </button>
      )}
    </header>
  );
}
