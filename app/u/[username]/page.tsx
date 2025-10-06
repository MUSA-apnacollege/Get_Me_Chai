'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { Coffee, User, X } from 'lucide-react';
import PaymentModal from '@/components/PaymentModal';

interface CreatorProfileProps {
  params: {
    username: string;
  };
}

export default function CreatorProfile({ params }: CreatorProfileProps) {
  const { data: session } = useSession();
  const [paymentForm, setPaymentForm] = useState({
    name: '',
    message: '',
    amount: ''
  });
  const [payments, setPayments] = useState([
    { name: 'Vijay', amount: 46666, message: 'Loan se paisa hain' },
    { name: 'Harry', amount: 45500, message: 'Le lo bhai' },
    { name: 'Kriti', amount: 566, message: 'Rakh lo bhaiya' },
    { name: 'Harry', amount: 200, message: '200 rs le lo' },
    { name: 'Shubh', amount: 122, message: 'bhai rakh lena toffee kha lena' },
    { name: 'Rohan', amount: 46, message: 'nahi dunga' },
    { name: 'Harry', amount: 45, message: 'testing' },
    { name: 'Harry', amount: 45, message: 'sdfsdf' },
  ]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [creator, setCreator] = useState(null);

  useEffect(() => {
    fetchCreatorData();
    fetchPayments();
  }, [params.username]);

  const handleRemoveDonation = (index: number) => {
    if (confirm('Are you sure you want to remove this donation?')) {
      setPayments(prev => prev.filter((_, i) => i !== index));
    }
  };

  const fetchCreatorData = async () => {
    // For demo purposes, using static data
    setCreator({
      name: params.username === 'musaking22222' ? 'corvus3' : params.username,
      title: 'Creating Amazing Content for Everyone',
      description: `Let's help ${params.username === 'musaking22222' ? 'corvus3' : params.username} get a chai`,
      stats: '9 Payments • ₹93194 raised',
      avatar: 'https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?w=150',
      coverImage: 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?w=800',
    });
  };

  const fetchPayments = async () => {
    try {
      const response = await fetch(`/api/payments?username=${params.username}`);
      if (response.ok) {
        const paymentsData = await response.json();
        setPayments(paymentsData);
      }
    } catch (error) {
      console.error('Error fetching payments:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPaymentForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setPaymentForm(prev => ({
      ...prev,
      amount: amount.toString()
    }));
  };

  const handlePayment = async () => {
    if (!paymentForm.name || !paymentForm.amount) {
      alert('Please fill in name and amount');
      return;
    }
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    // Add the new payment to the list
    const newPayment = {
      name: paymentForm.name,
      amount: parseInt(paymentForm.amount) || 0,
      message: paymentForm.message || 'Thanks for the support!'
    };
    
    setPayments(prev => [newPayment, ...prev]);
    
    setShowThankYou(true);
    setTimeout(() => {
      setShowThankYou(false);
      setPaymentForm({ name: '', message: '', amount: '' });
      setSelectedAmount(null);
    }, 2000);
  };

  if (!creator) {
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
          {session ? (
            <>
              <Link href="/dashboard" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors">
                Dashboard
              </Link>
              <Link href={`/u/${session.user?.username || 'profile'}`} className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors">
                My Profile
              </Link>
            </>
          ) : (
            <Link href="/login" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors">
              Login
            </Link>
          )}
        </div>
      </nav>

      {/* Hero Section with Cover */}
      <div 
        className="relative h-96 bg-gradient-to-r from-orange-500 via-red-500 to-purple-600 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${creator.coverImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-red-500/20 to-purple-600/20"></div>
        
        {/* Floating Particles */}
        <div className="absolute top-10 left-10 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
        <div className="absolute top-20 right-20 w-3 h-3 bg-orange-400 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-20 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-4 h-4 bg-red-400 rounded-full animate-ping"></div>
        
        {/* Animated Rings */}
        <div className="absolute top-1/4 left-1/4 w-20 h-20 border-2 border-yellow-400/30 rounded-full animate-spin"></div>
        <div className="absolute top-1/3 right-1/3 w-16 h-16 border-2 border-orange-400/30 rounded-full animate-pulse"></div>
        
        {/* Animated Elements */}
        <div className="absolute top-20 left-20">
          <div className="text-yellow-400 font-bold text-2xl animate-bounce">CREATING ANIMATED ASSETS</div>
        </div>
        <div className="absolute top-20 right-20">
          <div className="text-yellow-400 font-bold text-2xl animate-bounce">FOR VIRTUAL TABLETOPS</div>
        </div>

        {/* Profile Section */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
          <div className="text-center">
            <div className="relative">
              <img
                src={creator.avatar}
                alt={creator.name}
                className="w-32 h-32 rounded-full border-4 border-white mx-auto hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute -inset-4 rounded-full border-2 border-orange-500 animate-spin"></div>
              <div className="absolute -inset-6 rounded-full border border-yellow-400/50 animate-ping"></div>
            </div>
            <div className="mt-6">
              <h1 className="text-2xl font-bold animate-pulse">@{creator.name}</h1>
              <p className="text-gray-300">{creator.description}</p>
              <p className="text-gray-400 text-sm mt-2">{creator.stats}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto p-6 mt-20">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Supporters */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Top 10 Supporters</h2>
            <div className="bg-slate-800/50 rounded-lg p-6">
              <div className="space-y-4">
                {payments.map((payment, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors group">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-sm font-bold">
                      {payment.name[0]}
                    </div>
                    <div className="flex-1">
                      <div className="text-white">
                        <span className="font-semibold">{payment.name}</span> donated <span className="text-green-400 font-bold">₹{payment.amount}</span>
                        {payment.message && <span className="text-gray-400"> with a message "{payment.message}"</span>}
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveDonation(index)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 hover:bg-red-500/20 rounded-full text-red-400 hover:text-red-300"
                      title="Remove donation"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Payment Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Make a Payment</h2>
            <div className="bg-slate-800/50 rounded-lg p-6">
              <div className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  value={paymentForm.name}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <textarea
                  name="message"
                  placeholder="Enter Message"
                  value={paymentForm.message}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />

                <input
                  type="number"
                  name="amount"
                  placeholder="Enter Amount"
                  value={paymentForm.amount}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <button
                  onClick={handlePayment}
                  className="w-full bg-gray-600 hover:bg-gray-500 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  Pay
                </button>

                <div className="flex gap-3 mt-4">
                  {[10, 20, 30].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => handleAmountSelect(amount)}
                      className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                        selectedAmount === amount
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-600 hover:bg-gray-500 text-white'
                      }`}
                    >
                      Pay ₹{amount}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Thank You Notifications */}
            {showThankYou && (
              <div className="fixed top-4 right-4 space-y-2 z-50">
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 animate-slide-in">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-800 font-medium">Thanks for your donation!</span>
                    <button 
                      onClick={() => setShowThankYou(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 animate-slide-in">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-800 font-medium">Thanks for your donation!</span>
                    <button 
                      onClick={() => setShowThankYou(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => {
            setShowPaymentModal(false);
          }}
          creatorUsername={params.username}
          amount={parseInt(paymentForm.amount) || 0}
          name={paymentForm.name}
          message={paymentForm.message}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </div>
    </div>
  );
}