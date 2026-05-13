import { Link } from 'react-router-dom';
import { MessageSquare, Users, Trophy, BookOpen, ArrowRight, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import SmartCta from '@/components/common/SmartCta';

const THREADS = [
  { title: 'Best resources for learning React in 2025?', category: 'Web Dev', replies: 48, views: 1240, hot: true, author: 'Aisha P.', time: '2h ago' },
  { title: 'How to prepare for a data science interview?', category: 'Data Science', replies: 32, views: 890, hot: true, author: 'Carlos M.', time: '4h ago' },
  { title: 'Struggling with CSS Flexbox - help!', category: 'Web Dev', replies: 25, views: 640, hot: false, author: 'Sam K.', time: '6h ago' },
  { title: 'AWS certification study roadmap 2025', category: 'Cloud', replies: 61, views: 2100, hot: true, author: 'Nathan B.', time: '1d ago' },
  { title: 'Is Figma still the best tool for UX?', category: 'Design', replies: 19, views: 450, hot: false, author: 'Emma R.', time: '1d ago' },
  { title: '30-Day Python Challenge — join us!', category: 'Python', replies: 87, views: 3400, hot: true, author: 'Priya S.', time: '2d ago' },
];

const STUDY_GROUPS = [
  { name: 'React Masterclass Study Group', members: 142, category: 'Web Dev', active: true },
  { name: 'Data Science Weekly', members: 89, category: 'Data Science', active: true },
  { name: 'UI/UX Design Circle', members: 64, category: 'Design', active: false },
  { name: 'Cloud Architects Community', members: 212, category: 'Cloud', active: true },
];

export default function CommunityForum() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-primary-700 to-secondary-600 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-display font-bold text-white mb-3">LearningWheel Community</h1>
          <p className="text-white/80 mb-6">Connect with 2M+ learners, ask questions, share knowledge, and grow together.</p>
          <div className="flex gap-3">
            <input placeholder="Search discussions..." className="flex-1 max-w-md px-4 py-3 rounded-xl bg-white text-lw-text text-sm focus:outline-none focus:ring-2 focus:ring-white/50" />
            <button onClick={() => toast.success('Discussion composer opened in demo mode')} className="px-5 py-3 bg-white text-primary-600 font-bold rounded-xl text-sm hover:bg-white/90 transition-colors">
              Start a Discussion
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-lw-text">Latest Discussions</h2>
              <span className="text-xs text-lw-text-muted">{THREADS.length} threads</span>
            </div>
            <div className="space-y-3">
              {THREADS.map(t => (
                <button key={t.title} onClick={() => toast.info(`Opening discussion: ${t.title}`)} className="card-base p-5 hover:border-primary-200 transition-colors cursor-pointer group text-left w-full">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="badge bg-primary-50 text-primary-600 text-xs">{t.category}</span>
                        {t.hot && <span className="badge bg-red-50 text-red-600 text-xs flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Hot</span>}
                      </div>
                      <p className="font-semibold text-lw-text text-sm group-hover:text-primary-500 transition-colors">{t.title}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-lw-text-muted">
                        <span>by {t.author}</span>
                        <span>{t.time}</span>
                        <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {t.replies} replies</span>
                        <span>{t.views.toLocaleString()} views</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5">
              <h3 className="font-bold text-lw-text text-sm mb-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-primary-500" /> Active Study Groups
              </h3>
              <div className="space-y-3">
                {STUDY_GROUPS.map(g => (
                  <button key={g.name} onClick={() => toast.success(`${g.name} opened`)} className="flex items-center gap-3 p-3 bg-lw-surface rounded-xl hover:bg-primary-50 transition-colors cursor-pointer text-left w-full">
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-lw-text">{g.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="badge bg-primary-50 text-primary-600 text-xs">{g.category}</span>
                        <span className="text-xs text-lw-text-muted">{g.members} members</span>
                      </div>
                    </div>
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${g.active ? 'bg-green-400' : 'bg-lw-border'}`} />
                  </button>
                ))}
              </div>
              <SmartCta loggedOutLabel="Create a Study Group" className="w-full mt-3 py-2.5 bg-primary-50 text-primary-600 rounded-xl text-xs font-semibold hover:bg-primary-100 transition-colors flex items-center justify-center gap-1.5" showArrow={false} />
            </div>

            <div className="card-base p-5">
              <h3 className="font-bold text-lw-text text-sm mb-4 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-accent-500" /> Top Contributors
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Priya Sharma', posts: 284, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=40&h=40&fit=crop&crop=face' },
                  { name: 'Carlos M.', posts: 212, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
                  { name: 'Emma Rodriguez', posts: 189, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face' },
                ].map((u, i) => (
                  <div key={u.name} className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-amber-400 text-white' : i === 1 ? 'bg-slate-300 text-white' : 'bg-amber-200 text-amber-700'}`}>{i + 1}</span>
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-lw-text">{u.name}</p>
                      <p className="text-xs text-lw-text-muted">{u.posts} posts</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
