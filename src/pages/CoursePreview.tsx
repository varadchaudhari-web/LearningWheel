import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Lock, ArrowLeft, CheckCircle, Clock, BookOpen, Star, Users, ChevronRight } from 'lucide-react';
import { MOCK_COURSES } from '@/constants/mockData';
import SmartCta from '@/components/common/SmartCta';

export default function CoursePreview() {
  const { id } = useParams();
  const course = MOCK_COURSES.find(c => c.id === id) || MOCK_COURSES[0];
  const [playing, setPlaying] = useState(false);

  // Only the first 2 lessons of module 1 are previewable
  const previewLessons = course.modules?.[0]?.lessons?.slice(0, 2) ?? [];

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-500 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={`/courses/${course.id}`} className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Course
          </Link>
          <h1 className="text-2xl font-display font-bold text-white mb-2">Free Preview: {course.title}</h1>
          <p className="text-white/70 text-sm">You are watching the free preview. Enroll to access all {course.lessons} lessons.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card-base overflow-hidden">
              <div
                className="relative bg-slate-900 aspect-video flex items-center justify-center cursor-pointer group"
                onClick={() => setPlaying(true)}
              >
                {!playing ? (
                  <>
                    <img src={course.thumbnail} alt={course.title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
                    <div className="relative z-10 flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center transition-all group-hover:scale-110 shadow-xl">
                        <Play className="w-7 h-7 text-primary-600 ml-1" />
                      </div>
                      <p className="text-white font-semibold text-sm">Play Preview Lesson</p>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-black/60 backdrop-blur-sm rounded-xl p-3">
                        <p className="text-white text-sm font-semibold">{previewLessons[0]?.title ?? 'Introduction'}</p>
                        <div className="flex items-center gap-2 mt-1 text-xs text-white/70">
                          <Clock className="w-3 h-3" />
                          <span>{previewLessons[0]?.duration ?? '12m'}</span>
                          <span className="badge bg-secondary-500 text-white ml-1">FREE</span>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-slate-900">
                    <div className="w-16 h-16 rounded-full bg-primary-500/20 border-2 border-primary-400 flex items-center justify-center">
                      <Play className="w-8 h-8 text-primary-400" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-semibold">{previewLessons[0]?.title ?? 'Introduction'}</p>
                      <p className="text-white/60 text-xs mt-1">Demo video is playing... (mock preview)</p>
                    </div>
                    {/* Mock progress bar */}
                    <div className="w-64">
                      <div className="h-1 bg-white/20 rounded-full">
                        <div className="h-full w-1/3 bg-primary-400 rounded-full" />
                      </div>
                      <div className="flex justify-between text-white/40 text-xs mt-1">
                        <span>4:02</span>
                        <span>{previewLessons[0]?.duration ?? '12:00'}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-5">
                <h2 className="font-bold text-lw-text text-base mb-1">{previewLessons[0]?.title ?? 'Introduction to the Course'}</h2>
                <p className="text-sm text-lw-text-secondary leading-relaxed">
                  This is a free preview lesson. In this lesson, you will get an overview of what the course covers, 
                  the tools and technologies used, and what you can expect to build by the end.
                </p>
              </div>
            </div>

            {/* Preview Lessons List */}
            <div className="card-base overflow-hidden">
              <div className="p-5 border-b border-lw-border">
                <h3 className="font-bold text-lw-text text-sm">Free Preview Lessons</h3>
                <p className="text-xs text-lw-text-muted mt-0.5">2 free lessons available</p>
              </div>
              {previewLessons.map((lesson, i) => (
                <div
                  key={lesson.id}
                  className="flex items-center gap-3 px-5 py-4 border-b border-lw-border last:border-0 hover:bg-lw-surface transition-colors cursor-pointer"
                  onClick={() => setPlaying(true)}
                >
                  <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Play className="w-3.5 h-3.5 text-primary-600 ml-0.5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-lw-text">{lesson.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Clock className="w-3 h-3 text-lw-text-muted" />
                      <span className="text-xs text-lw-text-muted">{lesson.duration}</span>
                      <span className="badge bg-secondary-100 text-secondary-700 text-xs">Free</span>
                    </div>
                  </div>
                  {i === 0 && playing && (
                    <span className="badge bg-primary-100 text-primary-700 text-xs">Playing</span>
                  )}
                </div>
              ))}
              {/* Locked lessons */}
              {(course.modules?.[0]?.lessons?.slice(2) ?? []).map(lesson => (
                <div key={lesson.id} className="flex items-center gap-3 px-5 py-4 border-b border-lw-border last:border-0 opacity-50">
                  <div className="w-7 h-7 rounded-full bg-lw-border flex items-center justify-center flex-shrink-0">
                    <Lock className="w-3.5 h-3.5 text-lw-text-muted" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-lw-text">{lesson.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Clock className="w-3 h-3 text-lw-text-muted" />
                      <span className="text-xs text-lw-text-muted">{lesson.duration}</span>
                      <span className="badge bg-amber-100 text-amber-700 text-xs">Enrolled only</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Course Info */}
            <div className="card-base p-5">
              <div className="flex items-center gap-2 mb-3">
                <img src={course.thumbnail} alt={course.title} className="w-12 h-9 rounded-lg object-cover" />
                <div>
                  <p className="text-xs font-bold text-lw-text line-clamp-2">{course.title}</p>
                  <span className="text-xs text-primary-500 font-medium">{course.category}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs text-lw-text-secondary mb-4">
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="font-semibold text-amber-600">{course.rating}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>{(course.students / 1000).toFixed(1)}k students</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>
              <div className="text-center mb-4">
                <p className="text-2xl font-bold text-primary-600">${course.price}</p>
                {course.originalPrice && (
                  <p className="text-sm text-lw-text-muted line-through">${course.originalPrice}</p>
                )}
              </div>
              <SmartCta loggedOutLabel="Enroll Now - Get Full Access" className="btn-primary w-full text-center flex items-center justify-center gap-2 text-sm mb-2" />
              <p className="text-xs text-center text-lw-text-muted">30-day money-back guarantee</p>
            </div>

            {/* What's included */}
            <div className="card-base p-5">
              <h3 className="font-bold text-lw-text text-sm mb-4">Full Course Includes</h3>
              <ul className="space-y-2.5">
                {[
                  { icon: CheckCircle, text: `${course.lessons} lessons`, color: 'text-green-500' },
                  { icon: Clock, text: course.duration + ' video', color: 'text-blue-500' },
                  { icon: BookOpen, text: 'Downloadable resources', color: 'text-purple-500' },
                  { icon: Star, text: 'Certificate on completion', color: 'text-amber-500' },
                ].map(({ icon: Icon, text, color }) => (
                  <li key={text} className="flex items-center gap-2.5 text-sm text-lw-text-secondary">
                    <Icon className={`w-4 h-4 ${color} flex-shrink-0`} />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Related courses */}
            <div className="card-base p-5">
              <h3 className="font-bold text-lw-text text-sm mb-3">More Courses Like This</h3>
              <div className="space-y-3">
                {MOCK_COURSES.filter(c => c.id !== course.id && c.category === course.category).slice(0, 2).map(c => (
                  <Link key={c.id} to={`/courses/${c.id}`} className="flex items-center gap-2.5 group hover:bg-lw-surface rounded-xl p-1.5 -mx-1.5 transition-colors">
                    <img src={c.thumbnail} alt={c.title} className="w-10 h-8 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-lw-text line-clamp-1 group-hover:text-primary-500 transition-colors">{c.title}</p>
                      <p className="text-xs text-primary-600 font-semibold">${c.price}</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-lw-text-muted flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
