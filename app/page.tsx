'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Coffee, Heart, Users, Zap, Play } from 'lucide-react';

export default function Home() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <Coffee className="h-8 w-8 text-purple-500" />
          <span className="text-xl font-bold">Get Me a Chai</span>
        </div>
        {session ? (
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors">
              Dashboard
            </Link>
            <Link href={`/u/${session.user?.username || session.user?.name?.toLowerCase().replace(/\s+/g, '') || 'demouser'}`} className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors">
              My Profile
            </Link>
          </div>
        ) : (
          <Link href="/login" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors">
            Login
          </Link>
        )}
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <h1 className="text-6xl font-bold mr-4">Get Me a Chai</h1>
            <div className="relative">
              <Coffee className="h-16 w-16 text-purple-500 animate-bounce" />
              <div className="absolute -inset-2 bg-purple-500/20 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <p className="text-xl text-gray-300 mb-4">A crowdfunding platform for creators to fund their projects</p>
          <p className="text-lg text-gray-400 mb-8">A place where your fans can buy you a chai. Unleash the power of your fans and get your projects funded</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login" className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg text-lg font-semibold transition-all transform hover:scale-105">
              Start Free
            </Link>
            <button className="bg-transparent border-2 border-purple-600 hover:bg-purple-600 px-8 py-3 rounded-lg text-lg font-semibold transition-all">
              Read More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Your Fans can buy you a Chai</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-slate-700/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Heart className="h-12 w-12 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fans want to help</h3>
              <p className="text-gray-400">Your fans are available to support you</p>
            </div>

            <div className="text-center group">
              <div className="bg-slate-700/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Coffee className="h-12 w-12 text-yellow-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fans want to contribute</h3>
              <p className="text-gray-400">Your fans are willing to contribute financially</p>
            </div>

            <div className="text-center group">
              <div className="bg-slate-700/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-12 w-12 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fans want to collaborate</h3>
              <p className="text-gray-400">Your fans are ready to collaborate with you</p>
            </div>
          </div>
        </div>
      </section>

     {/* Video Section */}
<section className="py-20 px-6 bg-slate-900 text-white">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-bold mb-10">Learn more about us</h2>

    <div className="relative rounded-lg overflow-hidden aspect-video shadow-lg">
      <iframe
        className="w-full h-full"
        src="https://www.youtube.com/embed/QtaorVNAwbI?autoplay=0&rel=0"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  </div>
</section>

{/* Footer */}
<footer className="bg-slate-900 text-center py-8 text-gray-400">
  <p>Copyright © 2024 Get Me A Chai - All rights reserved</p>
</footer>

    </div>
  );
}