// frontend/src/api/packetApi.js
const VITE_BASE = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = VITE_BASE ? `${VITE_BASE.replace(/\/$/, '')}/packets` : 'http://localhost:8080/api/packets';

async function parseError(res) {
  try { const data = await res.json(); return data.message || JSON.stringify(data); } catch { return res.statusText || 'Request failed'; }
}

/**
 * GET /api/packets/alerts
 * Fetches the list of alerts from AlertRepository
 */
export const fetchAlerts = async (token) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}/alerts`, { method: 'GET', headers });

  if (!response.ok) {
    const msg = await parseError(response);
    throw new Error(msg || 'Failed to fetch alerts from server');
  }
  return response.json();
};

/**
 * POST /api/packets
 * Sends a manual packet to the server for processing/testing
 */
export const sendTestPacket = async (packetData, token) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(packetData),
  });

  if (!response.ok) {
    const msg = await parseError(response);
    throw new Error(msg || 'Failed to send test packet');
  }
  return response.json();
};