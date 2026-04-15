const STORAGE_KEY = 'workzenData';
const SESSION_KEY = 'workzenSession';

const defaultData = {
  users: [
    { username: 'client', email: 'client@workzen.com', name: 'Casey Client', role: 'client', password: 'client123' },
    { username: 'freelancer', email: 'freelancer@workzen.com', name: 'Finley Freelancer', role: 'freelancer', password: 'freelancer123' },
    { username: 'host', email: 'host@workzen.com', name: 'Harper Host', role: 'host', password: 'host123' }
  ],
  projects: [
    {
      id: 1,
      title: 'Brand identity for a fintech startup',
      category: 'Graphic Design',
      budget: 1200,
      description: 'Create a memorable visual identity, logo, and brand guide for a modern finance platform.',
      client: 'client',
      status: 'open',
      selectedFreelancer: null,
      workSubmitted: false,
      paymentReleased: false,
      proposals: [
        {
          id: 'p1',
          freelancer: 'freelancer',
          proposal: 'I have built fintech brands before and can deliver high-quality visuals on time.',
          status: 'pending',
          submittedAt: '2026-04-12'
        }
      ]
    },
    {
      id: 2,
      title: 'React dashboard for remote teams',
      category: 'Web Dev',
      budget: 2400,
      description: 'Build a responsive team collaboration dashboard with analytics, chat, and project tracking.',
      client: 'client',
      status: 'open',
      selectedFreelancer: null,
      workSubmitted: false,
      paymentReleased: false,
      proposals: []
    },
    {
      id: 3,
      title: 'iOS app for wellness coaching',
      category: 'Mobile App',
      budget: 3600,
      description: 'Design and develop an iOS app with journaling, habit tracking, and video lessons.',
      client: 'client',
      status: 'open',
      selectedFreelancer: null,
      workSubmitted: false,
      paymentReleased: false,
      proposals: []
    }
  ],
  invoices: []
};

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return JSON.parse(JSON.stringify(defaultData));
  }
  return JSON.parse(stored);
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getSession() {
  const stored = localStorage.getItem(SESSION_KEY);
  return stored ? JSON.parse(stored) : null;
}

function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function createAlert(target, message, type = 'danger') {
  if (!target) return;
  target.innerHTML = `<div class="alert alert-${type} py-2">${message}</div>`;
}

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function initializeApp() {
  loadData();
}

function findUser(identifier) {
  const data = loadData();
  return data.users.find(user => user.username === identifier || user.email === identifier);
}

function loginUser(identifier, password, role) {
  const user = findUser(identifier);
  if (!user || user.password !== password || user.role !== role) {
    return { success: false, message: 'Invalid credentials or role. Please check your username/email, password, and selected role.' };
  }
  setSession({ username: user.username, name: user.name, role: user.role });
  return { success: true };
}

function registerUser({ username, email, name, password, role }) {
  const data = loadData();
  if (data.users.some(user => user.username === username || user.email === email)) {
    return { success: false, message: 'This username or email is already registered.' };
  }
  data.users.push({ username, email, name, role, password });
  saveData(data);
  setSession({ username, name, role });
  return { success: true };
}

function redirectToHome() {
  window.location.href = 'index.html';
}

function getProject(projectId) {
  const data = loadData();
  return data.projects.find(project => project.id === Number(projectId));
}

function updateProject(updatedProject) {
  const data = loadData();
  data.projects = data.projects.map(project => project.id === updatedProject.id ? updatedProject : project);
  saveData(data);
}

function addProposal(projectId, freelancer, proposalText) {
  const project = getProject(projectId);
  if (!project || project.proposals.some(item => item.freelancer === freelancer)) {
    return false;
  }
  project.proposals.push({
    id: `p-${Date.now()}`,
    freelancer,
    proposal: proposalText,
    status: 'pending',
    submittedAt: new Date().toLocaleDateString()
  });
  updateProject(project);
  return true;
}

function acceptProposal(projectId, proposalId) {
  const project = getProject(projectId);
  if (!project) return false;
  project.proposals = project.proposals.map(proposal => {
    if (proposal.id === proposalId) return { ...proposal, status: 'accepted' };
    if (proposal.status === 'pending') return { ...proposal, status: proposal.status };
    return proposal;
  });
  const accepted = project.proposals.find(proposal => proposal.id === proposalId);
  project.selectedFreelancer = accepted ? accepted.freelancer : project.selectedFreelancer;
  project.status = 'in progress';
  updateProject(project);
  return true;
}

