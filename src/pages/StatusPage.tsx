import { CheckCircle, AlertTriangle, XCircle, Activity, Server, Globe, Database, Zap, Clock } from 'lucide-react';

const SERVICES = [
  { name: 'Web Platform', status: 'operational', uptime: '99.98%', icon: Globe },
  { name: 'API Services', status: 'operational', uptime: '99.95%', icon: Server },
  { name: 'Video Delivery CDN', status: 'operational', uptime: '99.99%', icon: Zap },
  { name: 'Database Cluster', status: 'operational', uptime: '99.97%', icon: Database },
  { name: 'AI Learning Engine', status: 'degraded', uptime: '98.40%', icon: Activity },
  { name: 'Live Classes', status: 'operational', uptime: '99.90%', icon: Activity },
];

const INCIDENTS = [
  { date: 'May 10, 2025', title: 'AI Learning Engine — Elevated latency', status: 'monitoring', desc: 'We are investigating elevated response times in the AI recommendation service. Impact: slower load on learning path generator.' },
  { date: 'May 3, 2025', title: 'Video CDN — Partial outage in EU region', status: 'resolved', desc: 'Video delivery experienced a 42-minute disruption in European data centers. Fully resolved and post-mortem completed.' },
  { date: 'Apr 22, 2025', title: 'Scheduled Maintenance — Database upgrade', status: 'resolved', desc: 'Planned 30-minute maintenance window for database cluster upgrade completed successfully.' },
];

const statusConfig = {
  operational: { label: 'Operational', color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle, dot: 'bg-green-400' },
  degraded: { label: 'Degraded Performance', color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertTriangle, dot: 'bg-amber-400' },
  outage: { label: 'Outage', color: 'text-red-600', bg: 'bg-red-50', icon: XCircle, dot: 'bg-red-400' },
  monitoring: { label: 'Monitoring', color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertTriangle, dot: 'bg-amber-400' },
  resolved: { label: 'Resolved', color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle, dot: 'bg-green-400' },
};

export default function StatusPage() {
  const allOk = SERVICES.every(s => s.status === 'operational');

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className={`py-14 ${allOk ? 'bg-gradient-to-r from-green-600 to-emerald-500' : 'bg-gradient-to-r from-amber-500 to-amber-600'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            {allOk ? <CheckCircle className="w-10 h-10 text-white" /> : <AlertTriangle className="w-10 h-10 text-white" />}
            <h1 className="text-3xl font-display font-bold text-white">
              {allOk ? 'All Systems Operational' : 'Minor Service Disruption'}
            </h1>
          </div>
          <p className="text-white/80">Last updated: May 13, 2025 at 14:22 UTC</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Services */}
        <div className="card-base overflow-hidden">
          <div className="p-5 border-b border-lw-border">
            <h2 className="font-bold text-lw-text">Service Status</h2>
          </div>
          <div className="divide-y divide-lw-border">
            {SERVICES.map(({ name, status, uptime, icon: Icon }) => {
              const cfg = statusConfig[status as keyof typeof statusConfig];
              const StatusIcon = cfg.icon;
              return (
                <div key={name} className="flex items-center gap-4 px-5 py-4">
                  <div className="w-9 h-9 bg-lw-surface rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4.5 h-4.5 text-lw-text-muted" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-lw-text text-sm">{name}</p>
                    <p className="text-xs text-lw-text-muted">{uptime} uptime (30d)</p>
                  </div>
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${cfg.bg}`}>
                    <div className={`w-2 h-2 rounded-full ${cfg.dot} ${status !== 'outage' && status !== 'operational' ? 'animate-pulse' : ''}`} />
                    <span className={`text-xs font-semibold ${cfg.color}`}>{cfg.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Incidents */}
        <div>
          <h2 className="font-bold text-lw-text mb-4">Recent Incidents</h2>
          <div className="space-y-4">
            {INCIDENTS.map(inc => {
              const cfg = statusConfig[inc.status as keyof typeof statusConfig];
              const IncIcon = cfg.icon;
              return (
                <div key={inc.title} className="card-base p-5">
                  <div className="flex items-start gap-3">
                    <IncIcon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${cfg.color}`} />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-lw-text text-sm">{inc.title}</p>
                        <span className={`badge text-xs ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-lw-text-muted mb-2">
                        <Clock className="w-3 h-3" />
                        {inc.date}
                      </div>
                      <p className="text-xs text-lw-text-secondary leading-relaxed">{inc.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
