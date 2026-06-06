import { useEffect, useState } from 'react';

import TopAppBar from '../components/TopAppBar';
import BottomNav from '../components/BottomNav';
import { getSyncStatus } from '../services/api';

export default function SyncPage() {
  const [loading, setLoading] = useState(true);
  const [synced, setSynced] = useState(0);
  const [pending, setPending] = useState(0);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    getSyncStatus()
      .then((jobs: any[]) => {
        if (jobs && jobs.length > 0) {
          let uploaded = 0, failed = 0, total = 0;
          jobs.forEach((j: any) => {
            uploaded += j.uploaded_items ?? 0;
            failed += j.failed_items ?? 0;
            total += j.total_items ?? 0;
          });
          setSynced(uploaded);
          setPending(total - uploaded - failed);
          setProgress(total > 0 ? Math.round((uploaded / total) * 100) : 100);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      <TopAppBar title="S-Connect" />

      <main className="flex-1 px-5 py-4 pb-[100px] overflow-y-auto flex flex-col gap-6">
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: '4px' }}>Sync Status</h1>
          <p style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)' }}>
            Secure offline-first file management.
          </p>
        </div>

        {/* Network Status */}
        <div
          className="flex items-center gap-4 p-4 rounded-xl"
          style={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid var(--color-surface-container-highest)' }}
        >
          <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
               style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}>shield</span>
          </div>
          <div className="flex-1">
            <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-on-surface-variant)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '2px' }}>
              Network Status
            </p>
            <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-primary-fixed-dim)' }}>
              Connected — Secure
            </p>
          </div>
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <span className="material-symbols-outlined animate-spin" style={{ fontSize: '36px', color: 'var(--color-primary)' }}>progress_activity</span>
          </div>
        ) : (
          <>
            {/* Progress card */}
            <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--color-surface-container)' }}>
              <div className="flex items-end justify-between mb-4">
                <div>
                  <p style={{ fontSize: '15px', fontWeight: 500, color: 'var(--color-on-surface)' }}>
                    {pending > 0 ? 'Syncing Evidence Logs…' : 'All Systems Synced'}
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', marginTop: '4px' }}>
                    {pending > 0 ? `${pending} items remaining` : 'Last checked: Just now'}
                  </p>
                </div>
                <span style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '16px' }}>{progress}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${progress}%`, backgroundColor: 'var(--color-primary)' }}
                />
              </div>
            </div>

            {/* Bento grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl flex flex-col justify-between aspect-square"
                   style={{ backgroundColor: 'var(--color-surface-container)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                     style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--color-tertiary)', fontVariationSettings: "'FILL' 1" }}>upload</span>
                </div>
                <div>
                  <p style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: '4px' }}>{pending}</p>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>Pending Uploads</p>
                </div>
              </div>
              <div className="p-4 rounded-xl flex flex-col justify-between aspect-square"
                   style={{ backgroundColor: 'var(--color-surface-container)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                     style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}>cloud_done</span>
                </div>
                <div>
                  <p style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: '4px' }}>{synced}</p>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>Synced Files</p>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      <BottomNav activeTab="dashboard" />
    </div>
  );
}