function rejectProposal(projectId, proposalId) {
  const project = getProject(projectId);
  if (!project) return false;
  project.proposals = project.proposals.map(proposal => proposal.id === proposalId ? { ...proposal, status: 'rejected' } : proposal);
  updateProject(project);
  return true;
}

function submitWork(projectId, note) {
  const project = getProject(projectId);
  if (!project || project.status !== 'in progress') return false;
  project.workSubmitted = true;
  project.workNote = note;
  project.workSubmittedAt = new Date().toLocaleDateString();
  updateProject(project);
  return true;
}

function releasePayment(projectId) {
  const project = getProject(projectId);
  if (!project || !project.workSubmitted || project.paymentReleased) return false;
  project.paymentReleased = true;
  project.status = 'completed';
  const invoice = {
    id: `INV-${Date.now()}`,
    projectId: project.id,
    title: project.title,
    freelancer: project.selectedFreelancer,
    client: project.client,
    amount: project.budget,
    createdAt: new Date().toLocaleDateString(),
    status: 'Paid',
    description: `Invoice for work completed on ${project.title}`
  };
  const data = loadData();
  data.invoices.push(invoice);
  data.projects = data.projects.map(item => item.id === project.id ? project : item);
  saveData(data);
  return invoice;
}

function createProject({ title, category, budget, description, client }) {
  const data = loadData();
  const project = {
    id: data.projects.length ? Math.max(...data.projects.map(p => p.id)) + 1 : 1,
    title,
    category,
    budget: Number(budget),
    description,
    client,
    status: 'open',
    selectedFreelancer: null,
    workSubmitted: false,
    paymentReleased: false,
    proposals: []
  };
  data.projects.unshift(project);
  saveData(data);
  return project;
}

function getUserProjects(username) {
  const data = loadData();
  return data.projects.filter(project => project.client === username);
}

function getFreelancerProposals(username) {
  const data = loadData();
  return data.projects
    .map(project => ({ project, proposal: project.proposals.find(item => item.freelancer === username) }))
    .filter(item => item.proposal);
}

function getInvoicesForFreelancer(username) {
  const data = loadData();
  return data.invoices.filter(invoice => invoice.freelancer === username);
}

function renderClientDashboard(session) {
  const data = loadData();
  const projects = getUserProjects(session.username);
  const proposalsCount = projects.reduce((count, project) => count + project.proposals.filter(p => p.status === 'pending').length, 0);

  const dashboard = document.getElementById('dashboard-content');
  dashboard.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 class="h3 mb-1">Client dashboard</h1>
        <p class="text-muted mb-0">Post projects, review freelancer applications, and release payment.</p>
      </div>
      <div class="text-end">
        <div class="badge bg-primary py-2 px-3">${projects.length} projects</div>
        <div class="badge bg-secondary py-2 px-3 ms-2">${proposalsCount} pending proposals</div>
      </div>
    </div>
    <div class="card p-4 mb-4">
      <h5>Post a new project</h5>
      <form id="create-project-form" class="row g-3 mt-2">
        <div class="col-md-6">
          <label class="form-label">Project title</label>
          <input class="form-control" name="title" required />
        </div>
        <div class="col-md-6">
          <label class="form-label">Category</label>
          <input class="form-control" name="category" placeholder="Design, Web Dev, Mobile App" required />
        </div>
        <div class="col-md-4">
          <label class="form-label">Budget</label>
          <input class="form-control" name="budget" type="number" min="100" required />
        </div>
        <div class="col-md-8">
          <label class="form-label">Description</label>
          <input class="form-control" name="description" placeholder="Tell freelancers what you need" required />
        </div>
        <div class="col-12">
          <button class="btn btn-primary">Publish project</button>
        </div>
      </form>
    </div>
    <div class="row g-4">
      <div class="col-lg-7">
        <div class="card p-4">
          <h5>Your projects</h5>
          <div class="mt-3">
            ${projects.length ? projects.map(project => renderClientProjectCard(project)).join('') : '<p class="text-muted">You have not posted any projects yet.</p>'}
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card p-4">
          <h5>Workflow status</h5>
          <p class="text-muted">Use the project cards to review proposals, accept the best fit, and release payment after work is completed.</p>
          <ul class="list-group list-group-flush mt-3">
            <li class="list-group-item">Post a project → receive freelancer applications</li>
            <li class="list-group-item">Review proposals → accept or reject</li>
            <li class="list-group-item">Approve submitted work → release payment</li>
            <li class="list-group-item">Invoice is generated automatically when a payment is released</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  document.getElementById('create-project-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const title = form.title.value.trim();
    const category = form.category.value.trim();
    const budget = form.budget.value.trim();
    const description = form.description.value.trim();
    createProject({ title, category, budget, description, client: session.username });
    renderClientDashboard(session);
  });

  Array.from(document.querySelectorAll('.accept-proposal')).forEach(button => {
    button.addEventListener('click', () => {
      acceptProposal(button.dataset.projectId, button.dataset.proposalId);
      renderClientDashboard(session);
    });
  });

  Array.from(document.querySelectorAll('.reject-proposal')).forEach(button => {
    button.addEventListener('click', () => {
      rejectProposal(button.dataset.projectId, button.dataset.proposalId);
      renderClientDashboard(session);
    });
  });

  Array.from(document.querySelectorAll('.release-payment')).forEach(button => {
    button.addEventListener('click', () => {
      releasePayment(button.dataset.projectId);
      renderClientDashboard(session);
    });
  });
}

