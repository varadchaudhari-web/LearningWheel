import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Clock, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', type: 'general' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">Get In Touch</h1>
          <p className="text-white/80 text-lg">We'd love to hear from you. Our team typically responds within 2 hours.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="space-y-5">
            {[
              { icon: Mail, title: 'Email Us', lines: ['hello@learningwheel.io', 'support@learningwheel.io'], color: 'bg-primary-50 text-primary-600' },
              { icon: Phone, title: 'Call Us', lines: ['+1 (888) 440-2024', 'Mon–Fri, 9am–6pm PT'], color: 'bg-secondary-50 text-secondary-600' },
              { icon: MapPin, title: 'Visit Us', lines: ['100 Market St, Suite 400', 'San Francisco, CA 94105'], color: 'bg-accent-50 text-accent-600' },
              { icon: Clock, title: 'Response Time', lines: ['Live Chat: < 2 minutes', 'Email: < 2 hours'], color: 'bg-green-50 text-green-600' },
            ].map(({ icon: Icon, title, lines, color }) => (
              <div key={title} className="card-base p-5 flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-lw-text text-sm mb-1">{title}</p>
                  {lines.map(l => <p key={l} className="text-sm text-lw-text-secondary">{l}</p>)}
                </div>
              </div>
            ))}

            <div className="card-base p-5">
              <p className="font-semibold text-lw-text text-sm mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-primary-500" />
                Live Chat
              </p>
              <button className="w-full py-2.5 bg-primary-500 text-white rounded-xl text-sm font-semibold hover:bg-primary-600 transition-colors">
                Start Live Chat
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="card-base p-12 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-lw-text mb-2">Message Sent!</h3>
                <p className="text-lw-text-secondary mb-4">Thank you for reaching out. We'll get back to you within 2 hours.</p>
                <button onClick={() => setSubmitted(false)} className="btn-primary text-sm py-2.5 px-6">Send Another Message</button>
              </div>
            ) : (
              <div className="card-base p-8">
                <h2 className="text-xl font-bold text-lw-text mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-lw-text mb-1.5">Full Name *</label>
                      <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Alex Morgan" className="input-base" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-lw-text mb-1.5">Email Address *</label>
                      <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="alex@example.com" className="input-base" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-lw-text mb-1.5">Inquiry Type</label>
                    <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="input-base">
                      <option value="general">General Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="billing">Billing & Payments</option>
                      <option value="instructor">Become an Instructor</option>
                      <option value="institution">Institution Partnership</option>
                      <option value="press">Press & Media</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-lw-text mb-1.5">Subject *</label>
                    <input required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="How can we help?" className="input-base" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-lw-text mb-1.5">Message *</label>
                    <textarea required rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Describe your question or issue in detail..." className="input-base resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full">Send Message</button>
                  <p className="text-xs text-center text-lw-text-muted">By submitting, you agree to our Privacy Policy and Terms of Service.</p>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
