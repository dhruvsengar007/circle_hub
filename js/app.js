/* ================================================================
   QR CONNECT — Landing Page JavaScript
   Handles: room creation, QR generation, join flow, theme toggle
   ================================================================ */

'use strict';

// ── Helpers ──────────────────────────────────────────────────────
function generateRoomId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = '';
  for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

function getRoomUrl(roomId) {
  const base = window.location.href.replace('index.html', '').replace(/\/$/, '');
  return `${base}/room.html?room=${roomId}`;
}

function showToast(msg, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', info: '💜' };
  toast.innerHTML = `<span aria-hidden="true">${icons[type] || '💜'}</span> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ── Theme ─────────────────────────────────────────────────────────
const themeToggle = document.getElementById('theme-toggle');
let currentTheme = localStorage.getItem('qrc-theme') || 'dark';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  currentTheme = theme;
  localStorage.setItem('qrc-theme', theme);
}

applyTheme(currentTheme);

themeToggle.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// ── Room Creation ─────────────────────────────────────────────────
let currentRoomId = null;
let qrInstance = null;

const qrModal = document.getElementById('qr-modal');
const qrContainer = document.getElementById('qr-code-container');
const roomCodeDisplay = document.getElementById('room-code-display');
const copyHint = document.getElementById('copy-hint');

function openQrModal(roomId) {
  currentRoomId = roomId;
  const roomUrl = getRoomUrl(roomId);

  // Clear previous QR
  qrContainer.innerHTML = '';
  qrInstance = null;

  qrModal.classList.remove('hidden');

  // Generate QR after DOM renders
  setTimeout(() => {
    try {
      qrInstance = new QRCode(qrContainer, {
        text: roomUrl,
        width: 200,
        height: 200,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });
    } catch (e) {
      qrContainer.innerHTML = `<div style="padding:20px;font-size:13px;color:var(--text-secondary);">QR unavailable — share the link below</div>`;
    }
  }, 50);

  roomCodeDisplay.textContent = roomId;
  copyHint.textContent = 'Click code to copy';
}

function closeQrModal() {
  qrModal.classList.add('hidden');
  currentRoomId = null;
}

// Create Room card
document.getElementById('create-room-card').addEventListener('click', () => {
  const roomId = generateRoomId();
  openQrModal(roomId);
});
document.getElementById('create-room-card').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.getElementById('create-room-card').click(); }
});

document.getElementById('scan-info-card').addEventListener('click', () => {
  const input = document.getElementById('join-code-input');
  input.focus();
  input.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Close QR modal
document.getElementById('qr-modal-close').addEventListener('click', closeQrModal);
qrModal.addEventListener('click', e => { if (e.target === qrModal) closeQrModal(); });

// Copy room code
roomCodeDisplay.addEventListener('click', () => {
  if (!currentRoomId) return;
  navigator.clipboard.writeText(currentRoomId).then(() => {
    copyHint.textContent = '✅ Copied!';
    setTimeout(() => { copyHint.textContent = 'Click code to copy'; }, 2000);
  }).catch(() => {
    // Fallback
    const el = document.createElement('textarea');
    el.value = currentRoomId;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    copyHint.textContent = '✅ Copied!';
    setTimeout(() => { copyHint.textContent = 'Click code to copy'; }, 2000);
  });
});

// Copy invite link
document.getElementById('copy-link-btn').addEventListener('click', () => {
  if (!currentRoomId) return;
  const url = getRoomUrl(currentRoomId);
  navigator.clipboard.writeText(url).then(() => {
    showToast('Invite link copied!', 'success');
  }).catch(() => showToast('Could not copy — please copy manually', 'error'));
});

// Enter Room button
document.getElementById('enter-room-btn').addEventListener('click', () => {
  if (!currentRoomId) return;
  closeQrModal();
  window.location.href = `room.html?room=${currentRoomId}&host=1`;
});

// ── Join Room ─────────────────────────────────────────────────────
const joinInput = document.getElementById('join-code-input');
const joinBtn = document.getElementById('join-btn');

joinInput.addEventListener('input', e => {
  const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  e.target.value = val;
});

joinInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') joinRoom();
});

joinBtn.addEventListener('click', joinRoom);

function joinRoom() {
  const code = joinInput.value.trim().toUpperCase();
  if (code.length < 4) {
    showToast('Please enter a valid room code', 'error');
    joinInput.focus();
    return;
  }
  window.location.href = `room.html?room=${code}`;
}

// ── Keyboard trap for QR modal ────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !qrModal.classList.contains('hidden')) {
    closeQrModal();
  }
});