function renderClientProjectCard(project) {
  const proposalRows = project.proposals.length ? project.proposals.map(proposal => `
      <div class="proposal-item p-3 mb-3 rounded bg-light">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <div>
            <strong>${proposal.freelancer}</strong>
            <span class="badge bg-${proposal.status === 'pending' ? 'warning' : proposal.status === 'accepted' ? 'success' : 'danger'} ms-2 text-white">${proposal.status}</span>
          </div>
          <small class="text-muted">${proposal.submittedAt}</small>
        </div>
        <p class="mb-2">${proposal.proposal}</p>
        ${proposal.status === 'pending' ? `
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-success accept-proposal" data-project-id="${project.id}" data-proposal-id="${proposal.id}">Accept</button>
            <button class="btn btn-sm btn-outline-secondary reject-proposal" data-project-id="${project.id}" data-proposal-id="${proposal.id}">Reject</button>
          </div>
        ` : ''}
      </div>
    `).join('') : '<p class="text-muted">No proposals yet.</p>';

  return `
    <div class="project-card card p-4 mb-4">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h6 class="mb-1">${project.title}</h6>
          <small class="text-muted">${project.category} · $${project.budget}</small>
        </div>
        <span class="badge bg-${project.status === 'open' ? 'info' : project.status === 'in progress' ? 'primary' : 'success'} text-white">${project.status}</span>
      </div>
      <p class="text-muted mb-3">${project.description}</p>
      <div class="mb-3">
        <strong>Applications</strong>
        <div class="mt-3">${proposalRows}</div>
      </div>
      ${project.selectedFreelancer && project.workSubmitted && !project.paymentReleased ? `
        <button class="btn btn-primary release-payment" data-project-id="${project.id}">Release payment to ${project.selectedFreelancer}</button>
      ` : project.paymentReleased ? `
        <div class="text-success">Payment released and invoice generated.</div>
      ` : ''}
    </div>
  `;
}

