import React, { useState } from 'react';
import { Github, Linkedin, Twitter, Mail, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  isOpenDirectly?: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#C7E660', '#A3CB20', '#FFFFFF']
      });
      setTimeout(() => {
        setIsSent(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 3500);
    }, 700);
  };

  const socials = [
    {
      name: 'GitHub',
      href: 'https://github.com/priyanshu499',
      icon: <Github size={18} />,
      color: '#FAFAFA'
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/priyanshu-s-055',
      icon: <Linkedin size={18} />,
      color: '#0A66C2'
    },
    {
      name: 'X (Twitter)',
      href: 'https://twitter.com',
      icon: <Twitter size={18} />,
      color: '#1DA1F2'
    },
    {
      name: 'Email',
      href: 'mailto:bcs2024055@iiitm.ac.in',
      icon: <Mail size={18} />,
      color: '#C7E660'
    }
  ];

  return (
    <section id="contact" className="py-16 border-t border-[#1F2C23]/60 bg-[#050907] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header: 05 Let's Connect */}
        <div className="mb-10 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
            <span className="text-xs font-mono font-bold text-[#A3CB20] px-2 py-0.5 rounded border border-[#1F2C23] bg-[#101612]">
              05
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] font-display">
              Let's <span className="text-[#C7E660]">Connect</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#A3A3A3]">
            Follow me for updates, projects and more.
          </p>
        </div>

        {/* 2-Column Layout: Social Badges + Functional Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Glowing Circular Social Icons (as in screenshot) */}
          <div className="lg:col-span-5 bg-[#101612]/80 border border-[#1F2C23] rounded-2xl p-6 sm:p-8 space-y-6">
            <h3 className="text-base font-semibold text-[#FAFAFA] font-display">
              Direct Channels &amp; Socials
            </h3>
            <p className="text-xs text-[#A3A3A3] leading-relaxed">
              Whether you have a groundbreaking AI concept, high-performance web platform, or just want to chat engineering—my inbox is always open.
            </p>

            {/* Circular Social Buttons (matching screenshot) */}
            <div className="flex items-center gap-4 pt-2">
              {socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.name}
                  className="w-12 h-12 rounded-full border border-[#1F2C23] bg-[#050907] flex items-center justify-center text-[#A3A3A3] hover:text-[#C7E660] hover:border-[#A3CB20]/70 hover:shadow-[0_0_20px_rgba(163,203,32,0.3)] transition-all duration-300 transform hover:-translate-y-1"
                >
                  {soc.icon}
                </a>
              ))}
            </div>

            <div className="p-4 rounded-xl border border-[#1F2C23] bg-[#050907]/60 text-xs font-mono space-y-2">
              <div className="text-[#64746B]">LOCATION: India // Remote Worldwide</div>
              <div className="text-[#64746B]">RESPONSE TIME: &lt; 24 Hours</div>
              <div className="text-[#C7E660] font-semibold">STATUS: Available for Q4 2026 Projects</div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-[#101612]/90 border border-[#1F2C23] hover:border-[#A3CB20]/40 rounded-2xl p-6 sm:p-8 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
            <h3 className="text-base font-semibold text-[#FAFAFA] font-display mb-1">
              Send a Message
            </h3>
            <p className="text-xs text-[#A3A3A3] mb-6">
              Drop a note directly to Priyanshu Singh.
            </p>

            {isSent ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 size={36} className="text-[#C7E660] mx-auto animate-bounce" />
                <h4 className="text-lg font-bold text-[#FAFAFA]">Message Received!</h4>
                <p className="text-xs text-[#A3A3A3]">
                  Thanks for reaching out! Priyanshu will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-[#A3A3A3]">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Mercer"
                      className="w-full bg-[#050907] border border-[#1F2C23] rounded-lg px-3.5 py-2.5 text-xs text-[#FAFAFA] focus:border-[#C7E660] focus:ring-1 focus:ring-[#C7E660] outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-[#A3A3A3]">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full bg-[#050907] border border-[#1F2C23] rounded-lg px-3.5 py-2.5 text-xs text-[#FAFAFA] focus:border-[#C7E660] focus:ring-1 focus:ring-[#C7E660] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-[#A3A3A3]">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project Inquiry / Tech Collaboration"
                    className="w-full bg-[#050907] border border-[#1F2C23] rounded-lg px-3.5 py-2.5 text-xs text-[#FAFAFA] focus:border-[#C7E660] focus:ring-1 focus:ring-[#C7E660] outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-[#A3A3A3]">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your product vision, timeline, and goals..."
                    className="w-full bg-[#050907] border border-[#1F2C23] rounded-lg px-3.5 py-2.5 text-xs text-[#FAFAFA] focus:border-[#C7E660] focus:ring-1 focus:ring-[#C7E660] outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#C7E660] hover:bg-[#D5F275] text-[#050907] font-semibold text-xs tracking-wide shadow-[0_0_20px_rgba(199,230,96,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send size={13} />
                  <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
