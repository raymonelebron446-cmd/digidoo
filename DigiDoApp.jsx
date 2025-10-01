import React, { useState } from 'react';
import { Phone } from 'lucide-react';

export default function DigiDoApp() {
  const [screen, setScreen] = useState('pending');
  const [loanAmount, setLoanAmount] = useState(24500);
  const [paymentDays, setPaymentDays] = useState(14);

  const minAmount = 1000;
  const maxAmount = 24500;

  const calculateRepayment = () => {
    const interestRate = 0.28; // 28% interest for 14 days
    return Math.round(loanAmount * (1 + interestRate));
  };

  const calculateScheduledPayment = () => {
    return Math.round(calculateRepayment() / 4);
  };

  const getDueDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + paymentDays);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getExpiryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // Pending Screen
  if (screen === 'pending') {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 to-purple-600 text-white px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">Loan</div>
          <Phone className="w-6 h-6" />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          {/* Clock Icon */}
          <div className="relative mb-8">
            <div className="w-48 h-48 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 border-4 border-gray-300 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 w-1 h-10 bg-gray-600 origin-bottom -translate-x-1/2 -translate-y-full rotate-45"></div>
                  <div className="absolute top-1/2 left-1/2 w-1 h-6 bg-gray-600 origin-bottom -translate-x-1/2 -translate-y-full"></div>
                  <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-gray-600 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                </div>
              </div>
            </div>
            {/* Confetti particles */}
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 bg-yellow-300 rounded-sm"
                style={{
                  top: `${50 + 40 * Math.cos((i * 30 * Math.PI) / 180)}%`,
                  left: `${50 + 40 * Math.sin((i * 30 * Math.PI) / 180)}%`,
                  transform: 'translate(-50%, -50%)',
                  opacity: i % 2 === 0 ? 0.6 : 0.3,
                }}
              ></div>
            ))}
          </div>

          <p className="text-gray-600 text-center text-lg leading-relaxed">
            The loan application has not been completed.<br />
            You can continue with the loan process.
          </p>
        </div>

        {/* Continue Button */}
        <div className="px-6 pb-8">
          <button
            onClick={() => setScreen('approved')}
            className="w-full bg-orange-500 text-white text-xl font-semibold py-4 rounded-xl shadow-lg hover:bg-orange-600 transition-colors"
          >
            CONTINUE
          </button>
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-around border-t border-gray-200 py-3 bg-white">
          <div className="flex flex-col items-center text-purple-700">
            <div className="w-10 h-10 bg-purple-700 rounded-lg flex items-center justify-center mb-1">
              <div className="w-6 h-4 bg-white rounded"></div>
            </div>
            <span className="text-xs font-medium">Loan</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <div className="w-10 h-10 flex items-center justify-center mb-1">
              <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center">
                <div className="w-1 h-3 bg-gray-300"></div>
              </div>
            </div>
            <span className="text-xs">Closed loan</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <div className="w-10 h-10 flex items-center justify-center mb-1">
              <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
              </div>
            </div>
            <span className="text-xs">Personal data</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <div className="w-10 h-10 flex items-center justify-center mb-1">
              <div className="space-y-1">
                <div className="w-6 h-0.5 bg-gray-300"></div>
                <div className="w-6 h-0.5 bg-gray-300"></div>
                <div className="w-6 h-0.5 bg-gray-300"></div>
              </div>
            </div>
            <span className="text-xs">Settings</span>
          </div>
        </div>
      </div>
    );
  }

  // Approved Screen
  if (screen === 'approved') {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 to-purple-600 text-white px-6 py-4 flex items-center justify-between">
          <button onClick={() => setScreen('pending')} className="text-2xl">×</button>
          <div className="text-2xl font-bold">Approved</div>
          <Phone className="w-6 h-6" />
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Increase Limit Banner */}
          <div className="bg-gradient-to-r from-orange-300 to-purple-600 rounded-xl p-4 mb-4 flex items-center justify-between">
            <span className="text-white font-semibold">Click here to increase<br />your limit</span>
            <div className="text-4xl">💵</div>
          </div>

          {/* Approval Card */}
          <div className="bg-purple-50 rounded-xl p-6 mb-4">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center mr-2">
                <span className="text-white text-xl">✓</span>
              </div>
              <h2 className="text-2xl font-bold">LOAN APPROVED!</h2>
            </div>
            <p className="text-center text-gray-600 mb-6">This offer will expire on {getExpiryDate()}</p>

            <div className="text-center mb-6">
              <div className="text-4xl font-bold mb-1">₱ {loanAmount.toLocaleString()} for {paymentDays} days</div>
              <div className="text-gray-500">Loan amount</div>
            </div>

            {/* Slider */}
            <input
              type="range"
              min={minAmount}
              max={maxAmount}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full mb-2"
              style={{
                background: `linear-gradient(to right, #7c3aed 0%, #7c3aed ${((loanAmount - minAmount) / (maxAmount - minAmount)) * 100}%, #d1d5db ${((loanAmount - minAmount) / (maxAmount - minAmount)) * 100}%, #d1d5db 100%)`
              }}
            />
            <div className="flex justify-between text-sm text-gray-600 mb-6">
              <span>min ₱ {minAmount.toLocaleString()}</span>
              <span>max ₱ {maxAmount.toLocaleString()}</span>
            </div>

            {/* Payment Frequency */}
            <div className="mb-6">
              <div className="text-gray-500 mb-3">Payment frequency (days):</div>
              <div className="flex gap-2">
                {[7, 14, 21, 30].map((days) => (
                  <button
                    key={days}
                    onClick={() => setPaymentDays(days)}
                    className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                      paymentDays === days
                        ? 'bg-teal-500 text-white'
                        : 'bg-white border border-gray-300 text-gray-600'
                    }`}
                  >
                    {days} days
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">You take:</span>
                <span className="text-xl font-bold">₱ {loanAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <span className="text-gray-600">Full repayment:</span>
                  <span className="ml-1 text-purple-600">ⓘ</span>
                </div>
                <span className="text-xl font-bold">₱ {calculateRepayment().toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Due date:</span>
                <span className="text-xl font-bold">{getDueDate()}</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              Pay the full repayment amount on or before due date to close the loan, or pay the scheduled
            </p>
          </div>

          {/* Get Money Button */}
          <button
            onClick={() => setScreen('review')}
            className="w-full bg-orange-500 text-white text-xl font-semibold py-4 rounded-xl shadow-lg hover:bg-orange-600 transition-colors"
          >
            GET MONEY
          </button>

          <div className="text-center mt-4">
            <span className="text-gray-600">Scheduled payment:</span>
            <span className="text-xl font-bold ml-2">₱ {calculateScheduledPayment().toLocaleString()}</span>
          </div>
        </div>
      </div>
    );
  }

  // Review Screen
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 to-purple-600 text-white px-6 py-4 flex items-center justify-between">
        <button onClick={() => setScreen('approved')} className="text-2xl">×</button>
        <Phone className="w-6 h-6" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-bold text-gray-700 mb-12">We are checking your data</h1>

        {/* Illustration */}
        <div className="relative mb-12">
          <div className="w-64 h-64 bg-orange-50 rounded-full flex items-center justify-center">
            <div className="relative">
              <div className="w-40 h-48 bg-white rounded-lg shadow-md p-4">
                <div className="space-y-2">
                  <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-2 bg-gray-200 rounded w-full"></div>
                  <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 bg-orange-200 rounded w-1/2"></div>
                    <div className="h-8 bg-yellow-300 rounded"></div>
                    <div className="h-3 bg-teal-300 rounded w-3/4"></div>
                  </div>
                </div>
              </div>
              <div className="absolute -right-12 top-8 w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center">
                <div className="text-white text-5xl">🔍</div>
              </div>
            </div>
          </div>
          {/* Decorative dots */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: ['#60a5fa', '#f87171', '#fbbf24', '#34d399'][i % 4],
                top: `${20 + 60 * Math.random()}%`,
                left: `${10 + 80 * Math.random()}%`,
              }}
            ></div>
          ))}
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg w-full max-w-md">
          <p className="text-gray-700 text-center">Please wait, your application is under review</p>
        </div>
      </div>
    </div>
  );
}