function renderFreelancerDashboard(session) {
  const data = loadData();
  const proposals = getFreelancerProposals(session.username);
  const invoices = getInvoicesForFreelancer(session.username);
  const activeProject = proposals.find(item => item.proposal.status === 'accepted');

  const dashboard = document.getElementById('dashboard-content');
  dashboard.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 class="h3 mb-1">Freelancer dashboard</h1>
        <p class="text-muted mb-0">Browse new projects, submit work, and track your payments.</p>
      </div>
      <div class="text-end">
        <div class="badge bg-primary py-2 px-3">${proposals.length} proposals</div>
        <div class="badge bg-secondary py-2 px-3 ms-2">${invoices.length} invoices</div>
      </div>
    </div>
    <div class="row g-4">
      <div class="col-lg-7">
        <div class="card p-4 mb-4">
          <h5>Accepted work</h5>
          ${activeProject ? renderFreelancerWorkCard(activeProject) : '<p class="text-muted">No accepted projects yet. Apply to open opportunities in the marketplace.</p>'}
        </div>
        <div class="card p-4">
          <h5>Your applications</h5>
          ${proposals.length ? proposals.map(item => renderFreelancerProposalCard(item)).join('') : '<p class="text-muted">You have not applied to any projects.</p>'}
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card p-4 mb-4">
          <h5>Payments & invoices</h5>
          ${invoices.length ? invoices.map(invoice => renderInvoiceCard(invoice)).join('') : '<p class="text-muted">Payments will appear here when your work is approved.</p>'}
        </div>
        <div class="card p-4">
          <h5>How it works</h5>
          <ul class="list-group list-group-flush mt-3">
            <li class="list-group-item">Apply to projects with a strong proposal.</li>
            <li class="list-group-item">Wait for client approval.</li>
            <li class="list-group-item">Submit completed work through your dashboard.</li>
            <li class="list-group-item">Receive payment and a generated invoice automatically.</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  if (activeProject) {
    document.getElementById('work-submit-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const note = document.getElementById('work-note').value.trim();
      submitWork(activeProject.project.id, note);
      renderFreelancerDashboard(session);
    });
  }
}

function renderFreelancerProposalCard(item) {
  const project = item.project;
  const proposal = item.proposal;
  return `
    <div class="proposal-card card p-3 mb-3">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div>
          <h6 class="mb-1">${project.title}</h6>
          <small class="text-muted">${project.category} · $${project.budget}</small>
        </div>
        <span class="badge bg-${proposal.status === 'accepted' ? 'success' : proposal.status === 'pending' ? 'warning' : 'danger'} text-white">${proposal.status}</span>
      </div>
      <p class="text-muted mb-2">${proposal.proposal}</p>
      <small class="text-muted">Applied ${proposal.submittedAt}</small>
    </div>
  `;
}

function renderFreelancerWorkCard(item) {
  const project = item.project;
  return `
    <div class="card p-4 mb-3">
      <h6 class="mb-2">${project.title}</h6>
      <p class="text-muted mb-3">${project.description}</p>
      ${project.workSubmitted ? `
        <div class="alert alert-info">Work submitted on ${project.workSubmittedAt}. Waiting for client release.</div>
      ` : `
        <form id="work-submit-form">
          <div class="mb-3">
            <label class="form-label">Completed work summary</label>
            <textarea id="work-note" class="form-control" rows="4" required>${project.workNote || ''}</textarea>
          </div>
          <button class="btn btn-primary">Submit work</button>
        </form>
      `}
    </div>
  `;
}

function renderInvoiceCard(invoice) {
  return `
    <div class="invoice-card card p-3 mb-3">
      <div class="d-flex justify-content-between mb-2">
        <div>
          <strong>${invoice.id}</strong>
          <div class="text-muted">${invoice.title}</div>
        </div>
        <span class="badge bg-success">${invoice.status}</span>
      </div>
      <p class="mb-1">$${invoice.amount} paid</p>
      <small class="text-muted">${invoice.createdAt}</small>
    </div>
  `;
}

