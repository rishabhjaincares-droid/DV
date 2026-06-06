import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';
import BottomNav from '../components/BottomNav';
import { executeBurnProtocol } from '../services/api';

export default function SettingsPage() {
  const navigate = useNavigate();
  const [incognito, setIncognito] = useState(true);
  const [autoDelete, setAutoDelete] = useState(false);
  const [discreetAlerts, setDiscreetAlerts] = useState(true);

  const handleBurn = async () => {
    const pin = window.prompt(
      'Initiate Burn Protocol\n\nEnter your Distress PIN to securely wipe all local evidence and alert contacts.'
    );
    if (!pin) return;
    try {
      await executeBurnProtocol(pin);
      alert('Burn Executed: Local data wiped. Emergency dispatch triggered.');
    } catch {
      alert('Error: Invalid PIN or connection failed.');
    }
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200"
      style={{ backgroundColor: value ? 'var(--color-primary)' : 'var(--color-surface-container-highest)' }}
    >
      <span
        className="inline-block h-5 w-5 transform rounded-full transition-transform duration-200"
        style={{
          backgroundColor: '#fff',
          transform: value ? 'translateX(22px)' : 'translateX(2px)',
        }}
      />
    </button>
  );

  const MenuRow = ({
    icon, iconColor, title, subtitle, action, rightEl, danger = false
  }: {
    icon: string; iconColor?: string; title: string; subtitle: string;
    action?: () => void; rightEl?: React.ReactNode; danger?: boolean;
  }) => (
    <button
      onClick={action}
      className="w-full flex items-center justify-between py-3 transition-colors"
      style={{ cursor: action ? 'pointer' : 'default' }}
    >
      <div className="flex items-center gap-4 flex-1 mr-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{
            backgroundColor: danger ? 'rgba(255,180,171,0.2)' : 'var(--color-surface-container-high)',
          }}
        >
          <span
            className="material-symbols-outlined"
            style={{ fontSize: '20px', color: iconColor ?? 'var(--color-on-surface)', fontVariationSettings: "'FILL' 1" }}
          >
            {icon}
          </span>
        </div>
        <div className="text-left">
          <p style={{ fontSize: '15px', fontWeight: 600, color: danger ? 'var(--color-error)' : 'var(--color-on-surface)', marginBottom: '2px' }}>
            {title}
          </p>
          <p style={{ fontSize: '12px', color: danger ? 'var(--color-error)' : 'var(--color-on-surface-variant)', opacity: danger ? 0.8 : 1 }}>
            {subtitle}
          </p>
        </div>
      </div>
      {rightEl ?? (action && <span className="material-symbols-outlined" style={{ color: danger ? 'var(--color-error)' : 'var(--color-on-surface-variant)', fontSize: '20px' }}>chevron_right</span>)}
    </button>
  );

  const SectionCard = ({ title, children, danger = false }: { title: string; children: React.ReactNode; danger?: boolean }) => (
    <div
      className="p-4 rounded-2xl flex flex-col gap-1"
      style={{
        backgroundColor: danger ? 'rgba(255,180,171,0.08)' : 'var(--color-surface-container)',
        border: danger ? '1px solid var(--color-error)' : 'none',
      }}
    >
      <p style={{ fontSize: '11px', fontWeight: 600, color: danger ? 'var(--color-error)' : 'var(--color-primary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
        {title}
      </p>
      {children}
    </div>
  );

  const Divider = () => (
    <div style={{ height: '1px', backgroundColor: 'var(--color-surface-variant)', margin: '4px 0' }} />
  );

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      <TopAppBar title="S-Connect" />

      <main className="flex-1 px-5 py-4 pb-[100px] overflow-y-auto flex flex-col gap-4">
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: '4px' }}>Secure Settings</h1>
          <p style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)' }}>App management and privacy</p>
        </div>

        <SectionCard title="Access & Security">
          <MenuRow icon="pin" title="Change Safe PIN" subtitle="Update your primary access code" action={() => navigate('/pin')} />
          <Divider />
          <MenuRow icon="warning" iconColor="var(--color-error)" title="Distress PIN" subtitle="Configure stealth wipe code" action={() => navigate('/pin')} />
        </SectionCard>

        <SectionCard title="Privacy Preferences">
          <MenuRow
            icon="partly_cloudy_night"
            title="Incognito Mode"
            subtitle="Disguise app icon and notifications"
            rightEl={<Toggle value={incognito} onChange={() => setIncognito((v) => !v)} />}
          />
          <Divider />
          <MenuRow
            icon="delete_sweep"
            title="Auto-Delete Evidence"
            subtitle="Clear cache after 24 hours"
            rightEl={<Toggle value={autoDelete} onChange={() => setAutoDelete((v) => !v)} />}
          />
        </SectionCard>

        <SectionCard title="Alerts">
          <MenuRow
            icon="notifications_off"
            title="Discreet Alerts"
            subtitle="Vibrate only, hide message content"
            rightEl={<Toggle value={discreetAlerts} onChange={() => setDiscreetAlerts((v) => !v)} />}
          />
        </SectionCard>

        <SectionCard title="Network">
          <MenuRow icon="sync" title="Trusted Contacts Sync" subtitle="Manage who receives alerts" action={() => navigate('/contacts')} />
        </SectionCard>

        <SectionCard title="Extreme Measures" danger>
          <MenuRow
            icon="local_fire_department"
            iconColor="var(--color-error)"
            title="Emergency Wipe (Burn)"
            subtitle="Nuke local data instantly"
            action={handleBurn}
            danger
          />
        </SectionCard>
      </main>

      <BottomNav activeTab="settings" />
    </div>
  );
}
