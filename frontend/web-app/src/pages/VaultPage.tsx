import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIncident } from '../services/api';
import BottomNav from '../components/BottomNav';

export default function VaultPage() {
  const navigate = useNavigate();
  const [isSosLoading, setIsSosLoading] = useState(false);
  const [sosScale, setSosScale] = useState(1);
  const animRef = useRef<number | null>(null);

  // Pulse animation for SOS button
  useEffect(() => {
    let t = 0;
    const tick = () => {
      t += 0.03;
      setSosScale(1 + 0.03 * Math.sin(t));
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, []);

  const handleSOS = async () => {
    if (isSosLoading) return;
    setIsSosLoading(true);
    try {
      await createIncident('manual');
    } catch (e) {
      console.error(e);
    }
    navigate('/sos');
  };

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Top App Bar */}
      <header
        className="w-full sticky top-0 z-40 flex items-center justify-between px-5 py-3 pt-safe"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined"
            style={{ color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}
          >
            security
          </span>
          <span className="font-bold" style={{ fontSize: '20px', color: 'var(--color-on-surface-variant)' }}>
            S-Connect
          </span>
        </div>
        <button
          id="btn-emergency"
          onClick={() => navigate('/sos')}
          className="p-2 rounded-full transition-all active:scale-90"
          style={{ backgroundColor: 'rgba(255,180,171,0.12)', color: 'var(--color-error)' }}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            emergency_home
          </span>
        </button>
      </header>

      {/* Main scrollable content */}
      <main className="flex-1 px-5 py-4 flex flex-col gap-6 overflow-y-auto pb-[100px]">

        {/* Status Row */}
        <section className="flex flex-wrap gap-2">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: 'var(--color-surface-container-low)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--color-primary)', boxShadow: '0 0 8px rgba(173,198,255,0.6)' }}
            />
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-on-surface-variant)' }}>
              Status: Safe
            </span>
          </div>
          <button
            onClick={() => navigate('/sync')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full transition-colors active:scale-95"
            style={{ backgroundColor: 'var(--color-surface-container-low)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '14px', color: 'var(--color-secondary)' }}>
              cloud_done
            </span>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-on-surface-variant)' }}>
              All files synced
            </span>
          </button>
        </section>

        {/* Evidence Quick-Actions */}
        <section className="flex flex-col gap-2">
          <h2 style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-on-surface-variant)', letterSpacing: '0.08em', textTransform: 'uppercase', paddingLeft: '4px' }}>
            Evidence Collection
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {/* Audio */}
            <button
              id="btn-record-audio"
              onClick={() => navigate('/audio')}
              className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl transition-all duration-150 active:scale-95 group relative overflow-hidden"
              style={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-1"
                   style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '28px', color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}>mic</span>
              </div>
              <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-on-surface)' }}>Audio Rec</span>
            </button>
            {/* Camera */}
            <button
              id="btn-take-photo"
              onClick={() => navigate('/camera')}
              className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl transition-all duration-150 active:scale-95 group relative overflow-hidden"
              style={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-1"
                   style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '28px', color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}>camera_alt</span>
              </div>
              <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-on-surface)' }}>Photo Cap</span>
            </button>
            {/* Note — full width */}
            <button
              id="btn-new-note"
              onClick={() => navigate('/note')}
              className="col-span-2 flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-150 active:scale-[0.98]"
              style={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center"
                     style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '22px', color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}>edit_document</span>
                </div>
                <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-on-surface)' }}>Text Note</span>
              </div>
              <span className="material-symbols-outlined" style={{ color: 'var(--color-on-surface-variant)' }}>add_circle</span>
            </button>
          </div>
        </section>

        {/* Trusted Contacts */}
        <section className="flex flex-col gap-2">
          <h2 style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-on-surface-variant)', letterSpacing: '0.08em', textTransform: 'uppercase', paddingLeft: '4px' }}>
            Trusted Contacts
          </h2>
          <div
            className="p-4 rounded-2xl relative overflow-hidden"
            style={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl"
                 style={{ backgroundColor: 'rgba(173,198,255,0.05)', pointerEvents: 'none' }} />
            <div className="flex items-center justify-between mb-3 relative z-10">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ color: 'var(--color-secondary)', fontVariationSettings: "'FILL' 1" }}>group</span>
                <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-on-surface)' }}>Emergency Circle (3)</span>
              </div>
              <button onClick={() => navigate('/contacts')} style={{ color: 'var(--color-primary)', fontSize: '14px' }}>Manage</button>
            </div>
            <div className="flex -space-x-3 mb-4 relative z-10">
              {['ME', 'S', 'A'].map((l, i) => (
                <div key={i} className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                     style={{ backgroundColor: 'var(--color-surface-container-highest)', border: '2px solid var(--color-surface-container)', color: 'var(--color-on-surface-variant)' }}>
                  {l}
                </div>
              ))}
            </div>
            <button
              id="btn-quick-alert"
              onClick={() => navigate('/contacts')}
              className="w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
              style={{ backgroundColor: 'var(--color-surface-container-high)', color: 'var(--color-on-surface)', fontSize: '14px', fontWeight: 500, border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>send</span>
              Send Quick Alert
            </button>
          </div>
        </section>

        {/* SOS Card */}
        <section className="mt-auto pt-2">
          <button
            id="btn-sos"
            onClick={handleSOS}
            disabled={isSosLoading}
            className="w-full flex flex-col items-center justify-center gap-2 py-8 rounded-3xl transition-transform duration-200 active:scale-[0.97] relative overflow-hidden"
            style={{
              backgroundColor: 'var(--color-error-container)',
              color: 'var(--color-on-error-container)',
              transform: `scale(${sosScale})`,
              boxShadow: '0 4px 32px rgba(147,0,10,0.35)',
            }}
          >
            <div className="absolute inset-0 opacity-40" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)' }} />
            <span className="material-symbols-outlined relative z-10" style={{ fontSize: '48px', fontVariationSettings: "'FILL' 1" }}>warning</span>
            <span className="relative z-10 font-bold tracking-wide" style={{ fontSize: '24px' }}>
              {isSosLoading ? 'Activating…' : 'ACTIVATE SOS'}
            </span>
          </button>
        </section>
      </main>

      {/* Exit vault FAB */}
      <button
        id="btn-exit-vault"
        onClick={() => navigate('/')}
        className="fixed bottom-24 right-5 w-12 h-12 rounded-full flex items-center justify-center z-40 transition-all active:scale-90"
        style={{
          backgroundColor: 'var(--color-surface-container-low)',
          border: '1px solid var(--color-outline-variant)',
          color: 'var(--color-on-surface)',
        }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>close</span>
      </button>

      <BottomNav activeTab="dashboard" />
    </div>
  );
}
