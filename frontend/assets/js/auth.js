/* =====================================================
   FreelanceFlow — Auth Module
   ===================================================== */

const ROLE_DASHBOARDS = {
  client:     '/client/dashboard.html',
  freelancer: '/freelancer/dashboard.html',
  host:       '/admin/dashboard.html'
};

/** Save session to localStorage */
function saveSession(token, user, profile) {
  localStorage.setItem('ff_token',   token);
  localStorage.setItem('ff_user',    JSON.stringify(user));
  localStorage.setItem('ff_profile', JSON.stringify(profile || {}));
}

/** Clear session */
function clearSession() {
  localStorage.removeItem('ff_token');
  localStorage.removeItem('ff_user');
  localStorage.removeItem('ff_profile');
}

/** Get current user from storage */
function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('ff_user')); } catch { return null; }
}

/** Get current profile from storage */
function getCurrentProfile() {
  try { return JSON.parse(localStorage.getItem('ff_profile')); } catch { return null; }
}

/** Redirect if already logged in */
function redirectIfAuthenticated() {
  const user = getCurrentUser();
  if (user && localStorage.getItem('ff_token')) {
    window.location.href = ROLE_DASHBOARDS[user.role] || '/';
  }
}

/** Guard: redirect to login if not authenticated */
function requireAuth(allowedRoles = null) {
  const token = localStorage.getItem('ff_token');
  const user  = getCurrentUser();

  if (!token || !user) {
    window.location.href = '/auth/login.html';
    return false;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    window.location.href = ROLE_DASHBOARDS[user.role] || '/';
    return false;
  }
  return true;
}

/** Handle login form submit */
async function handleLogin(email, password) {
  const data = await Auth.login({ email, password });
  saveSession(data.access_token, data.user, data.profile);
  window.location.href = ROLE_DASHBOARDS[data.user.role] || '/';
  return data;
}

/** Handle register form submit */
async function handleRegister(formData) {
  const data = await Auth.register(formData);
  saveSession(data.access_token, data.user, {});
  window.location.href = ROLE_DASHBOARDS[data.user.role] || '/';
  return data;
}

/** Logout */
async function handleLogout() {
  try { await Auth.logout(); } catch {}
  clearSession();
  window.location.href = '/auth/login.html';
}

/** Populate navbar user info */
function populateUserInfo() {
  const user    = getCurrentUser();
  const profile = getCurrentProfile();
  if (!user) return;

  const nameEl = document.getElementById('user-name');
  const roleEl = document.getElementById('user-role');
  const picEl  = document.getElementById('user-avatar');

  const displayName = profile?.full_name || profile?.first_name || user.email.split('@')[0];

  if (nameEl) nameEl.textContent = displayName;
  if (roleEl) roleEl.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
  if (picEl) {
    if (profile?.profile_pic) {
      picEl.src = profile.profile_pic;
    } else {
      picEl.textContent = displayName.charAt(0).toUpperCase();
    }
  }
}
