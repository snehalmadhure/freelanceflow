import React, { createContext, useContext, useState, useEffect } from 'react';

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load from local storage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem('workzen_projects');
        if (stored) setProjects(JSON.parse(stored));
      } catch (error) {}
      setLoading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const saveProjects = (updatedProjects) => {
    setProjects(updatedProjects);
    localStorage.setItem('workzen_projects', JSON.stringify(updatedProjects));
  };

  const addProject = (projectData) => {
    const newProject = {
      id: Math.random().toString(36).substr(2, 9),
      ...projectData,
      postedDate: new Date().toLocaleDateString(),
      postedBy: projectData.postedBy || 'Anonymous',
      clientId: projectData.clientId || null,
      status: 'Open', // Open, Assigned, In_Progress, Completed, Paid
      applications: [], 
      assignedTo: null,
      createdAt: new Date().toISOString(),
    };
    saveProjects([newProject, ...projects]);
    return newProject;
  };

  // Freelancer applies to a project
  const applyToProject = (projectId, user, coverLetter) => {
    const updated = projects.map(p => {
      if (p.id === projectId) {
        const newApp = {
          id: Math.random().toString(36).substr(2, 9),
          freelancerId: user.id,
          freelancerName: user.name || user.email,
          coverLetter,
          status: 'pending', // pending, accepted, rejected
          appliedAt: new Date().toISOString(),
        };
        const currentApps = p.applications || [];
        return { ...p, applications: [...currentApps, newApp] };
      }
      return p;
    });
    saveProjects(updated);
  };

  // Client selects an applicant
  const selectApplicant = (projectId, applicationId) => {
    const updated = projects.map(p => {
      if (p.id === projectId) {
        const applications = (p.applications || []).map(app => 
          app.id === applicationId ? { ...app, status: 'accepted' } : { ...app, status: 'rejected' }
        );
        const selectedApp = applications.find(a => a.id === applicationId);
        return { 
          ...p, 
          applications, 
          assignedTo: selectedApp.freelancerId,
          assignedFreelancerName: selectedApp.freelancerName,
          status: 'Assigned' // Awaiting freelancer to accept/start work
        };
      }
      return p;
    });
    saveProjects(updated);
  };

  // Freelancer accepts/starts the project
  const startProject = (projectId) => {
    const updated = projects.map(p =>
      p.id === projectId ? { ...p, status: 'In_Progress' } : p
    );
    saveProjects(updated);
  };

  // Freelancer declines the offer
  const declineProjectOffer = (projectId) => {
    const updated = projects.map(p => {
      if (p.id === projectId) {
        // Reset the application status for the assigned person to 'rejected'
        const applications = (p.applications || []).map(app => 
          app.freelancerId === p.assignedTo ? { ...app, status: 'rejected' } : app
        );
        return { 
          ...p, 
          status: 'Open', 
          assignedTo: null, 
          assignedFreelancerName: null,
          applications 
        };
      }
      return p;
    });
    saveProjects(updated);
  };

  // Freelancer submits work
  const submitWork = (projectId) => {
    const updated = projects.map(p =>
      p.id === projectId ? { ...p, status: 'Completed', paymentStatus: 'Pending' } : p
    );
    saveProjects(updated);
  };

  // Client pays freelancer
  const payForProject = (projectId) => {
    const updated = projects.map(p =>
      p.id === projectId ? { ...p, status: 'Paid', paymentStatus: 'Paid' } : p
    );
    saveProjects(updated);
  };

  const getProjects = () => projects;
  const getProjectById = (id) => projects.find(p => p.id === id);

  const updateProject = (id, updates) => {
    const updatedProjects = projects.map(p => p.id === id ? { ...p, ...updates } : p);
    saveProjects(updatedProjects);
  };

  const deleteProject = (id) => {
    const updatedProjects = projects.filter(p => p.id !== id);
    saveProjects(updatedProjects);
  };

  return (
    <ProjectContext.Provider value={{
      projects,
      loading,
      addProject,
      getProjects,
      getProjectById,
      updateProject,
      deleteProject,
      applyToProject,
      selectApplicant,
      startProject,
      declineProjectOffer,
      submitWork,
      payForProject
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => useContext(ProjectContext);
