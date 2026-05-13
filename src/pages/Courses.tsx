import { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, Grid3X3, List } from 'lucide-react';
import CourseCard from '@/components/features/CourseCard';
import { MOCK_COURSES, CATEGORIES } from '@/constants/mockData';

export default function Courses() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const allCategories = ['All', ...CATEGORIES.map(c => c.name)];

  const filteredCourses = useMemo(() => {
    let filtered = [...MOCK_COURSES];
    if (search) filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
    );
    if (selectedCategory !== 'All') filtered = filtered.filter(c => c.category === selectedCategory);
    if (selectedLevel !== 'All') filtered = filtered.filter(c => c.level === selectedLevel);
    switch (sortBy) {
      case 'rating': return filtered.sort((a, b) => b.rating - a.rating);
      case 'price-low': return filtered.sort((a, b) => a.price - b.price);
      case 'price-high': return filtered.sort((a, b) => b.price - a.price);
      case 'newest': return filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      default: return filtered.sort((a, b) => b.students - a.students);
    }
  }, [search, selectedCategory, selectedLevel, sortBy]);

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-700 to-primary-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-display font-bold text-white mb-3">Explore Courses</h1>
          <p className="text-white/80 mb-8">12,000+ courses across 20 categories. Start learning today.</p>
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lw-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses, topics, or instructors..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-white/20 bg-white text-lw-text placeholder:text-lw-text-muted focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg text-sm"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-8">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-thin w-full lg:w-auto">
            <Filter className="w-4 h-4 text-lw-text-muted flex-shrink-0" />
            {allCategories.slice(0, 6).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary-500 text-white shadow-primary'
                    : 'bg-white text-lw-text-secondary border border-lw-border hover:border-primary-300 hover:text-primary-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="input-base py-2 text-sm w-auto"
            >
              {levels.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-base py-2 text-sm w-auto"
            >
              <option value="popularity">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <div className="flex items-center bg-white rounded-xl border border-lw-border overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'text-lw-text-muted hover:text-primary-500'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-primary-500 text-white' : 'text-lw-text-muted hover:text-primary-500'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center gap-2 mb-6">
          <SlidersHorizontal className="w-4 h-4 text-lw-text-muted" />
          <p className="text-sm text-lw-text-secondary">
            Showing <span className="font-semibold text-lw-text">{filteredCourses.length}</span> courses
            {search && <span> for "<span className="font-semibold text-primary-500">{search}</span>"</span>}
          </p>
        </div>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'}`}>
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-lw-text mb-2">No courses found</h3>
            <p className="text-lw-text-secondary">Try adjusting your search or filters</p>
            <button onClick={() => { setSearch(''); setSelectedCategory('All'); setSelectedLevel('All'); }} className="mt-4 btn-primary text-sm py-2.5">
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
