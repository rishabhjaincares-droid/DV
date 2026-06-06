import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';
import BottomNav from '../components/BottomNav';
import { getEvidence } from '../services/api';

type EvidenceItem = {
  id: string;
  evidence_type: 'audio' | 'photo' | 'note';
  file_uri: string;
  status: string;
  created_at: string;
};

const TYPE_ICONS: Record<string, string> = {
  audio: 'mic',
  photo: 'photo_camera',
  note: 'edit_document',
};

type Filter = 'all' | 'audio' | 'photo' | 'note';

export default function EvidencePage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<EvidenceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    getEvidence()
      .then(setItems)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? items : items.filter((i) => i.evidence_type === filter);

  const filters: { id: Filter; label: string; icon: string }[] = [
    { id: 'all',   label: 'All',   icon: 'apps' },
    { id: 'audio', label: 'Audio', icon: 'mic' },
    { id: 'photo', label: 'Photo', icon: 'photo_camera' },
    { id: 'note',  label: 'Notes', icon: 'edit_document' },
  ];

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      <TopAppBar title="Evidence Hub" />

      <main className="flex-1 flex flex-col px-5 py-4 pb-[100px] gap-4 overflow-y-auto">
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: '4px' }}>Evidence Vault</h1>
          <p style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)' }}>
            Secure chronological timeline of collected materials.
          </p>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {filters.map((f) => (
            <button
              key={f.id}
              id={`filter-${f.id}`}
              onClick={() => setFilter(f.id)}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full whitespace-nowrap transition-all active:scale-95"
              style={filter === f.id ? {
                backgroundColor: 'var(--color-primary-container)',
                color: '#fff',
                border: 'none',
              } : {
                backgroundColor: 'transparent',
                color: 'var(--color-on-surface-variant)',
                border: '1px solid var(--color-outline-variant)',
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px', fontVariationSettings: filter === f.id ? "'FILL' 1" : "'FILL' 0" }}>{f.icon}</span>
              <span style={{ fontSize: '13px', fontWeight: 500 }}>{f.label}</span>
            </button>
          ))}
        </div>

        {/* Evidence list */}
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <span className="material-symbols-outlined animate-spin" style={{ fontSize: '36px', color: 'var(--color-primary)' }}>progress_activity</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 py-16">
            <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--color-outline)' }}>inventory_2</span>
            <p style={{ fontSize: '16px', color: 'var(--color-on-surface-variant)', textAlign: 'center' }}>
              No evidence secured yet.
            </p>
            <div className="flex gap-3">
              <button onClick={() => navigate('/audio')} className="px-4 py-2 rounded-xl transition-all active:scale-95"
                      style={{ backgroundColor: 'var(--color-surface-container)', color: 'var(--color-on-surface)', fontSize: '14px' }}>
                Record Audio
              </button>
              <button onClick={() => navigate('/camera')} className="px-4 py-2 rounded-xl transition-all active:scale-95"
                      style={{ backgroundColor: 'var(--color-primary-container)', color: '#fff', fontSize: '14px' }}>
                Take Photo
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((item) => {
              const isSynced = item.status === 'uploaded';
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 p-4 rounded-xl transition-all"
                  style={{ backgroundColor: 'var(--color-surface-container-low)', border: '1px solid var(--color-outline-variant)' }}
                >
                  <div className="flex items-start gap-3">
                    {/* Colored left dot */}
                    <div
                      className="w-2 h-2 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: isSynced ? 'var(--color-primary)' : 'var(--color-tertiary)' }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold"
                          style={{
                            backgroundColor: 'var(--color-surface-container-highest)',
                            color: 'var(--color-on-surface-variant)',
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: '12px', fontVariationSettings: "'FILL' 1" }}>
                            {TYPE_ICONS[item.evidence_type] ?? 'insert_drive_file'}
                          </span>
                          {item.evidence_type.charAt(0).toUpperCase() + item.evidence_type.slice(1)}
                        </span>
                        <span
                          className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ml-auto"
                          style={{ color: isSynced ? 'var(--color-primary)' : 'var(--color-tertiary)' }}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: '12px', fontVariationSettings: "'FILL' 1" }}>
                            {isSynced ? 'cloud_done' : 'schedule'}
                          </span>
                          {isSynced ? 'Synced' : 'Pending'}
                        </span>
                      </div>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: '2px' }}>
                        {item.file_uri.split('/').pop() ?? item.id}
                      </p>
                      <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>
                        {new Date(item.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })},{' '}
                        {new Date(item.created_at).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <button
                    className="w-full py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    style={{ backgroundColor: 'var(--color-surface-container)', color: 'var(--color-on-surface)', fontSize: '13px', fontWeight: 500, border: '1px solid var(--color-outline-variant)' }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>visibility</span>
                    View
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <BottomNav activeTab="evidence" />
    </div>
  );
}
