import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PinPage from './pages/PinPage';
import VaultPage from './pages/VaultPage';
import EvidencePage from './pages/EvidencePage';
import AudioPage from './pages/AudioPage';
import CameraPage from './pages/CameraPage';
import NotePage from './pages/NotePage';
import SOSPage from './pages/SOSPage';
import ContactsPage from './pages/ContactsPage';
import SyncPage from './pages/SyncPage';
import SettingsPage from './pages/SettingsPage';
import ResourcesPage from './pages/ResourcesPage';
import DecoyPage from './pages/DecoyPage';
import DecoySettingsPage from './pages/DecoySettingsPage';

export default function App() {
  return (
    <Routes>
      {/* Public — decoy home */}
      <Route path="/" element={<HomePage />} />

      {/* PIN Gate */}
      <Route path="/pin" element={<PinPage />} />

      {/* True Vault */}
      <Route path="/vault" element={<VaultPage />} />
      <Route path="/evidence" element={<EvidencePage />} />
      <Route path="/audio" element={<AudioPage />} />
      <Route path="/camera" element={<CameraPage />} />
      <Route path="/note" element={<NotePage />} />
      <Route path="/sos" element={<SOSPage />} />
      <Route path="/contacts" element={<ContactsPage />} />
      <Route path="/sync" element={<SyncPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/resources" element={<ResourcesPage />} />

      {/* Decoy Vault (Distress PIN) */}
      <Route path="/decoy" element={<DecoyPage />} />
      <Route path="/decoy-settings" element={<DecoySettingsPage />} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
