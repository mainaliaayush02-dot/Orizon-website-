'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { INDUSTRY_SECTORS } from '@/data/content';
import { MapPin, Mail, Phone, Clock, ShieldCheck, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    natureOfRequirement: 'Consulting',
    name: '',
    organization: '',
    designation: '',
    email: '',
    phone: '',
    country: 'Nepal',
    industry: '',
    description: '',
    preferredContact: 'Email',
    companyWebsiteBotTrap: '',
  });

  const categories = [
    'Consulting',
    'Project Management',
    'Products & Growth Systems',
    'Partnership & Collaboration',
    'General Inquiry',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessages([]);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        router.push('/thank-you');
      } else {
        setErrorMessages(result.errors || [result.message || 'Submission failed.']);
      }
    } catch {
      setErrorMessages(['Network error. Please try again or email us directly.']);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
              Institutional Inquiries
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              Discuss Your Requirement.
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              Submit your organizational objectives or business challenges for confidential partner review. The right solution before the right provider.
            </p>
          </div>
        </div>
      </section>

      {/* FORM & LOCATION SECTION (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column: Office & Contact Channels (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-8 rounded-sm bg-white border border-slate-200 border-t-4 border-t-gold-700 space-y-6">
                <div>
                  <span className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-ink">
                    Central Headquarters
                  </span>
                  <h2 className="font-sans text-xl font-semibold text-ink mt-1">
                    Kathmandu, Nepal
                  </h2>
                  <div className="flex items-start gap-3 mt-4 text-sm text-ink">
                    <MapPin className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-ink">Orizon Consulting Group</p>
                      <p className="text-muted text-xs mt-0.5">[Street Address, Ward No. 44600]</p>
                      <p className="text-muted text-xs">Kathmandu Valley, Bagmati Province, Nepal</p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200 space-y-4">
                  <div className="flex items-center gap-3 text-sm text-ink">
                    <Mail className="w-5 h-5 text-gold-700 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase font-sans font-semibold text-muted">
                        Inquiry Routing
                      </p>
                      <p className="text-xs font-sans font-medium text-ink">
                        contact@orizonconsultinggroup.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-ink">
                    <Phone className="w-5 h-5 text-gold-700 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase font-sans font-semibold text-muted">
                        Founder &amp; Advisory Office
                      </p>
                      <p className="text-xs text-muted">
                        [Direct telephone available to authorized clients]
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-ink">
                    <Clock className="w-5 h-5 text-gold-700 shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase font-sans font-semibold text-muted">
                        Consultation Hours
                      </p>
                      <p className="text-xs text-muted">Sunday – Friday: 09:00 – 18:00 NPT</p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <span className="text-[11px] uppercase font-sans font-semibold text-muted block mb-1">
                    Transition Context
                  </span>
                  <p className="text-xs text-muted leading-relaxed">
                    Transitioning from VR Business Consulting into full-scale corporate launch (December 2026).
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Multi-Category Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-sm bg-white border border-slate-200 shadow-sm">
                <h2 className="font-sans text-xl font-semibold text-ink mb-1.5">
                  Inquiry Triage Gateway
                </h2>
                <p className="text-xs text-muted mb-6">
                  Fields marked with an asterisk (<span className="text-gold-700 font-bold">*</span>) are required. All inquiries are held in strict commercial confidence.
                </p>

                {errorMessages.length > 0 && (
                  <div className="mb-6 p-4 rounded-sm bg-red-50 border border-red-200 text-red-900 text-xs space-y-1">
                    <div className="flex items-center gap-2 font-semibold">
                      <AlertCircle className="w-4 h-4 text-red-700" />
                      Please correct the following:
                    </div>
                    {errorMessages.map((msg, i) => (
                      <p key={i} className="pl-6">• {msg}</p>
                    ))}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot Bot Trap */}
                  <input
                    type="text"
                    name="companyWebsiteBotTrap"
                    value={formData.companyWebsiteBotTrap}
                    onChange={(e) => setFormData({ ...formData, companyWebsiteBotTrap: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* 1. Nature of Requirement */}
                  <div>
                    <label className="block text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink mb-2.5">
                      Nature of Requirement <span className="text-gold-700">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setFormData({ ...formData, natureOfRequirement: cat })}
                          className={`px-3 py-2 rounded-sm text-xs font-sans transition-colors border ${
                            formData.natureOfRequirement === cat
                              ? 'bg-navy-950 text-gold-500 font-semibold border-navy-950'
                              : 'bg-pearl text-ink border-slate-200 hover:border-gold-700'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Info (Grid 2 cols) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-ink mb-1">
                        Full Name <span className="text-gold-700">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-sm bg-pearl border border-slate-300 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-gold-700 transition-colors"
                        placeholder="e.g. Ramesh Shrestha"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ink mb-1">
                        Organization / Firm <span className="text-gold-700">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-sm bg-pearl border border-slate-300 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-gold-700 transition-colors"
                        placeholder="Company Name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-ink mb-1">
                        Executive Designation <span className="text-gold-700">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.designation}
                        onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-sm bg-pearl border border-slate-300 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-gold-700 transition-colors"
                        placeholder="e.g. Managing Director / CEO"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ink mb-1">
                        Business Email <span className="text-gold-700">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-sm bg-pearl border border-slate-300 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-gold-700 transition-colors"
                        placeholder="name@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-ink mb-1">
                        Contact Phone <span className="text-gold-700">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-sm bg-pearl border border-slate-300 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-gold-700 transition-colors"
                        placeholder="+977 98XXXXXXXX"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ink mb-1">
                        Country <span className="text-gold-700">*</span>
                      </label>
                      <select
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-sm bg-pearl border border-slate-300 text-sm text-ink focus:outline-none focus:border-gold-700 transition-colors"
                      >
                        <option value="Nepal">Nepal</option>
                        <option value="India">India</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Singapore">Singapore</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ink mb-1">
                        Industry Sector <span className="text-gold-700">*</span>
                      </label>
                      <select
                        required
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-sm bg-pearl border border-slate-300 text-sm text-ink focus:outline-none focus:border-gold-700 transition-colors"
                      >
                        <option value="">Select Sector</option>
                        {INDUSTRY_SECTORS.map((s) => (
                          <option key={s.slug} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Description of Challenge */}
                  <div>
                    <label className="block text-xs font-medium text-ink mb-1">
                      Description of Business Challenge / Objective <span className="text-gold-700">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full p-3.5 rounded-sm bg-pearl border border-slate-300 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-gold-700 transition-colors resize-none"
                      placeholder="Please briefly explain what needs to be solved, the current operational bottleneck, or the desired future state..."
                    />
                  </div>

                  {/* Preferred Contact Method */}
                  <div className="flex flex-wrap items-center gap-6 text-xs text-ink">
                    <span className="font-semibold text-muted">Preferred Response Channel:</span>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="Email"
                        checked={formData.preferredContact === 'Email'}
                        onChange={() => setFormData({ ...formData, preferredContact: 'Email' })}
                        className="accent-navy-950"
                      />
                      <span>Email</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="Phone"
                        checked={formData.preferredContact === 'Phone'}
                        onChange={() => setFormData({ ...formData, preferredContact: 'Phone' })}
                        className="accent-navy-950"
                      />
                      <span>Direct Telephone</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center h-12 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 transition-colors rounded-sm disabled:opacity-50"
                    >
                      {isSubmitting ? 'Routing Requirement...' : 'Submit Requirement for Confidential Partner Review'}
                    </button>
                    <p className="text-xs text-muted text-center mt-3 flex items-center justify-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-gold-700 shrink-0" />
                      Encrypted transmission. Your information is protected by strict corporate non-disclosure protocols.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
