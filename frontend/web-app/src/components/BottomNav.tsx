import { useNavigate, useLocation } from 'react-router-dom';

interface BottomNavProps {
  activeTab?: 'dashboard' | 'evidence' | 'resources' | 'settings';
}

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid_view', path: '/vault' },
  { id: 'evidence',  label: 'Evidence',  icon: 'inventory_2', path: '/evidence' },
  { id: 'resources', label: 'Resources', icon: 'menu_book',   path: '/resources' },
  { id: 'settings',  label: 'Settings',  icon: 'settings',    path: '/settings' },
] as const;

export default function BottomNav({ activeTab }: BottomNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const getActive = () => {
    if (activeTab) return activeTab;
    const path = location.pathname;
    if (path === '/vault') return 'dashboard';
    if (path.startsWith('/evidence') || path === '/audio' || path === '/camera' || path === '/note') return 'evidence';
    if (path === '/resources') return 'resources';
    if (path === '/settings') return 'settings';
    return 'dashboard';
  };

  const active = getActive();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-4 pt-2 bottom-nav"
         style={{ backgroundColor: 'var(--color-surface-container)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            id={`nav-${tab.id}`}
            onClick={() => navigate(tab.path)}
            className="flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-full transition-all duration-200 active:scale-90 min-w-[56px]"
            style={isActive ? {
              backgroundColor: 'var(--color-secondary-container)',
              color: 'var(--color-on-secondary-container)',
            } : {
              color: 'var(--color-on-surface-variant)',
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: '22px',
                fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
              }}
            >
              {tab.icon}
            </span>
            <span style={{ fontSize: '10px', fontWeight: 600, lineHeight: 1 }}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
