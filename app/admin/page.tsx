"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface AdminStats {
  totalUsers: number;
  totalAppointments: number;
  totalTestimonials: number;
  totalEvents: number;
  totalServices: number;
  totalMedia: number;
  pendingRegistrations: number;
}

interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  registeredAt: string;
}

interface Registration {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
}

export default function AdminConsole() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalAppointments: 0,
    totalTestimonials: 0,
    totalEvents: 0,
    totalServices: 0,
    totalMedia: 0,
    pendingRegistrations: 0
  });
  const [users, setUsers] = useState<User[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if already authenticated
    const authStatus = localStorage.getItem('adminAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      loadData();
    } else {
      setIsLoading(false);
    }
  }, []);

  const loadData = async () => {
    try {
      // Load users from localStorage (in production, this would be from MongoDB)
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Remove duplicates based on email and ensure unique IDs
      const uniqueUsers = storedUsers.filter((user: User, index: number, self: User[]) =>
        index === self.findIndex((u: User) => u.email === user.email)
      );
      
      setUsers(uniqueUsers);

      // Load registrations from localStorage
      const storedRegistrations = JSON.parse(localStorage.getItem('registrations') || '[]');
      setRegistrations(storedRegistrations);

      // Calculate stats
      setStats({
        totalUsers: uniqueUsers.length,
        totalAppointments: storedRegistrations.filter(r => r.status === 'approved').length,
        totalTestimonials: 12,
        totalEvents: 8,
        totalServices: 6,
        totalMedia: 24,
        pendingRegistrations: storedRegistrations.filter(r => r.status === 'pending').length
      });
    } catch (error) {
      console.error('Failed to load data:', error);
    }
    setIsLoading(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Change this to a secure password
      setIsAuthenticated(true);
      localStorage.setItem('adminAuthenticated', 'true');
      loadData();
    } else {
      alert('Invalid password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuthenticated');
    setPassword('');
  };

  const handleRegistrationAction = (id: string, action: 'approve' | 'reject') => {
    const updatedRegistrations = registrations.map(reg => 
      reg.id === id ? { ...reg, status: action === 'approve' ? 'approved' : 'rejected' } : reg
    );
    setRegistrations(updatedRegistrations);
    localStorage.setItem('registrations', JSON.stringify(updatedRegistrations));
    loadData();
  };

  const updateWebsiteContent = (section: string, content: string) => {
    localStorage.setItem(`content_${section}`, content);
    alert(`${section} updated successfully!`);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0b0b0c] flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 max-w-md w-full mx-4">
          <h1 className="text-3xl font-bold text-white mb-6 text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-lg text-white placeholder-gray-500"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Access Admin Console
            </button>
          </form>
          <p className="text-center text-gray-400 text-sm mt-4">
            Default password: admin123
          </p>
        </div>
      </div>
    );
  }

  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white">
        <h3 className="text-lg font-semibold mb-2">Total Users</h3>
        <p className="text-3xl font-bold">{stats.totalUsers}</p>
        <p className="text-blue-100 text-sm mt-2">Registered users</p>
      </div>
      
      <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white">
        <h3 className="text-lg font-semibold mb-2">Pending Requests</h3>
        <p className="text-3xl font-bold">{stats.pendingRegistrations}</p>
        <p className="text-green-100 text-sm mt-2">Awaiting approval</p>
      </div>
      
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white">
        <h3 className="text-lg font-semibold mb-2">Appointments</h3>
        <p className="text-3xl font-bold">{stats.totalAppointments}</p>
        <p className="text-purple-100 text-sm mt-2">Confirmed bookings</p>
      </div>
      
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl text-white">
        <h3 className="text-lg font-semibold mb-2">Testimonials</h3>
        <p className="text-3xl font-bold">{stats.totalTestimonials}</p>
        <p className="text-orange-100 text-sm mt-2">Client stories</p>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white/10 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-6">Registered Users</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-600">
              <th className="pb-3">Name</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Phone</th>
              <th className="pb-3">Registered</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-700">
                <td className="py-3">{user.fullName}</td>
                <td className="py-3">{user.email}</td>
                <td className="py-3">{user.phone}</td>
                <td className="py-3">{new Date(user.registeredAt).toLocaleDateString()}</td>
                <td className="py-3">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderRegistrations = () => (
    <div className="bg-white/10 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-6">Course & Event Registrations</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-600">
              <th className="pb-3">Name</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Course/Event</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg) => (
              <tr key={reg.id} className="border-b border-gray-700">
                <td className="py-3">{reg.name}</td>
                <td className="py-3">{reg.email}</td>
                <td className="py-3">{reg.course}</td>
                <td className="py-3">{new Date(reg.date).toLocaleDateString()}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded text-xs ${
                    reg.status === 'approved' ? 'bg-green-600 text-white' :
                    reg.status === 'rejected' ? 'bg-red-600 text-white' :
                    'bg-yellow-600 text-white'
                  }`}>
                    {reg.status}
                  </span>
                </td>
                <td className="py-3">
                  {reg.status === 'pending' && (
                    <>
                      <button 
                        onClick={() => handleRegistrationAction(reg.id, 'approve')}
                        className="bg-green-600 text-white px-3 py-1 rounded text-sm mr-2"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => handleRegistrationAction(reg.id, 'reject')}
                        className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContentEditor = () => (
    <div className="bg-white/10 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-6">Website Content Editor</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="text-lg font-medium">Homepage Hero Section</h4>
          <textarea 
            className="w-full h-32 bg-black/30 border border-gray-600 rounded-lg p-3 text-white"
            placeholder="Hero title..."
            defaultValue={localStorage.getItem('content_heroTitle') || ''}
            onBlur={(e) => updateWebsiteContent('heroTitle', e.target.value)}
          />
          <textarea 
            className="w-full h-24 bg-black/30 border border-gray-600 rounded-lg p-3 text-white"
            placeholder="Hero description..."
            defaultValue={localStorage.getItem('content_heroDescription') || ''}
            onBlur={(e) => updateWebsiteContent('heroDescription', e.target.value)}
          />
        </div>
        <div className="space-y-4">
          <h4 className="text-lg font-medium">About Page</h4>
          <textarea 
            className="w-full h-32 bg-black/30 border border-gray-600 rounded-lg p-3 text-white"
            placeholder="About page content..."
            defaultValue={localStorage.getItem('content_about') || ''}
            onBlur={(e) => updateWebsiteContent('about', e.target.value)}
          />
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return renderDashboard();
      case 'users': return renderUsers();
      case 'registrations': return renderRegistrations();
      case 'content': return renderContentEditor();
      default: return renderDashboard();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b0b0c] flex items-center justify-center">
        <div className="text-white">Loading admin console...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-md border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Admin Console</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Admin</span>
              <button 
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-black/30 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-1 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: '📊' },
              { id: 'users', label: 'Users', icon: '👥' },
              { id: 'registrations', label: 'Registrations', icon: '📝' },
              { id: 'content', label: 'Content', icon: '📝' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white border-b-2 border-blue-400'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </div>
    </div>
  );
}
