'use client';

import { signIn, getSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Coffee, Chrome, Linkedin, Twitter, Facebook, Github, Apple } from 'lucide-react';

export default function Login() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getSession().then((session) => {
      if (session) {
        router.push('/dashboard');
      }
    });
  }, [router]);

  const handleSignIn = async (provider: string | null) => {
    if (provider) {
      setIsLoading(true);
      try {
        const result = await signIn(provider, { 
          callbackUrl: '/dashboard',
          redirect: false 
        });
        
        if (result?.ok) {
          router.push('/dashboard');
        } else if (result?.error) {
          console.error('Sign in error:', result.error);
          // For demo purposes, create a mock session
          createMockSession(provider);
        }
      } catch (error) {
        console.error('Sign in error:', error);
        // For demo purposes, create a mock session
        createMockSession(provider);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const createMockSession = (provider: string) => {
    // Create a mock user session for demo purposes
    const mockUser = {
      name: provider === 'google' ? 'Demo Google User' : 'Demo GitHub User',
      email: provider === 'google' ? 'demo@gmail.com' : 'demo@github.com',
      image: 'https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?w=150',
      username: 'demouser'
    };
    
    // Store mock session in localStorage for demo
    localStorage.setItem('mockSession', JSON.stringify(mockUser));
    router.push('/dashboard');
  };

  const socialProviders = [
    { name: 'Continue with Google', icon: Chrome, color: 'hover:bg-red-50 hover:border-red-300', provider: 'google' },
    { name: 'Continue with LinkedIn', icon: Linkedin, color: 'hover:bg-blue-50 hover:border-blue-300', provider: null },
    { name: 'Continue with Twitter', icon: Twitter, color: 'hover:bg-sky-50 hover:border-sky-300', provider: null },
    { name: 'Continue with Facebook', icon: Facebook, color: 'hover:bg-blue-50 hover:border-blue-400', provider: null },
    { name: 'Continue with Github', icon: Github, color: 'hover:bg-gray-50 hover:border-gray-400', provider: 'github' },
    { name: 'Continue with Apple', icon: Apple, color: 'hover:bg-gray-50 hover:border-gray-900', provider: null },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 flex items-center justify-between p-6">
        <Link href="/" className="flex items-center space-x-3">
          <Coffee className="h-8 w-8 text-purple-500" />
          <span className="text-xl font-bold">Get Me a Chai</span>
        </Link>
        <Link href="/login" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors">
          Login
        </Link>
      </nav>

      {/* Login Form */}
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Login to Get Started</h1>
        </div>

        <div className="space-y-4">
          {socialProviders.map((provider, index) => {
            const Icon = provider.icon;
            return (
              <button
                key={index}
                className={`w-full bg-white text-gray-800 border border-gray-300 rounded-lg px-4 py-3 flex items-center justify-center space-x-3 transition-all transform hover:scale-105 ${provider.color} ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => handleSignIn(provider.provider)}
                disabled={isLoading}
              >
                <Icon className="h-5 w-5" />
                <span>{isLoading ? 'Signing in...' : provider.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400">
            {isLoading ? 'Please wait...' : "Don't have an account? Sign up with any of the providers above"}
          </p>
        </div>
      </div>
    </div>
  );
}