import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIncident } from '../services/api';

export default function SOSPage() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(8);

  useEffect(() => {
    // Create incident on mount
    createIncident('manual').catch((e) => console.error('SOS Trigger Failed', e));

    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { clearInterval(timer); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-center relative overflow-hidden px-5"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      {/* Radial red glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(147,0,10,0.25) 0%, transparent 70%)',
        }}
      />

      <main className="w-full max-w-md flex flex-col items-center relative z-10">
        {/* Pulsing icon */}
        <div className="relative flex items-center justify-center mb-10 w-40 h-40">
          <div
            className="absolute w-full h-full rounded-full animate-ping"
            style={{ backgroundColor: 'rgba(255,180,171,0.15)' }}
          />
          <div
            className="absolute w-3/4 h-3/4 rounded-full animate-pulse"
            style={{ backgroundColor: 'rgba(255,180,171,0.2)', animationDuration: '2s' }}
          />
          <div
            className="relative z-10 w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: 'var(--color-error-container)',
              boxShadow: '0 0 40px rgba(255,180,171,0.3)',
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '48px', color: 'var(--color-on-error-container)', fontVariationSettings: "'FILL' 1" }}
            >
              shield_person
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1
          className="text-center uppercase tracking-wider mb-8 text-glow-error"
          style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-error)' }}
        >
          Alert Activated
        </h1>

        {/* Status glass card */}
        <div className="w-full glass-panel rounded-xl p-4 mb-8 flex flex-col gap-4">
          <div
            className="flex items-center gap-4 p-3 rounded-lg"
            style={{ backgroundColor: 'rgba(25,27,35,0.5)' }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'rgba(62,73,93,0.3)' }}
            >
              <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
            <p style={{ fontSize: '16px', color: 'var(--color-on-surface)', fontWeight: 500 }}>
              Trusted Contacts Notified
            </p>
          </div>

          <div
            className="flex items-center gap-4 p-3 rounded-lg"
            style={{ backgroundColor: 'rgba(25,27,35,0.5)' }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'rgba(255,180,171,0.2)' }}
            >
              <span
                className="material-symbols-outlined animate-pulse"
                style={{ color: 'var(--color-error)', fontVariationSettings: "'FILL' 1" }}
              >
                my_location
              </span>
            </div>
            <p style={{ fontSize: '16px', color: 'var(--color-on-surface)', fontWeight: 500 }}>
              Location Sharing: Live
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full flex flex-col gap-3">
          <button
            id="btn-view-status"
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl transition-all active:scale-[0.98]"
            style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)', fontSize: '15px', fontWeight: 600 }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>map</span>
            View Live Status
          </button>

          <div className="flex items-center justify-center gap-2 py-1">
            <span className="material-symbols-outlined" style={{ fontSize: '14px', color: 'var(--color-outline)' }}>timer</span>
            <span style={{ fontSize: '12px', color: 'var(--color-outline)' }}>
              {countdown > 0 ? `Action locks in ${countdown}s` : 'Alert locked in'}
            </span>
          </div>

          <button
            id="btn-cancel-sos"
            onClick={() => navigate('/vault')}
            className="w-full py-4 rounded-xl transition-all active:scale-[0.98]"
            style={{
              border: '1px solid var(--color-outline-variant)',
              color: 'var(--color-on-surface-variant)',
              fontSize: '15px',
              fontWeight: 500,
            }}
          >
            Cancel Alert
          </button>
        </div>
      </main>
    </div>
  );
}
