import { useState } from 'react';
import { Search, BookOpen, MessageSquare, Zap, Users, CreditCard, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HELP_TOPICS = [
  {
    icon: BookOpen, title: 'Getting Started', color: 'bg-primary-50 text-primary-600',
    articles: ['How to create an account', 'Setting up your learning profile', 'Choosing your first course', 'Understanding XP and levels'],
  },
  {
    icon: Zap, title: 'AI Features', color: 'bg-secondary-50 text-secondary-600',
    articles: ['How AI learning paths work', 'Taking a skill assessment', 'Understanding recommendations', 'Customizing your study plan'],
  },
  {
    icon: MessageSquare, title: 'Live Classes', color: 'bg-accent-50 text-accent-600',
    articles: ['Joining a live session', 'Technical requirements', 'Accessing recordings', 'Asking questions in class'],
  },
  {
    icon: Users, title: 'Community', color: 'bg-green-50 text-green-600',
    articles: ['Joining study groups', 'Forum posting guidelines', 'Finding a mentor', 'Community challenges'],
  },
  {
    icon: CreditCard, title: 'Billing & Plans', color: 'bg-purple-50 text-purple-600',
    articles: ['Upgrading your plan', 'Cancellation policy', '30-day refund process', 'Payment methods accepted'],
  },
];

export default function HelpCenter() {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-primary-700 to-primary-500 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-3">Help Center</h1>
          <p className="text-white/80 mb-8">Find answers, guides, and support for everything LearningWheel.</p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lw-text-muted" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search help articles..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-lw-text text-sm focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {HELP_TOPICS.map(topic => {
              const Icon = topic.icon;
              const isOpen = expanded === topic.title;
              return (
                <div key={topic.title} className="card-base overflow-hidden">
                  <button
                    onClick={() => setExpanded(isOpen ? null : topic.title)}
                    className="w-full p-5 text-left flex items-center gap-3 hover:bg-lw-surface transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl ${topic.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-lw-text text-sm">{topic.title}</p>
                      <p className="text-xs text-lw-text-muted">{topic.articles.length} articles</p>
                    </div>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-lw-text-muted" /> : <ChevronDown className="w-4 h-4 text-lw-text-muted" />}
                  </button>
                  {isOpen && (
                    <div className="border-t border-lw-border">
                      {topic.articles.map(art => (
                        <Link
                          key={art}
                          to="/faq"
                          className="flex items-center justify-between px-5 py-3 text-sm text-lw-text-secondary hover:text-primary-500 hover:bg-lw-surface transition-colors border-b border-lw-border last:border-0"
                        >
                          {art}
                          <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center card-base p-8">
            <h2 className="text-xl font-bold text-lw-text mb-2">Still Need Help?</h2>
            <p className="text-lw-text-secondary text-sm mb-5">Our support team is available 7 days a week, typically responding within 2 hours.</p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Contact Support <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