function renderHostDashboard(session) {
  const dashboard = document.getElementById('dashboard-content');
  dashboard.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 class="h3 mb-1">Host dashboard</h1>
        <p class="text-muted mb-0">Manage events, review bookings, and keep your community running smoothly.</p>
      </div>
      <div>
        <span class="badge bg-primary py-2 px-3">Host tools</span>
      </div>
    </div>
    <div class="row g-4">
      <div class="col-lg-7">
        <div class="card p-4 mb-4">
          <h5>Hosted events</h5>
          <div class="mt-3">
            <div class="event-item p-3 mb-3 rounded bg-light">
              <h6>Virtual mentorship meetup</h6>
              <p class="mb-1 text-muted">Scheduled for May 18 · 12 attendees</p>
            </div>
            <div class="event-item p-3 mb-3 rounded bg-light">
              <h6>Portfolio review workshop</h6>
              <p class="mb-1 text-muted">Scheduled for May 24 · 8 seats remaining</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card p-4 mb-4">
          <h5>Host actions</h5>
          <div class="d-grid gap-3 mt-3">
            <button class="btn btn-outline-primary">Create an event</button>
            <button class="btn btn-outline-primary">Review attendee requests</button>
            <button class="btn btn-outline-primary">Send updates to participants</button>
          </div>
        </div>
        <div class="card p-4">
          <h5>Fast summary</h5>
          <ul class="list-group list-group-flush mt-3">
            <li class="list-group-item">3 active sessions</li>
            <li class="list-group-item">18 pending requests</li>
            <li class="list-group-item">92% satisfaction rate</li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderMarketplace(session) {
  const data = loadData();
  const projects = data.projects;
  const openProjects = projects.filter(project => project.status === 'open');
  const myProjects = getUserProjects(session.username);
  const userProposals = getFreelancerProposals(session.username);

  const container = document.getElementById('marketplace-content');
  let content = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 class="h3 mb-1">Project Marketplace</h1>
        <p class="text-muted mb-0">${session.role === 'freelancer' ? 'Browse available work and submit proposals.' : session.role === 'client' ? 'Manage your project listings and review applications.' : 'Explore marketplace activity as a host.'}</p>
      </div>
      ${session.role === 'client' ? '<a href="dashboard.html" class="btn btn-outline-primary btn-sm">Go to dashboard</a>' : '<a href="dashboard.html" class="btn btn-outline-primary btn-sm">My dashboard</a>'}
    </div>
  `;

  if (session.role === 'client') {
    content += `
      <div class="card p-4 mb-4">
        <h5>Your project listings</h5>
        ${myProjects.length ? myProjects.map(project => `
          <div class="project-list card p-3 mb-3">
            <div class="d-flex justify-content-between mb-2">
              <div>
                <strong>${project.title}</strong>
                <div class="text-muted small">${project.category} · $${project.budget}</div>
              </div>
              <span class="badge bg-${project.status === 'open' ? 'info' : project.status === 'in progress' ? 'primary' : 'success'} text-white">${project.status}</span>
            </div>
            <p class="text-muted mb-2">${project.description}</p>
            <div class="text-muted small">${project.proposals.length} applications</div>
          </div>
        `).join('') : '<p class="text-muted">You have not posted any projects yet.</p>'}
      </div>
    `;
  }

  if (session.role === 'freelancer') {
    content += `
      <div class="row g-4 mb-4">
        <div class="col-lg-8">
          <div class="card p-4">
            <h5>Open projects</h5>
            ${openProjects.length ? openProjects.map(project => renderMarketplaceProjectCard(project, session)).join('') : '<p class="text-muted">No open projects available right now.</p>'}
          </div>
        </div>
        <div class="col-lg-4">
          <div class="card p-4">
            <h5>Your activity</h5>
            <div class="mt-3">
              <p class="mb-2"><strong>${userProposals.length}</strong> active applications</p>
              <p class="mb-0 text-muted">Submitted proposals are tracked on your dashboard.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (session.role === 'host') {
    content += `
      <div class="card p-4">
        <h5>Community marketplace</h5>
        <p class="text-muted">Hosts can monitor site activity, collaborate with clients, and support freelancers through events.</p>
      </div>
    `;
  }

  container.innerHTML = content;
  Array.from(document.querySelectorAll('.apply-project')).forEach(button => {
    button.addEventListener('click', () => {
      const projectId = button.dataset.projectId;
      const proposalText = document.getElementById(`proposal-${projectId}`).value.trim();
      if (!proposalText) {
        alert('Please enter a proposal note.');
        return;
      }
      addProposal(projectId, session.username, proposalText);
      renderMarketplace(session);
    });
  });
}

function renderMarketplaceProjectCard(project, session) {
  const existingProposal = project.proposals.find(item => item.freelancer === session.username);
  return `
    <div class="project-card card p-4 mb-4">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h6 class="mb-1">${project.title}</h6>
          <small class="text-muted">${project.category} · $${project.budget}</small>
        </div>
        <span class="badge bg-info text-white">${project.status}</span>
      </div>
      <p class="text-muted mb-3">${project.description}</p>
      ${existingProposal ? `<div class="alert alert-secondary py-2">Proposal submitted. Status: ${existingProposal.status}</div>` : `
        <div class="mb-3">
          <textarea id="proposal-${project.id}" class="form-control" rows="3" placeholder="Write a short proposal explaining why you are the best fit"></textarea>
        </div>
        <button class="btn btn-primary apply-project" data-project-id="${project.id}">Apply to this project</button>
      `}
    </div>
  `;
}

function initLoginPage() {
  initializeApp();
  const role = getQueryParam('role');
  const roleNames = { client: 'Client', freelancer: 'Freelancer', host: 'Host' };
  const selectedRole = role && roleNames[role] ? role : null;
  const formHeading = document.getElementById('login-heading');
  const roleLabel = document.getElementById('role-label');
  const roleButtons = document.getElementById('role-selection');
  const loginForm = document.getElementById('login-form');
  const errorContainer = document.getElementById('login-error');

  if (!selectedRole) {
    roleButtons.innerHTML = Object.entries(roleNames).map(([key, label]) => `<a href="login.html?role=${key}" class="btn btn-outline-primary w-100 mb-2">${label} login</a>`).join('');
    loginForm.style.display = 'none';
    formHeading.textContent = 'Choose your role';
    roleLabel.textContent = 'Select a role to continue';
    return;
  }

  formHeading.textContent = `${roleNames[selectedRole]} login`;
  roleLabel.textContent = `Enter your ${roleNames[selectedRole].toLowerCase()} username or email`;
  loginForm.querySelector('[name="role"]').value = selectedRole;

  loginForm.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const identifier = form.identifier.value.trim();
    const password = form.password.value;
    const roleValue = form.role.value;
    const result = loginUser(identifier, password, roleValue);
    if (!result.success) {
      createAlert(errorContainer, result.message);
      return;
    }
    window.location.href = 'dashboard.html';
  });
}

