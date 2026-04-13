/* =====================================================
   FreelanceFlow — API Client (fetch wrapper)
   ===================================================== */

const API_BASE = 'http://localhost:5000/api';

const api = {
  /** Build headers — auto-attaches JWT if present */
  _headers(extra = {}) {
    const token = localStorage.getItem('ff_token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...extra
    };
  },

  /** Core request method */
  async _request(method, path, body = null, opts = {}) {
    const config = {
      method,
      headers: this._headers(opts.headers || {}),
    };
    if (body) config.body = JSON.stringify(body);

    try {
      const res = await fetch(`${API_BASE}${path}`, config);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        // Auto-logout on 401
        if (res.status === 401) {
          localStorage.removeItem('ff_token');
          localStorage.removeItem('ff_user');
          window.location.href = '/auth/login.html';
        }
        throw { status: res.status, message: data.error || 'Request failed', data };
      }
      return data;
    } catch (err) {
      if (err.status) throw err;
      throw { status: 0, message: 'Network error — please check your connection' };
    }
  },

  get:    (path, opts)       => api._request('GET',    path, null, opts),
  post:   (path, body, opts) => api._request('POST',   path, body, opts),
  patch:  (path, body, opts) => api._request('PATCH',  path, body, opts),
  put:    (path, body, opts) => api._request('PUT',    path, body, opts),
  delete: (path, opts)       => api._request('DELETE', path, null, opts),
};

// ── Specific API methods ─────────────────────────────
const Auth = {
  login:    (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout:   ()     => api.post('/auth/logout'),
  me:       ()     => api.get('/auth/me'),
};

const Projects = {
  list:   (params = {}) => api.get('/projects?' + new URLSearchParams(params)),
  get:    (id)          => api.get(`/projects/${id}`),
  create: (data)        => api.post('/projects', data),
  update: (id, data)    => api.patch(`/projects/${id}`, data),
  delete: (id)          => api.delete(`/projects/${id}`),
  categories: ()        => api.get('/projects/categories'),
};

const Tasks = {
  create:    (data) => api.post('/tasks', data),
  myTasks:   (status) => api.get('/tasks/my' + (status ? `?status=${status}` : '')),
  get:       (id)   => api.get(`/tasks/${id}`),
  accept:    (id)   => api.patch(`/tasks/${id}/accept`),
  reject:    (id, message) => api.patch(`/tasks/${id}/reject`, { message }),
  submit:    (id)   => api.patch(`/tasks/${id}/submit`),
  approve:   (id)   => api.patch(`/tasks/${id}/approve`),
  revision:  (id, feedback) => api.patch(`/tasks/${id}/revision`, { feedback }),
};

const Freelancers = {
  list:             (params = {}) => api.get('/freelancers?' + new URLSearchParams(params)),
  get:              (id)          => api.get(`/freelancers/${id}`),
  myProfile:        ()            => api.get('/freelancers/profile'),
  updateProfile:    (data)        => api.patch('/freelancers/profile', data),
  updateAvailability:(status)     => api.patch('/freelancers/availability', { status }),
};

const TimeLogs = {
  log:      (data)    => api.post('/timelogs', data),
  forTask:  (taskId)  => api.get(`/timelogs/task/${taskId}`),
  myLogs:   ()        => api.get('/timelogs/my'),
};

const Deliverables = {
  submit:  (data)           => api.post('/deliverables', data),
  forTask: (taskId)         => api.get(`/deliverables/task/${taskId}`),
  review:  (id, action, feedback) => api.patch(`/deliverables/${id}/review`, { action, feedback }),
};

const Invoices = {
  generate: (projectId, data) => api.post(`/invoices/generate/${projectId}`, data),
  list:     (status)          => api.get('/invoices' + (status ? `?status=${status}` : '')),
  get:      (id)              => api.get(`/invoices/${id}`),
};

const Payments = {
  create:  (data) => api.post('/payments', data),
  history: ()     => api.get('/payments/history'),
};

const Notifications = {
  list:       (params = {}) => api.get('/notifications?' + new URLSearchParams(params)),
  markRead:   (id)          => api.patch(`/notifications/${id}/read`),
  markAllRead:()            => api.patch('/notifications/read-all'),
};

const Reviews = {
  post:            (data) => api.post('/reviews', data),
  forFreelancer:   (id)   => api.get(`/reviews/freelancer/${id}`),
};

const Admin = {
  stats:          ()            => api.get('/admin/stats'),
  users:          (params = {}) => api.get('/admin/users?' + new URLSearchParams(params)),
  suspendUser:    (id)          => api.patch(`/admin/users/${id}/suspend`),
  deleteUser:     (id)          => api.delete(`/admin/users/${id}`),
  projects:       (params = {}) => api.get('/admin/projects?' + new URLSearchParams(params)),
  topFreelancers: ()            => api.get('/admin/reports/top-freelancers'),
  revenue:        ()            => api.get('/admin/reports/revenue'),
};
