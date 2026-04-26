'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';

interface FormData {
  email: string;
  units: string;
  bottleneck: string;
}

const HomePage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    units: '',
    bottleneck: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.email.trim()) {
      toast.error('Please enter your work email');
      return;
    }
    if (!formData.units.trim()) {
      toast.error('Please enter the number of units under management');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('Form submitted! Check your email for preview access.');
      setFormData({ email: '', units: '', bottleneck: '' });
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent">
                The luxury-grade OS for property portfolios.
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed max-w-md">
                Experience AI-native property management that transforms how you oversee your entire portfolio. Intelligent automation meets human insight.
              </p>
            </div>

            {/* Pill Tags */}
            <div className="flex flex-wrap gap-3">
              {['Maintenance brain', 'Tenant portal', 'Portfolio health'].map(
                (tag) => (
                  <div
                    key={tag}
                    className="px-4 py-2 rounded-full border border-slate-600 bg-slate-800/50 text-sm text-slate-200 backdrop-blur-sm hover:border-slate-400 transition-colors"
                  >
                    {tag}
                  </div>
                )
              )}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:from-blue-500 hover:to-blue-400 transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/50">
                Join waitlist
              </button>
              <button className="px-8 py-3 rounded-lg border border-slate-500 text-white font-semibold hover:bg-slate-700/50 hover:border-slate-400 transition-all transform hover:scale-105 backdrop-blur-sm">
                Maintenance demo
              </button>
            </div>
          </div>

          {/* Right Side - Card */}
          <div className="relative">
            {/* Glow effect behind card */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl"></div>

            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8 shadow-2xl">
              {/* Card Header */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Live maintenance snapshot
                </h2>
                <p className="text-sm text-slate-400">
                  Real-time property health metrics
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-slate-700/50">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-red-400">12</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">
                    Emergencies
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-orange-400">28</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">
                    Urgent
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-blue-400">156</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">
                    Routine
                  </div>
                </div>
              </div>

              {/* AI Summary */}
              <div className="mb-8 p-4 rounded-lg bg-slate-700/30 border border-slate-600/50">
                <p className="text-sm text-slate-300 leading-relaxed">
                  <span className="font-semibold text-blue-400">AI Summary:</span>{' '}
                  3 critical HVAC failures detected across Portfolio B. Recommend
                  immediate technician dispatch. Preventive maintenance on 24 units
                  due within 7 days.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Work email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2 rounded-lg bg-slate-700/50 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Units under management
                  </label>
                  <input
                    type="number"
                    name="units"
                    value={formData.units}
                    onChange={handleInputChange}
                    placeholder="e.g., 250"
                    className="w-full px-4 py-2 rounded-lg bg-slate-700/50 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Biggest bottleneck
                  </label>
                  <textarea
                    name="bottleneck"
                    value={formData.bottleneck}
                    onChange={handleInputChange}
                    placeholder="What's your biggest challenge in property management?"
                    rows={3}
                    className="w-full px-4 py-2 rounded-lg bg-slate-700/50 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:from-blue-500 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 mt-4"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit & get preview'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;