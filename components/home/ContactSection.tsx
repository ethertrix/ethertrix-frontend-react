'use client';

import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Phone, MessageSquare } from 'lucide-react';
import { submitInquiry } from '@/lib/api';

const projectTypes = [
  'Ethertrix Sports OS Inquiry',
  'Custom Sports Technology Platform',
  'Web & Mobile App Development',
  'SaaS Product Engineering',
  'Tournament / Event Technology',
  'General Consultation / Partnership',
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: projectTypes[0],
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setStatusMessage('Please fill in your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    const submittedSnapshot = { ...formData };
    const res = await submitInquiry({
      name: formData.name,
      email: formData.email,
      company: formData.company,
      phone: formData.phone,
      projectType: formData.projectType,
      message: formData.message,
    });

    if (res.success) {
      const waText = encodeURIComponent(
        `Hi Ethertrix, I just submitted an inquiry:\n` +
        `Name: ${submittedSnapshot.name}\n` +
        `Email: ${submittedSnapshot.email}\n` +
        `Interest: ${submittedSnapshot.projectType}\n` +
        (submittedSnapshot.company ? `Organization: ${submittedSnapshot.company}\n` : '') +
        (submittedSnapshot.phone ? `Phone: ${submittedSnapshot.phone}\n` : '') +
        `Message: ${submittedSnapshot.message}`
      );
      setWhatsappUrl(`https://wa.me/919600718345?text=${waText}`);
      setStatus('success');
      setStatusMessage(res.message || 'Thank you! Your inquiry has been received. Our team will follow up within 24 hours.');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        projectType: projectTypes[0],
        message: '',
      });
    } else {
      setStatus('error');
      setStatusMessage(res.message || 'Failed to submit. Please try again or email info@ethertrix.com directly.');
    }
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 border-t border-white/[0.08] bg-[#070c17]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff6d1a]">
              Initiate a Conversation
            </span>
            <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
              Have a <span className="text-brand-gradient">sports technology challenge?</span>
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Let&apos;s talk about building your next digital solution. Whether you want to adopt the Ethertrix Sports OS platform or engineer a custom digital system, our engineering team is ready to assist.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#09101f] p-4">
                <Mail className="h-5 w-5 text-[#29b6f6] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Direct Email</span>
                  <a href="mailto:info@ethertrix.com" className="text-sm font-semibold text-white hover:text-[#29b6f6] transition-colors">
                    info@ethertrix.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#09101f] p-4">
                <Phone className="h-5 w-5 text-[#ff6d1a] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Direct Line &amp; WhatsApp</span>
                  <div className="flex flex-wrap items-center gap-3 mt-0.5">
                    <a href="tel:+919600718345" className="text-sm font-semibold text-white hover:text-[#ff6d1a] transition-colors">
                      +91 9600718345
                    </a>
                    <a
                      href="https://wa.me/919600718345"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#29b6f6]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#29b6f6] border border-[#29b6f6]/30 hover:bg-[#29b6f6]/25 transition-colors"
                    >
                      <MessageSquare className="h-3 w-3" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#09101f] p-4">
                <MapPin className="h-5 w-5 text-[#29b6f6] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Headquarters</span>
                  <span className="text-sm font-semibold text-white">
                    Chennai, Tamil Nadu, India
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#29b6f6]/25 bg-[#09101f] p-4 text-xs text-slate-400">
              <span className="text-[#29b6f6] font-bold block mb-1">Confidential &amp; Direct</span>
              All project specifications and inquiries are routed directly to <strong className="text-slate-200">info@ethertrix.com</strong> &amp; WhatsApp <strong className="text-slate-200">+91 9600718345</strong>.
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#09101f] p-8 lg:p-10 shadow-2xl">
              <h3 className="font-display text-xl font-bold text-white mb-6">
                Tell Us About Your Project
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    I am interested in:
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#05080f] px-4 py-3 text-sm text-white focus:border-[#29b6f6] focus:outline-none focus:ring-1 focus:ring-[#29b6f6]"
                  >
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#05080f] text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Santhosh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#05080f] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#29b6f6] focus:outline-none focus:ring-1 focus:ring-[#29b6f6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. name@organization.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#05080f] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#29b6f6] focus:outline-none focus:ring-1 focus:ring-[#29b6f6]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Organization / Club
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Tamil Nadu Badminton League"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#05080f] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#29b6f6] focus:outline-none focus:ring-1 focus:ring-[#29b6f6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 9600718345"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#05080f] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#29b6f6] focus:outline-none focus:ring-1 focus:ring-[#29b6f6]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Operational Requirements / Scope *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your event format, court capacity, registration bottlenecks, or custom software requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#05080f] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#29b6f6] focus:outline-none focus:ring-1 focus:ring-[#29b6f6]"
                  />
                </div>

                {status === 'success' && (
                  <div className="space-y-3 rounded-xl border border-[#29b6f6]/35 bg-[#29b6f6]/10 p-4 text-xs text-sky-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#29b6f6]" />
                      <span>{statusMessage}</span>
                    </div>
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff6d1a] px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-[#ff8138] transition-colors"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>Ping us on WhatsApp (+91 9600718345)</span>
                      </a>
                    )}
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#ff6d1a] py-3.5 text-sm font-bold uppercase tracking-wider text-slate-950 shadow-lg shadow-[#ff6d1a]/25 hover:bg-[#ff8138] disabled:opacity-50 transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === 'submitting' ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                  </span>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
