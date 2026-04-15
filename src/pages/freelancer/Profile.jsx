import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Header from '../../components/Header';
import { Edit2, Plus, Download, Star, Briefcase, Award } from 'lucide-react';

export default function FreelancerProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    title: 'Full Stack Developer',
    bio: 'Experienced developer with 5+ years in web development',
    hourlyRate: 50,
    skills: ['React', 'Node.js', 'Python', 'MongoDB', 'AWS'],
    portfolio: [
      { id: 1, name: 'E-commerce Platform', url: '#' },
      { id: 2, name: 'SaaS Dashboard', url: '#' },
    ],
    rating: 4.8,
    reviews: 42,
    completedProjects: 85,
  });

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Profile Header */}
          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-6">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="w-24 h-24 rounded-full"
                />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{user?.name}</h1>
                  <p className="text-xl text-indigo-600 font-medium mt-1">{profile.title}</p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-400" fill="currentColor" />
                      {profile.rating} ({profile.reviews} reviews)
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase size={16} />
                      {profile.completedProjects} projects
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition"
              >
                <Edit2 size={18} />
                {isEditing ? 'Done' : 'Edit Profile'}
              </button>
            </div>

            {/* Bio */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-gray-700">{profile.bio}</p>
              <p className="text-lg font-bold text-indigo-600 mt-4">${profile.hourlyRate}/hour</p>
            </div>
          </div>

          {/* Skills Section */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Skills & Expertise</h2>
              {isEditing && (
                <button className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700">
                  <Plus size={18} />
                  Add Skill
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              {profile.skills.map((skill, idx) => (
                <span key={idx} className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Section */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Portfolio</h2>
              {isEditing && (
                <button className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700">
                  <Plus size={18} />
                  Add Work
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profile.portfolio.map((work) => (
                <div key={work.id} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-bold text-gray-900 mb-2">{work.name}</h3>
                  <a href={work.url} className="text-indigo-600 hover:text-indigo-700 text-sm">
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Award size={24} className="text-indigo-600" />
                <h2 className="text-2xl font-bold text-gray-900">Certifications</h2>
              </div>
              {isEditing && (
                <button className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700">
                  <Plus size={18} />
                  Add Certification
                </button>
              )}
            </div>
            <div className="space-y-3">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-gray-900">Full Stack Development Masterclass</h3>
                <p className="text-sm text-gray-600">Completed · 2023</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-gray-900">AWS Solutions Architect Associate</h3>
                <p className="text-sm text-gray-600">Completed · 2022</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
