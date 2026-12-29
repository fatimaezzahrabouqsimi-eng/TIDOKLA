const NAV_LINKS = [
  { href: 'accueil.html', label: 'Accueil', icon: '🏠' },
  { href: 'gestionStockage.html', label: 'Stock', icon: '📦' },
  { href: 'page5.html', label: 'Tableau de bord', icon: '📊' },
  { href: 'profaile.html', label: 'Profil', icon: '👤' }
];

function renderBottomNav(activePage) {
  const nav = document.getElementById('bottom-nav');
  if (!nav) return;
  nav.innerHTML = NAV_LINKS.map(link => `
    <a href="${link.href}" class="nav-item ${activePage === link.href ? 'active' : ''}">
      <span>${link.icon}</span>
      <small>${link.label}</small>
    </a>
  `).join('');
}

function formatMAD(amount) {
  return `${Number(amount || 0).toFixed(2)} MAD`;
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'error' : ''}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function setPendingToast(message) {
  sessionStorage.setItem('tidokla_toast', message);
}

function checkPendingToast() {
  const msg = sessionStorage.getItem('tidokla_toast');
  if (msg) {
    showToast(msg);
    sessionStorage.removeItem('tidokla_toast');
  }
}

function speak(text, lang = 'shi') {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
}

function initGlobalSpeaker(text) {
  const btn = document.getElementById('btn-speak-global');
  if (btn) btn.addEventListener('click', () => speak(text));
}

function logout() {
  localStorage.removeItem('tidokla_user');
  window.location.href = 'accueil.html';
}

document.addEventListener('DOMContentLoaded', () => {
  checkPendingToast();
  if (typeof initDemoData === 'function') initDemoData();
});