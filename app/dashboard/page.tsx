'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Coffee, User } from 'lucide-react';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [mockSession, setMockSession] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    profilePicture: '',
    coverPicture: '',
    razorpayId: '',
    razorpaySecret: ''
  });

  useEffect(() => {
    // Check for mock session first
    const storedMockSession = localStorage.getItem('mockSession');
    if (storedMockSession) {
      const mockUser = JSON.parse(storedMockSession);
      setMockSession(mockUser);
      setFormData({
        name: mockUser.name || '',
        email: mockUser.email || '',
        username: mockUser.username || '',
        profilePicture: mockUser.image || '',
        coverPicture: '',
        razorpayId: '',
        razorpaySecret: ''
      });
      return;
    }
    
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchUserData();
    }
  }, [status, router]);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/user');
      if (response.ok) {
        const userData = await response.json();
        setFormData({
          name: userData.name || '',
          email: userData.email || '',
          username: userData.username || '',
          profilePicture: userData.profilePicture || '',
          coverPicture: userData.coverPicture || '',
          razorpayId: userData.razorpayId || '',
          razorpaySecret: userData.razorpaySecret || ''
        });
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    if (mockSession) {
      // Update mock session
      const updatedMockSession = { ...mockSession, ...formData };
      localStorage.setItem('mockSession', JSON.stringify(updatedMockSession));
      alert('Profile updated successfully! (Demo mode)');
      return;
    }
    
    try {
      const response = await fetch('/api/user', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Profile updated successfully!');
      } else {
        alert('Error updating profile');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error updating profile');
    }
  };

  const handleSignOut = () => {
    if (mockSession) {
      localStorage.removeItem('mockSession');
      setMockSession(null);
      router.push('/');
      return;
    }
    signOut({ callbackUrl: '/' });
  };

  if (status === 'loading' && !mockSession) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center space-x-3">
          <Coffee className="h-8 w-8 text-purple-500" />
          <span className="text-xl font-bold">Get Me a Chai</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link href={`/u/${formData.username || 'demouser'}`} className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors">
            {mockSession ? 'My Profile (Demo)' : 'Account'}
          </Link>
          <button 
            onClick={handleSignOut}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-8">
          Welcome to your Dashboard {mockSession ? '(Demo Mode)' : ''}
        </h1>

        <div className="bg-slate-800/50 rounded-lg p-8">
          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Profile Picture */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Profile Picture</label>
              <input
                type="url"
                name="profilePicture"
                value={formData.profilePicture}
                onChange={handleInputChange}
                placeholder="https://example.com/profile.jpg"
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Cover Picture */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Cover Picture</label>
              <input
                type="url"
                name="coverPicture"
                value={formData.coverPicture}
                onChange={handleInputChange}
                placeholder="https://example.com/cover.jpg"
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Razorpay ID */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Razorpay Id</label>
              <input
                type="text"
                name="razorpayId"
                value={formData.razorpayId}
                onChange={handleInputChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Razorpay Secret */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Razorpay Secret</label>
              <input
                type="password"
                name="razorpaySecret"
                value={formData.razorpaySecret}
                onChange={handleInputChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              {mockSession ? 'Save (Demo)' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}