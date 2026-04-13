/* =====================================================
   FreelanceFlow — Utilities
   ===================================================== */

// ── Date & Currency Formatters ───────────────────────

function formatDate(dateStr, opts = {}) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric', ...opts
  });
}

function formatRelativeTime(dateStr) {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins < 1)   return 'just now';
  if (mins < 60)  return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7)   return `${days}d ago`;
  return formatDate(dateStr);
}

function formatCurrency(amount, currency = '₹') {
  if (amount == null) return `${currency}0`;
  return `${currency}${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 0, maximumFractionDigits: 2
  })}`;
}

function formatHours(hours) {
  if (!hours) return '0h';
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

// ── Status Badge Renderer ────────────────────────────

function renderBadge(status, prefix = '') {
  const label = status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return `<span class="badge badge-${prefix}${status}">${label}</span>`;
}

function renderStars(rating) {
  const r = Math.round(parseFloat(rating) || 0);
  return `<span class="stars">${'★'.repeat(r)}${'☆'.repeat(5-r)}</span> <small>${rating || '—'}</small>`;
}

function renderAvatar(name, picUrl, size = 'md') {
  if (picUrl) {
    return `<img src="${picUrl}" class="avatar avatar-${size}" alt="${name}">`;
  }
  const initial = (name || 'U').charAt(0).toUpperCase();
  return `<div class="avatar avatar-${size}">${initial}</div>`;
}

// ── Toast Notification ───────────────────────────────

function showToast(title, message = '', type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type} animate-slide-right`;

  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  toast.innerHTML = `
    <span style="font-size:1.2rem">${icons[type] || '🔔'}</span>
    <div>
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-msg">${message}</div>` : ''}
    </div>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    toast.style.transition = 'all 0.35s ease';
    setTimeout(() => toast.remove(), 360);
  }, duration);
}

// ── Modal Helpers ────────────────────────────────────

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

// Close modal on backdrop click
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('open');
  }
});

// Close modal on .modal-close button click
document.addEventListener('click', e => {
  if (e.target.closest('.modal-close')) {
    e.target.closest('.modal-backdrop')?.classList.remove('open');
  }
});

// ── Debounce ─────────────────────────────────────────

function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ── Form Helpers ─────────────────────────────────────

function setLoading(btn, isLoading, text = 'Save') {
  if (!btn) return;
  btn.disabled = isLoading;
  btn.innerHTML = isLoading
    ? `<span class="spinner" style="width:16px;height:16px;border-width:2px"></span> Loading…`
    : text;
}

function clearErrors(form) {
  form.querySelectorAll('.form-group.has-error').forEach(el => el.classList.remove('has-error'));
  form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
}

function showFieldError(fieldId, message) {
  const group = document.getElementById(fieldId)?.closest('.form-group');
  if (group) {
    group.classList.add('has-error');
    const errEl = group.querySelector('.form-error');
    if (errEl) errEl.textContent = message;
  }
}

// ── Misc ─────────────────────────────────────────────

function truncate(str, len = 60) {
  if (!str) return '';
  return str.length > len ? str.slice(0, len) + '…' : str;
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function getInitials(name) {
  if (!name) return 'U';
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}
