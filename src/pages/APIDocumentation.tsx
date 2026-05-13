import { Code, Zap, BookOpen, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SmartCta from '@/components/common/SmartCta';

const ENDPOINTS = [
  { method: 'GET', path: '/api/v1/courses', desc: 'List all available courses with pagination and filters' },
  { method: 'GET', path: '/api/v1/courses/:id', desc: 'Get detailed information about a specific course' },
  { method: 'POST', path: '/api/v1/enrollments', desc: 'Enroll the authenticated user in a course' },
  { method: 'GET', path: '/api/v1/progress', desc: 'Get learning progress for all enrolled courses' },
  { method: 'GET', path: '/api/v1/certificates', desc: 'List earned certificates with verification data' },
  { method: 'GET', path: '/api/v1/analytics', desc: 'Access learning analytics and time-spent data' },
];

const methodColors: Record<string, string> = {
  GET: 'bg-green-100 text-green-700',
  POST: 'bg-blue-100 text-blue-700',
  PUT: 'bg-amber-100 text-amber-700',
  DELETE: 'bg-red-100 text-red-700',
};

export default function APIDocumentation() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <Code className="w-8 h-8 text-secondary-400" />
            <h1 className="text-4xl font-display font-bold text-white">API Documentation</h1>
          </div>
          <p className="text-white/70 mb-4">Build on top of LearningWheel. Access courses, progress, certificates, and analytics via REST API.</p>
          <div className="flex items-center gap-3">
            <span className="badge bg-secondary-500 text-white text-xs">v1.0 — Stable</span>
            <span className="text-white/50 text-xs">Base URL: https://api.learningwheel.io/v1</span>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Authentication */}
            <div className="card-base p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-primary-500" />
                <h2 className="font-bold text-lw-text">Authentication</h2>
              </div>
              <p className="text-sm text-lw-text-secondary mb-4">All API requests must include your API key in the Authorization header.</p>
              <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300">
                <p className="text-slate-400">// Authorization header</p>
                <p className="mt-1">Authorization: Bearer <span className="text-secondary-400">YOUR_API_KEY</span></p>
              </div>
            </div>

            {/* Endpoints */}
            <div className="card-base overflow-hidden">
              <div className="p-5 border-b border-lw-border">
                <h2 className="font-bold text-lw-text">Endpoints</h2>
              </div>
              <div className="divide-y divide-lw-border">
                {ENDPOINTS.map(ep => (
                  <div key={ep.path} className="flex items-center gap-3 px-5 py-4 hover:bg-lw-surface transition-colors">
                    <span className={`badge text-xs font-bold w-12 text-center flex-shrink-0 justify-center ${methodColors[ep.method] ?? 'bg-slate-100 text-slate-700'}`}>{ep.method}</span>
                    <code className="text-xs text-primary-600 font-mono flex-1">{ep.path}</code>
                    <p className="text-xs text-lw-text-secondary hidden md:block">{ep.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Example */}
            <div className="card-base p-6">
              <h2 className="font-bold text-lw-text mb-4">Example Request</h2>
              <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300 overflow-x-auto">
                <p className="text-slate-400"># Get all courses</p>
                <p className="mt-1">curl -X GET https://api.learningwheel.io/v1/courses \</p>
                <p className="ml-4">-H <span className="text-amber-400">"Authorization: Bearer YOUR_API_KEY"</span> \</p>
                <p className="ml-4">-H <span className="text-amber-400">"Content-Type: application/json"</span></p>
                <p className="mt-4 text-slate-400">// Response</p>
                <p className="text-green-400">{'{'}</p>
                <p className="ml-4">"data": [{'{'} "id": "1", "title": "Web Dev Bootcamp", ... {'}'}],</p>
                <p className="ml-4">"total": 12840,</p>
                <p className="ml-4">"page": 1,</p>
                <p className="ml-4">"per_page": 20</p>
                <p className="text-green-400">{'}'}</p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="card-base p-5">
              <h3 className="font-bold text-lw-text text-sm mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary-500" /> Quick Start
              </h3>
              <ol className="space-y-3 text-sm text-lw-text-secondary">
                {['Create a LearningWheel developer account', 'Generate your API key in settings', 'Make your first authenticated request', 'Explore the full endpoint reference'].map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-600 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="card-base p-5">
              <h3 className="font-bold text-lw-text text-sm mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-secondary-500" /> SDKs Available
              </h3>
              <div className="space-y-2">
                {['JavaScript / TypeScript', 'Python', 'Ruby', 'PHP'].map(sdk => (
                  <div key={sdk} className="flex items-center justify-between text-sm text-lw-text-secondary">
                    <span>{sdk}</span>
                    <span className="badge bg-green-100 text-green-700 text-xs">Available</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-base p-5 bg-primary-50 border-primary-200">
              <p className="text-sm font-bold text-primary-700 mb-2">Need an API key?</p>
              <p className="text-xs text-primary-600 mb-3">Sign up to get your free developer API key with 1,000 requests/day.</p>
              <SmartCta loggedOutLabel="Get API Key" className="w-full py-2.5 bg-primary-500 text-white rounded-xl text-xs font-semibold hover:bg-primary-600 transition-colors flex items-center justify-center gap-1.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
