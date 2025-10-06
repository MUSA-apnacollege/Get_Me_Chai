'use client';

import { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  creatorUsername: string;
  amount: number;
  name: string;
  message: string;
  onPaymentSuccess?: () => void;
}

export default function PaymentModal({ 
  isOpen, 
  onClose, 
  creatorUsername, 
  amount, 
  name, 
  message,
  onPaymentSuccess
}: PaymentModalProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentId, setPaymentId] = useState('');

  useEffect(() => {
    if (isOpen && amount > 0) {
      generateQRCode();
    }
  }, [isOpen, amount]);

  const generateQRCode = async () => {
    try {
      // For demo purposes, use a placeholder QR code
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 200;
      canvas.height = 200;
      
      if (ctx) {
        // Create a simple QR-like pattern
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, 200, 200);
        ctx.fillStyle = '#ffffff';
        
        // Create a simple pattern
        for (let i = 0; i < 10; i++) {
          for (let j = 0; j < 10; j++) {
            if ((i + j) % 2 === 0) {
              ctx.fillRect(i * 20, j * 20, 20, 20);
            }
          }
        }
        
        // Add center square
        ctx.fillStyle = '#000000';
        ctx.fillRect(80, 80, 40, 40);
        
        setQrCodeUrl(canvas.toDataURL());
      }
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  const handlePayment = async () => {
    try {
      // Simulate payment processing
      const mockPaymentId = `pay_${Date.now()}`;
      setPaymentId(mockPaymentId);
      
      // Save payment to database
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          message,
          amount,
          toUsername: creatorUsername,
          razorpayOrderId: `order_${Date.now()}`,
          razorpayPaymentId: mockPaymentId,
        }),
      });

      if (response.ok) {
        setShowSuccess(true);
        
        // Show success for 3 seconds then close
        setTimeout(() => {
          setShowSuccess(false);
          if (onPaymentSuccess) {
            onPaymentSuccess();
          }
          onClose();
        }, 3000);
      }
    } catch (error) {
      console.error('Payment error:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="h-6 w-6" />
        </button>

        {!showSuccess ? (
          <>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">₹</span>
              </div>
              <h2 className="text-xl font-bold text-gray-800">Get Me A Chai</h2>
            </div>

            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Pay With UPI QR</h3>
              
              {qrCodeUrl && (
                <div className="bg-gray-100 p-4 rounded-lg mb-4">
                  <img src={qrCodeUrl} alt="UPI QR Code" className="mx-auto w-48 h-48" />
                  <p className="text-sm text-gray-600 mt-2">
                    Scan the QR using any UPI app on your phone
                  </p>
                </div>
              )}

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">UPI / QR</span>
                  <div className="flex space-x-2">
                    <div className="w-6 h-4 bg-orange-500 rounded"></div>
                    <div className="w-6 h-4 bg-purple-500 rounded"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Card</span>
                  <div className="flex space-x-2">
                    <div className="w-6 h-4 bg-red-500 rounded"></div>
                    <div className="w-6 h-4 bg-blue-500 rounded"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Netbanking</span>
                  <div className="flex space-x-2">
                    <div className="w-6 h-4 bg-blue-600 rounded"></div>
                    <div className="w-6 h-4 bg-red-600 rounded"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Wallet</span>
                  <div className="flex space-x-2">
                    <div className="w-6 h-4 bg-blue-400 rounded"></div>
                    <div className="w-6 h-4 bg-green-500 rounded"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Pay Later</span>
                  <div className="flex space-x-2">
                    <div className="w-6 h-4 bg-teal-500 rounded"></div>
                    <div className="w-6 h-4 bg-pink-500 rounded"></div>
                  </div>
                </div>
              </div>

              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-gray-800">₹ {amount}</div>
                <div className="text-sm text-gray-600">New Donor</div>
              </div>

              <button
                onClick={handlePayment}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Pay Now
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-green-600 mb-2">Payment successful</h3>
            <div className="text-3xl font-bold text-green-600 mb-4">₹ {amount}</div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Get Me A Chai</h4>
              <p className="text-sm text-gray-600">Mar 19, 2024 | 10:33 PM</p>
              <p className="text-sm text-gray-600 mt-2">UPI | {paymentId}</p>
              <p className="text-xs text-gray-500 mt-1">© You donated ₹{amount} to @{creatorUsername}</p>
              <p className="text-xs text-blue-500 mt-2 cursor-pointer">Something is a problem...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}