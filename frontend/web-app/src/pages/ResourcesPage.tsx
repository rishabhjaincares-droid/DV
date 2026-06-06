import TopAppBar from '../components/TopAppBar';
import BottomNav from '../components/BottomNav';



export default function ResourcesPage() {
  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      <TopAppBar title="Secure Resources" />

      <main className="flex-1 px-5 py-4 pb-[100px] overflow-y-auto flex flex-col gap-4">
        {/* Search */}
        <div
          className="flex items-center gap-3 px-4 h-12 rounded-full"
          style={{ backgroundColor: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)' }}
        >
          <span className="material-symbols-outlined" style={{ color: 'var(--color-outline)', fontSize: '20px' }}>search</span>
          <input
            id="input-resource-search"
            type="search"
            placeholder="Search secure library…"
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: '15px', color: 'var(--color-on-surface)' }}
          />
        </div>

        {/* Bento Grid */}
        <div className="flex flex-col gap-4">
          {/* Full-width helplines card */}
          <button
            id="btn-helplines"
            className="flex items-center justify-between p-5 rounded-2xl transition-all active:scale-[0.98]"
            style={{ backgroundColor: 'var(--color-surface-container-low)' }}
          >
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined" style={{ fontSize: '32px', color: 'var(--color-error)', fontVariationSettings: "'FILL' 1" }}>call</span>
              <div className="text-left">
                <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: '2px' }}>Emergency Helplines</p>
                <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)' }}>Immediate assistance & hotlines</p>
              </div>
            </div>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-outline-variant)', fontSize: '24px' }}>chevron_right</span>
          </button>

          {/* 2-col grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'safety', icon: 'shield', title: 'Safety Planning', subtitle: 'Exit strategies', iconColor: 'var(--color-primary)' },
              { id: 'legal',  icon: 'balance', title: 'Legal Rights', subtitle: 'Orders of protection', iconColor: 'var(--color-secondary)' },
              { id: 'shelter', icon: 'map', title: 'Shelter Map', subtitle: 'Secure locations', iconColor: 'var(--color-tertiary)' },
              { id: 'counseling', icon: 'psychiatry', title: 'Counseling', subtitle: 'Support services', iconColor: 'var(--color-primary-fixed-dim)' },
            ].map((r) => (
              <button
                key={r.id}
                id={`btn-resource-${r.id}`}
                className="flex flex-col justify-between p-5 rounded-2xl aspect-square transition-all active:scale-95"
                style={{ backgroundColor: 'var(--color-surface-container-low)' }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: '32px', color: r.iconColor, fontVariationSettings: "'FILL' 1" }}
                >
                  {r.icon}
                </span>
                <div className="text-left">
                  <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: '4px' }}>{r.title}</p>
                  <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>{r.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      <BottomNav activeTab="resources" />
    </div>
  );
}
