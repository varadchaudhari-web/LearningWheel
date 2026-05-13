import { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { FAQS } from '@/constants/mockData';
import { Link } from 'react-router-dom';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('1');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(FAQS.map(f => f.category)))];
  const filtered = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-white/80 mb-8">Find quick answers to the most common questions about LearningWheel.</p>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lw-text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-lw-text placeholder:text-lw-text-muted focus:outline-none focus:ring-2 focus:ring-white/50 text-sm shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap mb-8 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary-500 text-white shadow-primary'
                    : 'bg-white text-lw-text-secondary border border-lw-border hover:border-primary-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lw-text-secondary">No results found. <button onClick={() => setSearch('')} className="text-primary-500 font-semibold">Clear search</button></p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((faq) => (
                <div key={faq.id} className="card-base overflow-hidden">
                  <button
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full flex items-start justify-between gap-4 p-5 text-left hover:bg-lw-surface transition-colors"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <span className="badge bg-primary-50 text-primary-600 text-xs mt-0.5 flex-shrink-0">{faq.category}</span>
                      <span className="text-sm font-semibold text-lw-text">{faq.question}</span>
                    </div>
                    {openId === faq.id
                      ? <ChevronUp className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      : <ChevronDown className="w-5 h-5 text-lw-text-muted flex-shrink-0" />
                    }
                  </button>
                  {openId === faq.id && (
                    <div className="px-5 pb-5 pt-0 border-t border-lw-border">
                      <p className="text-sm text-lw-text-secondary leading-relaxed mt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Still need help */}
          <div className="mt-12 card-base p-8 text-center bg-gradient-to-br from-primary-50 to-secondary-50 border-primary-100">
            <h3 className="text-xl font-bold text-lw-text mb-2">Still have questions?</h3>
            <p className="text-sm text-lw-text-secondary mb-5">Our support team is available 24/7 to help you.</p>
            <Link to="/contact" className="btn-primary inline-flex text-sm">
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
