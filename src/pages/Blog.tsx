import { Clock, ArrowRight, Tag, CheckCircle } from 'lucide-react';
import { BLOG_POSTS } from '@/constants/mockData';
import { useState } from 'react';
import DemoModal from '@/components/ui/demo-modal';
import type { BlogPost } from '@/types';
import { toast } from 'sonner';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [email, setEmail] = useState('');
  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map(p => p.category)))];
  const filtered = activeCategory === 'All' ? BLOG_POSTS : BLOG_POSTS.filter(p => p.category === activeCategory);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-sm font-semibold text-secondary-300 uppercase tracking-wider">Insights & Resources</span>
          <h1 className="text-4xl font-display font-bold text-white mt-2 mb-2">LearningWheel Blog</h1>
          <p className="text-white/80">Expert insights on EdTech, learning science, career development, and more.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Categories */}
          <div className="flex items-center gap-2 flex-wrap mb-10">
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

          {/* Featured Post */}
          {featured && (
            <button type="button" onClick={() => setSelectedPost(featured)} className="card-base overflow-hidden mb-10 group cursor-pointer text-left w-full">
              <div className="grid lg:grid-cols-2">
                <div className="relative overflow-hidden aspect-video lg:aspect-auto lg:min-h-80">
                  <img
                    src={featured.thumbnail}
                    alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 badge bg-primary-500 text-white">{featured.category}</span>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="badge bg-accent-100 text-accent-600 text-xs mb-3 w-fit">Featured Article</span>
                  <h2 className="text-2xl font-display font-bold text-lw-text mb-3 group-hover:text-primary-500 transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-lw-text-secondary text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 mb-5">
                    <img src={featured.authorAvatar} alt={featured.author} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-lw-text">{featured.author}</p>
                      <div className="flex items-center gap-2 text-xs text-lw-text-muted">
                        <Clock className="w-3 h-3" />
                        <span>{featured.readTime}</span>
                        <span>·</span>
                        <span>{featured.publishedAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featured.tags.map(tag => (
                      <span key={tag} className="flex items-center gap-1 text-xs text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full font-medium">
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-2 text-primary-500 font-semibold text-sm group-hover:gap-4 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </button>
          )}

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <button key={post.id} type="button" onClick={() => setSelectedPost(post)} className="card-base overflow-hidden group hover:-translate-y-1 transition-all duration-300 cursor-pointer text-left">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 badge bg-white/90 text-primary-600 text-xs shadow-sm">{post.category}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lw-text text-sm leading-snug mb-2 group-hover:text-primary-500 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-lw-text-secondary line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-lw-text-muted">
                    <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full object-cover" />
                    <span className="font-medium text-lw-text">{post.author}</span>
                    <span>·</span>
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedPost && (
        <DemoModal
          title={selectedPost.title}
          eyebrow={selectedPost.category}
          image={selectedPost.thumbnail}
          onClose={() => setSelectedPost(null)}
          footer={
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <p className="text-xs text-lw-text-muted">Demo article · {selectedPost.readTime} · {selectedPost.publishedAt}</p>
              <button 
                onClick={() => setSelectedPost(null)} 
                className="px-6 py-2.5 rounded-lg bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap flex-shrink-0 shadow-md"
              >
                Close Article
              </button>
            </div>
          }
        >
          <article className="prose prose-slate max-w-none">
            <div className="flex items-center gap-3 mb-5 not-prose">
              <img src={selectedPost.authorAvatar} alt={selectedPost.author} className="w-11 h-11 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-bold text-lw-text">{selectedPost.author}</p>
                <p className="text-xs text-lw-text-muted">{selectedPost.publishedAt} · {selectedPost.readTime}</p>
              </div>
            </div>
            <p className="text-lw-text-secondary leading-7">{selectedPost.excerpt}</p>
            <h3 className="text-lg font-bold text-lw-text mt-6 mb-3">Key ideas</h3>
            <div className="space-y-3 not-prose">
              {[
                'Use short, focused lessons to keep momentum high.',
                'Pair each concept with a realistic project or reflection prompt.',
                'Track learning outcomes with weekly checkpoints and feedback.',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-sm text-lw-text-secondary">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <h3 className="text-lg font-bold text-lw-text mt-6 mb-3">Demo article body</h3>
            <p className="text-lw-text-secondary leading-7">
              LearningWheel combines AI recommendations, instructor-led content, and learner analytics to make the
              next best action clear. In a production article this area would render the full CMS body, including
              charts, callouts, embedded media, and related course recommendations.
            </p>
            <p className="text-lw-text-secondary leading-7 mt-4">
              For this frontend demo, the modal behaves like a complete article reader: the page behind it is blurred,
              the content scrolls inside the popup, and users can close it from the header or footer without losing
              their place on the Blog page.
            </p>
            <div className="flex flex-wrap gap-2 mt-6 not-prose">
              {selectedPost.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600">
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </DemoModal>
      )}

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-3">Stay Ahead of the Curve</h2>
          <p className="text-white/80 mb-6">Get the latest EdTech insights, learning tips, and career advice in your inbox weekly.</p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!email.includes('@')) {
                toast.error('Enter a valid email address.');
                return;
              }
              toast.success('Subscribed to the LearningWheel newsletter');
              setEmail('');
            }}
            className="flex gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl bg-white text-lw-text placeholder:text-lw-text-muted focus:outline-none text-sm"
            />
            <button className="px-6 py-3 bg-lw-text text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors text-sm flex-shrink-0">
              Subscribe
            </button>
          </form>
          <p className="text-white/50 text-xs mt-3">No spam ever. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}