function initRegisterPage() {
  initializeApp();
  const role = getQueryParam('role');
  const roleNames = { client: 'Client', freelancer: 'Freelancer', host: 'Host' };
  const selectedRole = role && roleNames[role] ? role : null;
  const formHeading = document.getElementById('signup-heading');
  const roleLabel = document.getElementById('signup-role-label');
  const roleButtons = document.getElementById('role-selection');
  const signupForm = document.getElementById('signup-form');
  const errorContainer = document.getElementById('signup-error');

  if (!selectedRole) {
    roleButtons.innerHTML = Object.entries(roleNames).map(([key, label]) => `<a href="register.html?role=${key}" class="btn btn-outline-primary w-100 mb-2">${label} sign up</a>`).join('');
    signupForm.style.display = 'none';
    formHeading.textContent = 'Create your account';
    roleLabel.textContent = 'Choose a role to continue';
    return;
  }

  formHeading.textContent = `Sign up as ${roleNames[selectedRole]}`;
  roleLabel.textContent = `${roleNames[selectedRole]} account details`;
  signupForm.querySelector('[name="role"]').value = selectedRole;

  signupForm.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.name.value.trim();
    const username = form.username.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const roleValue = form.role.value;
    const result = registerUser({ username, email, name, password, role: roleValue });
    if (!result.success) {
      createAlert(errorContainer, result.message);
      return;
    }
    window.location.href = 'dashboard.html';
  });
}

function initDashboardPage() {
  initializeApp();
  const session = getSession();
  if (!session) {
    redirectToHome();
    return;
  }
  const headerRole = document.getElementById('dashboard-role');
  const userName = document.getElementById('dashboard-name');
  if (headerRole) headerRole.textContent = session.role;
  if (userName) userName.textContent = session.name;

  if (session.role === 'client') renderClientDashboard(session);
  else if (session.role === 'freelancer') renderFreelancerDashboard(session);
  else renderHostDashboard(session);
}

function initMarketplacePage() {
  initializeApp();
  const session = getSession();
  if (!session) {
    redirectToHome();
    return;
  }
  renderMarketplace(session);
}

window.WorkzenApp = {
  initLoginPage,
  initRegisterPage,
  initDashboardPage,
  initMarketplacePage,
  redirectToHome
};
