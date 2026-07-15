import React, { useState } from 'react';
import { Mail, Phone, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('nancyparmar1006@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formData)
        });
        if (response.ok) {
          setSuccess(true);
          setFormData({ name: '', email: '', message: '' });
        } else {
          alert('Failed to dispatch message. Please use direct email copying instead.');
        }
      } catch (err) {
        alert('An error occurred. Please use direct email copying instead.');
      } finally {
        setSending(false);
        setTimeout(() => setSuccess(false), 5000);
      }
    } else {
      // Simulate API submission (Default fallback for preview)
      setTimeout(() => {
        setSending(false);
        setSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSuccess(false), 5000);
      }, 1200);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-primary/20 border-t border-border no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 text-accent font-mono text-sm mb-2">
            <Mail className="w-4 h-4" />
            <span>07 / CONTACT_GATEWAY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Initiate Contact
          </h2>
          <div className="w-12 h-1 bg-accent mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Details Card */}
          <div className="space-y-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-display font-bold text-text mb-4">Let's build together</h3>
              <p className="text-sm text-text-secondary leading-relaxed font-sans mb-6">
                Whether you have an open software role, a project idea, or simply want to chat about Java Spring Boot architecture, REST design, or competitive programming, feel free to reach out. I am open to discussing internship opportunities and SDE roles.
              </p>

              <div className="space-y-4">
                {/* Email item */}
                <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-primary-card/50">
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2 rounded-lg bg-accent/15 text-accent">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-text-muted uppercase">Send Email</span>
                      <span className="text-xs sm:text-sm font-semibold text-text font-mono">nancyparmar1006@gmail.com</span>
                    </div>
                  </div>
                  <button 
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg border border-border text-text-secondary hover:text-accent hover:border-accent transition-all"
                    title="Copy Email to Clipboard"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone item */}
                <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-primary-card/50">
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2 rounded-lg bg-accent/15 text-accent">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-text-muted uppercase">Direct Line</span>
                      <span className="text-xs sm:text-sm font-semibold text-text font-mono">+91 83073 89802</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Availability details */}
            <div className="p-4 rounded-xl bg-accent/5 border border-accent/15 text-xs text-text-secondary leading-relaxed font-sans space-y-1.5 mt-6">
              <div className="font-bold text-text">Timezone details</div>
              <div>Available for calls between 9:00 AM and 7:00 PM IST (GMT+5:30). Typical response latency is under 12 hours.</div>
            </div>
          </div>

          {/* Contact Form panel */}
          <div className="glass-panel p-8 rounded-2xl">
            <h3 className="text-lg font-display font-bold text-text mb-6">Leave a Message</h3>
            
            <form onSubmit={handleFormSubmit} className="space-y-4 font-sans text-xs">
              <div className="space-y-1.5">
                <label className="block font-mono text-text-muted uppercase tracking-wider font-semibold">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full p-3 rounded-lg border border-border bg-primary text-text outline-none focus:border-accent transition-all text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-text-muted uppercase tracking-wider font-semibold">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="johndoe@domain.com"
                  className="w-full p-3 rounded-lg border border-border bg-primary text-text outline-none focus:border-accent transition-all text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-text-muted uppercase tracking-wider font-semibold">Message Detail</label>
                <textarea
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message details..."
                  className="w-full p-3 rounded-lg border border-border bg-primary text-text outline-none focus:border-accent transition-all text-xs resize-none"
                />
              </div>

              {success && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold leading-relaxed animate-pulse">
                  Thank you! Your message has been sent successfully. Nancy will respond shortly.
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-accent text-white font-sans font-bold shadow-glow hover:opacity-90 transition-all disabled:opacity-50"
              >
                <span>{sending ? 'Dispatching Message...' : 'Send Message'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
