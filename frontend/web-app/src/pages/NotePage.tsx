import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logEvidence } from '../services/api';

export default function NotePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      await logEvidence('note', `note_${title || 'untitled'}_${Date.now()}.txt`);
    } catch (e) {
      console.error('Backend logging failed', e);
    }
    navigate('/evidence');
  };

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 flex items-center justify-between px-5 py-3 pt-safe"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <button
          id="btn-back"
          onClick={() => navigate(-1)}
          className="p-2 rounded-full transition-all active:scale-90"
          style={{ color: 'var(--color-on-surface-variant)' }}
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-on-surface)' }}>New Note</h1>
        <div style={{ width: '40px' }} />
      </header>

      <main className="flex-1 flex flex-col px-5 py-4 gap-4 overflow-y-auto">
        <div
          className="flex-1 flex flex-col rounded-2xl overflow-hidden"
          style={{ backgroundColor: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-surface-container-high)' }}
        >
          {/* Title */}
          <div className="px-4 pt-4 pb-2">
            <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-on-surface-variant)', marginLeft: '4px', display: 'block', marginBottom: '8px' }}>
              Incident Title
            </label>
            <input
              id="input-note-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a brief title"
              className="w-full rounded-xl px-4 outline-none"
              style={{
                height: '48px',
                backgroundColor: 'var(--color-surface-container)',
                color: 'var(--color-on-surface)',
                fontSize: '16px',
                border: 'none',
              }}
            />
          </div>

          {/* Description */}
          <div className="flex-1 px-4 pb-4 flex flex-col">
            <div className="flex items-end justify-between mb-2" style={{ marginLeft: '4px' }}>
              <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>
                Description
              </label>
              <span style={{ fontSize: '11px', color: 'var(--color-outline)', opacity: 0.7 }}>Auto-saving…</span>
            </div>
            <textarea
              id="textarea-note-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Type details here…"
              className="flex-1 rounded-xl px-4 py-3 outline-none resize-none"
              style={{
                minHeight: '200px',
                backgroundColor: 'var(--color-surface-container)',
                color: 'var(--color-on-surface)',
                fontSize: '15px',
                lineHeight: '1.6',
                border: 'none',
              }}
            />
          </div>
        </div>
      </main>

      {/* Action bar */}
      <div
        className="flex gap-4 px-5 py-4 pb-safe"
        style={{ borderTop: '1px solid var(--color-surface-container)' }}
      >
        <button
          id="btn-attach"
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-3xl transition-all active:scale-95"
          style={{ border: '1px solid var(--color-outline-variant)', color: 'var(--color-primary)', fontSize: '14px', fontWeight: 600 }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>attach_file</span>
          Attach to Incident
        </button>
        <button
          id="btn-save-note"
          onClick={save}
          disabled={saving}
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-3xl transition-all active:scale-95"
          style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)', fontSize: '14px', fontWeight: 600 }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>save</span>
          {saving ? 'Saving…' : 'Save Note'}
        </button>
      </div>
    </div>
  );
}
