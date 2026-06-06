import axios from 'axios';

// Vite proxy forwards /api → http://localhost:8080
const API_URL = '/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach x-user-id header from localStorage on every request
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem('user_id');
  if (userId) config.headers['x-user-id'] = userId;
  return config;
});

// ── USERS ────────────────────────────────────────────────────
export const registerUser = async (
  accountId: string,
  safePinHash: string,
  distressPinHash: string
) => {
  const res = await api.post('/users/', {
    account_id: accountId,
    safe_pin_hash: safePinHash,
    distress_pin_hash: distressPinHash,
    is_hidden_mode_enabled: true,
    pins_configured_after_login: true,
    emergency_contacts: '[]',
  });
  return res.data;
};

// ── INCIDENTS ─────────────────────────────────────────────────
export const createIncident = async (triggerSource = 'manual') => {
  try {
    const res = await api.post('/incidents/', { trigger_source: triggerSource });
    return res.data;
  } catch (error) {
    console.error('Failed to create incident', error);
    throw error;
  }
};

export const triggerBurn = async (incidentId: string) => {
  try {
    const res = await api.post(`/incidents/${incidentId}/burn`);
    return res.data;
  } catch (error) {
    console.error('Burn Protocol Failed', error);
    throw error;
  }
};

export const executeBurnProtocol = async (pin: string) => {
  try {
    const res = await api.post('/burn/', { pin });
    return res.data;
  } catch (error) {
    console.error('Burn Protocol Failed', error);
    throw error;
  }
};

// ── EVIDENCE ──────────────────────────────────────────────────
export const logEvidence = async (evidenceType: string, fileUri: string) => {
  const res = await api.post('/evidence/', {
    evidence_type: evidenceType,
    file_uri: fileUri,
    local_checksum: 'web_checksum',
  });
  return res.data;
};

export const getEvidence = async () => {
  const res = await api.get('/evidence/');
  return res.data;
};

// ── SYNC ──────────────────────────────────────────────────────
export const getSyncStatus = async () => {
  const res = await api.get('/sync/');
  return res.data;
};

// ── HEARTBEATS ────────────────────────────────────────────────
export const sendHeartbeat = async (batteryLevel: number, networkStatus: string) => {
  try {
    await api.post('/heartbeats/', {
      battery_level: batteryLevel,
      network_status: networkStatus,
      app_version: '2.0.0-web',
    });
  } catch (error) {
    console.error('Failed to send heartbeat', error);
  }
};
