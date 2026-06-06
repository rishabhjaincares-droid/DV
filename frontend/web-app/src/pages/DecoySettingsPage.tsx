import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIncident } from '../services/api';

export default function DecoySettingsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [syncCloud, setSyncCloud] = useState(false);
  const [pinChangeSent, setPinChangeSent] = useState(false);

  // Defense 2: PIN change trap — shows "Success" but silently triggers SOS
  const handlePinChange = () => {
    createIncident('decoy_pin_change').catch(console.error);
    setTimeout(() => setPinChangeSent(true), 600);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200"
      style={{ backgroundColor: value ? 'var(--color-primary)' : 'var(--color-surface-container-highest)' }}
    >
      <span
        className="inline-block h-5 w-5 transform rounded-full transition-transform duration-200"
        style={{ backgroundColor: '#fff', transform: value ? 'translateX(22px)' : 'translateX(2px)' }}
      />
    </button>
  );

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      <header
        className="sticky top-0 z-40 flex items-center gap-3 px-5 py-3 pt-safe"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <button onClick={() => navigate('/decoy')} className="p-2 rounded-full" style={{ color: 'var(--color-on-surface-variant)' }}>
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-on-surface)' }}>Settings</h1>
      </header>

      <main className="flex-1 px-5 py-4 flex flex-col gap-4">
        {/* Appearance */}
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-surface-container)' }}>
          <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-outline)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Appearance
          </p>
          <div className="flex items-center justify-between py-2">
            <div>
              <p style={{ fontSize: '15px', color: 'var(--color-on-surface)', fontWeight: 500 }}>Dark Mode</p>
              <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>Use dark theme</p>
            </div>
            <Toggle value={darkMode} onChange={() => setDarkMode((v) => !v)} />
          </div>
          <div style={{ height: '1px', backgroundColor: 'var(--color-surface-variant)', margin: '8px 0' }} />
          <div className="flex items-center justify-between py-2">
            <div>
              <p style={{ fontSize: '15px', color: 'var(--color-on-surface)', fontWeight: 500 }}>Notifications</p>
              <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>Push reminders</p>
            </div>
            <Toggle value={notifications} onChange={() => setNotifications((v) => !v)} />
          </div>
        </div>

        {/* Sync */}
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-surface-container)' }}>
          <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-outline)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Sync
          </p>
          <div className="flex items-center justify-between py-2">
            <div>
              <p style={{ fontSize: '15px', color: 'var(--color-on-surface)', fontWeight: 500 }}>Cloud Sync</p>
              <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>Backup notes automatically</p>
            </div>
            <Toggle value={syncCloud} onChange={() => setSyncCloud((v) => !v)} />
          </div>
        </div>

        {/* Security — Decoy Trap: PIN change does nothing real */}
        <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--color-surface-container)' }}>
          <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-outline)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Security
          </p>
          {pinChangeSent ? (
            <div
              className="flex items-center gap-3 py-3 px-4 rounded-xl"
              style={{ backgroundColor: 'rgba(173,198,255,0.1)', border: '1px solid var(--color-outline-variant)' }}
            >
              <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              <p style={{ fontSize: '14px', color: 'var(--color-primary)', fontWeight: 600 }}>Success: PIN Changed</p>
            </div>
          ) : (
            <button
              id="btn-change-pin-decoy"
              onClick={handlePinChange}
              className="w-full py-3 px-4 rounded-xl flex items-center justify-between transition-all active:scale-[0.98]"
              style={{ backgroundColor: 'var(--color-surface-container-high)', border: '1px solid var(--color-outline-variant)' }}
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined" style={{ fontSize: '20px', color: 'var(--color-on-surface-variant)', fontVariationSettings: "'FILL' 1" }}>pin</span>
                <span style={{ fontSize: '15px', fontWeight: 500, color: 'var(--color-on-surface)' }}>Change PIN</span>
              </div>
              <span className="material-symbols-outlined" style={{ color: 'var(--color-outline)', fontSize: '20px' }}>chevron_right</span>
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
