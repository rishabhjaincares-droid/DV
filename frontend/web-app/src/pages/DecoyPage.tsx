import { useRef } from 'react';

import { useNavigate } from 'react-router-dom';

const notes = [
  { id: '1', type: 'list', title: 'Grocery List', date: 'Updated 2h ago', items: ['🛒 Oat milk', '🥚 Eggs (Free range)', '🍞 Sourdough bread'] },
  { id: '2', type: 'note', title: 'Project Ideas', date: 'Yesterday', body: '- Re-evaluate onboarding flow\n- Integrate new dark mode palette.\n- Schedule user interviews for Q3 features...', tags: ['Work', 'Q3'] },
  { id: '3', type: 'note', title: 'Meeting Notes – Sync', date: 'Yesterday', body: 'Discussed timeline for the upcoming release. Key blocker is API integration. Need to follow up with the backend team tomorrow morning.', tags: [] },
  { id: '4', type: 'list', title: 'Books to read', date: 'Jun 1', items: ['1. The Design of Everyday Things', '2. Atomic Habits', '3. Dune'] },
];

export default function DecoyPage() {
  const navigate = useNavigate();
  const fabRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Long-press FAB (1.5s) → secret vault entry
  const onFabDown = () => {
    fabRef.current = setTimeout(() => navigate('/pin'), 1500);
  };
  const onFabUp = () => {
    if (fabRef.current) clearTimeout(fabRef.current);
  };

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Top bar */}
      <header
        className="sticky top-0 z-40 flex items-center justify-between px-5 py-3 pt-safe"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <button onClick={() => navigate('/decoy-settings')} className="p-2 rounded-full" style={{ color: 'var(--color-on-surface-variant)' }}>
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-on-surface)' }}>Daily Notes</h1>
        <button className="p-2 rounded-full" style={{ color: 'var(--color-on-surface-variant)' }}>
          <span className="material-symbols-outlined">check_circle</span>
        </button>
      </header>

      <main className="flex-1 px-5 py-4 pb-[80px] overflow-y-auto flex flex-col gap-3">
        {/* Search */}
        <div
          className="flex items-center gap-3 px-4 h-11 rounded-full mb-2"
          style={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid var(--color-outline-variant)' }}
        >
          <span className="material-symbols-outlined" style={{ color: 'var(--color-outline)', fontSize: '18px' }}>search</span>
          <input
            type="search"
            placeholder="Search notes…"
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: '15px', color: 'var(--color-on-surface)' }}
          />
        </div>

        {notes.map((n) => (
          <div
            key={n.id}
            className="p-4 rounded-2xl relative group"
            style={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid rgba(255,255,255,0.04)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-on-surface)' }}>{n.title}</h2>
              <button style={{ color: 'var(--color-outline)', fontSize: '12px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>push_pin</span>
              </button>
            </div>
            {n.type === 'list' && (
              <ul className="flex flex-col gap-1">
                {(n.items ?? []).map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded border-2 shrink-0" style={{ borderColor: 'var(--color-outline-variant)' }} />
                    <span style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {n.type === 'note' && (
              <>
                <p style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                  {n.body}
                </p>
                {n.tags && n.tags.length > 0 && (
                  <div className="flex gap-2 mt-3">
                    {n.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded text-xs font-semibold"
                            style={{ backgroundColor: 'var(--color-surface-container-high)', color: 'var(--color-on-surface-variant)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
            <p style={{ fontSize: '11px', color: 'var(--color-outline)', marginTop: '12px' }}>{n.date}</p>
          </div>
        ))}
      </main>

      {/* FAB — long press 1.5s for vault entry */}
      <button
        id="btn-new-note-decoy"
        className="fixed z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all active:scale-90"
        style={{ bottom: '20px', right: '20px', backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
        onMouseDown={onFabDown}
        onMouseUp={onFabUp}
        onMouseLeave={onFabUp}
        onTouchStart={onFabDown}
        onTouchEnd={onFabUp}
        onTouchCancel={onFabUp}
      >
        <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>add</span>
      </button>
    </div>
  );
}
