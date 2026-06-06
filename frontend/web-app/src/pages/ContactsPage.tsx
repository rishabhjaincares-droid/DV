import TopAppBar from '../components/TopAppBar';
import BottomNav from '../components/BottomNav';

const contacts = [
  { initials: 'ME', name: '+918800318905', role: 'Self (Test)', status: 'Active', active: true },
  { initials: 'SA', name: 'Sarah Advocate', role: 'Caseworker', status: 'Active', active: true },
  { initials: 'MJ', name: 'Michael Johnson', role: 'Brother', status: 'Active', active: true },
];

export default function ContactsPage() {

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      <TopAppBar title="S-Connect" />

      <main className="flex-1 px-5 py-4 pb-[120px] overflow-y-auto">
        <div className="mb-8">
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: '8px' }}>
            Emergency Circle
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--color-on-surface-variant)', lineHeight: 1.6 }}>
            Your trusted contacts. In an emergency, silent alerts can be sent directly to these individuals without alerting others.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {contacts.map((c) => (
            <div
              key={c.name}
              className="flex flex-col gap-4 p-4 rounded-xl transition-all duration-300"
              style={{
                backgroundColor: 'var(--color-surface-container)',
                opacity: c.active ? 1 : 0.8,
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-base shrink-0"
                    style={c.active ? {
                      backgroundColor: 'var(--color-secondary-container)',
                      color: 'var(--color-on-secondary-container)',
                    } : {
                      backgroundColor: 'var(--color-surface-variant)',
                      color: 'var(--color-on-surface-variant)',
                    }}
                  >
                    {c.initials}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: '2px' }}>{c.name}</h3>
                    <span style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)' }}>{c.role}</span>
                  </div>
                </div>
                <div
                  className="flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--color-surface-container-highest)',
                    border: '1px solid var(--color-surface-bright)',
                    color: c.active ? 'var(--color-on-surface-variant)' : 'var(--color-outline)',
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: c.active ? 'var(--color-primary)' : 'var(--color-outline)' }}
                  />
                  {c.status}
                </div>
              </div>

              <button
                disabled={!c.active}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl transition-all active:scale-[0.98]"
                style={c.active ? {
                  backgroundColor: 'var(--color-surface-container-low)',
                  color: 'var(--color-on-surface)',
                  border: '1px solid var(--color-outline-variant)',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                } : {
                  backgroundColor: 'var(--color-surface-container-lowest)',
                  color: 'var(--color-outline)',
                  border: '1px solid var(--color-surface-variant)',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'not-allowed',
                  opacity: 0.5,
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: `'FILL' ${c.active ? 1 : 0}` }}>
                  {c.active ? 'notifications_active' : 'notifications_off'}
                </span>
                {c.active ? 'Send Silent Alert' : 'Alert Unavailable'}
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Add Contact FAB */}
      <button
        id="btn-add-contact"
        className="fixed z-40 flex items-center justify-center rounded-2xl p-4 transition-all active:scale-95 shadow-lg"
        style={{
          bottom: '88px',
          right: '20px',
          backgroundColor: 'var(--color-primary)',
          color: 'var(--color-on-primary)',
        }}
      >
        <span className="material-symbols-outlined">add</span>
      </button>

      <BottomNav activeTab="settings" />
    </div>
  );
}
