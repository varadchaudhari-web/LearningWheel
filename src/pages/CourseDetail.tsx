import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Clock, Users, BookOpen, Play, Lock, ChevronDown, ChevronUp, Award, Check, Download, Globe, Tv } from 'lucide-react';
import { MOCK_COURSES } from '@/constants/mockData';

import { useAuth } from '@/hooks/useAuth';
import { getDashboardRouteForRole } from '@/lib/navigation';

export default function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const course = MOCK_COURSES.find(c => c.id === id) || MOCK_COURSES[0];
  const [expandedModule, setExpandedModule] = useState<string | null>('m1');
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'instructor' | 'reviews'>('overview');

  const includes = [
    { icon: Tv, label: `${course.duration} on-demand video` },
    { icon: Download, label: 'Downloadable resources' },
    { icon: Globe, label: 'Full lifetime access' },
    { icon: Award, label: 'Certificate of completion' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      {/* Hero */}
      <section className="bg-lw-text text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="badge bg-accent-500 text-white">{course.isBestseller ? 'Bestseller' : course.isNew ? 'New' : 'Featured'}</span>
              <span className="text-sm text-white/70">{course.category}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold mb-4 leading-tight">{course.title}</h1>
            <p className="text-white/80 text-sm leading-relaxed mb-5">{course.description}</p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-white/80 mb-5">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="font-bold text-amber-400">{course.rating}</span>
                <span>({course.reviews.toLocaleString()} ratings)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                <span>{course.students.toLocaleString()} students</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>{course.lessons} lessons</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <img src={course.instructorAvatar} alt={course.instructor} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <p className="text-xs text-white/60">Created by</p>
                <p className="text-sm font-semibold">{course.instructor}</p>
              </div>
            </div>
          </div>

          {/* Sidebar Card */}
          <div className="lg:col-span-1">
            <div className="card-base overflow-hidden sticky top-20">
              <div className="relative aspect-video">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                    <Play className="w-6 h-6 text-primary-600 ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-3xl font-bold text-primary-600">${course.price}</span>
                  {course.originalPrice && (
                    <>
                      <span className="text-lg text-lw-text-muted line-through">${course.originalPrice}</span>
                      <span className="badge bg-red-100 text-red-600">
                        {Math.round((1 - course.price / course.originalPrice!) * 100)}% OFF
                      </span>
                    </>
                  )}
                </div>
                <button onClick={() => navigate(user ? getDashboardRouteForRole(user.role) : '/signup')} className="btn-primary w-full text-center block mb-3 text-sm">
                  {user ? 'Continue Learning' : 'Enroll Now'}
                </button>
                <Link to={`/courses/${course.id}/preview`} className="btn-outline w-full text-center block text-sm">
                  Try Free Preview
                </Link>
                <p className="text-xs text-center text-lw-text-muted mt-3">30-Day Money-Back Guarantee</p>

                <div className="mt-5 space-y-2.5">
                  <p className="text-sm font-semibold text-lw-text">This course includes:</p>
                  {includes.map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2.5 text-sm text-lw-text-secondary">
                      <Icon className="w-4 h-4 text-primary-500 flex-shrink-0" />
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-lw-border bg-white sticky top-16 z-10">
          <div className="flex gap-6">
            {(['overview', 'curriculum', 'instructor', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 text-sm font-semibold border-b-2 transition-colors capitalize ${
                  activeTab === tab
                    ? 'border-primary-500 text-primary-500'
                    : 'border-transparent text-lw-text-secondary hover:text-lw-text'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 py-10">
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'overview' && (
              <>
                <div className="card-base p-6">
                  <h2 className="text-xl font-bold text-lw-text mb-4">What You'll Learn</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      'Build real-world projects from scratch',
                      'Master modern frameworks and tools',
                      'Write clean, professional-grade code',
                      'Deploy applications to production',
                      'Understand software architecture',
                      'Collaborate using version control',
                      'Pass technical job interviews',
                      'Build your portfolio',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-lw-text-secondary">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-base p-6">
                  <h2 className="text-xl font-bold text-lw-text mb-4">Requirements</h2>
                  <ul className="space-y-2">
                    {['Basic computer literacy', 'Stable internet connection', 'No prior programming experience needed'].map(req => (
                      <li key={req} className="flex items-center gap-2.5 text-sm text-lw-text-secondary">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {activeTab === 'curriculum' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-lw-text">Course Curriculum</h2>
                  <span className="text-sm text-lw-text-muted">{course.lessons} lessons • {course.duration}</span>
                </div>
                {course.modules?.map((mod) => (
                  <div key={mod.id} className="card-base overflow-hidden">
                    <button
                      onClick={() => setExpandedModule(expandedModule === mod.id ? null : mod.id)}
                      className="w-full flex items-center justify-between p-4 hover:bg-lw-surface transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {mod.isLocked && <Lock className="w-4 h-4 text-lw-text-muted" />}
                        <div className="text-left">
                          <p className="font-semibold text-lw-text text-sm">{mod.title}</p>
                          <p className="text-xs text-lw-text-muted">{mod.lessons.length} lessons • {mod.duration}</p>
                        </div>
                      </div>
                      {expandedModule === mod.id ? <ChevronUp className="w-4 h-4 text-lw-text-muted" /> : <ChevronDown className="w-4 h-4 text-lw-text-muted" />}
                    </button>
                    {expandedModule === mod.id && (
                      <div className="border-t border-lw-border divide-y divide-lw-border">
                        {mod.lessons.map((lesson) => (
                          <div key={lesson.id} className="flex items-center gap-3 px-4 py-3 hover:bg-lw-surface transition-colors">
                            {lesson.isLocked ? (
                              <Lock className="w-4 h-4 text-lw-text-muted flex-shrink-0" />
                            ) : lesson.isCompleted ? (
                              <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                <Check className="w-2.5 h-2.5 text-white" />
                              </div>
                            ) : (
                              <Play className="w-4 h-4 text-primary-500 flex-shrink-0" />
                            )}
                            <span className="flex-1 text-sm text-lw-text">{lesson.title}</span>
                            <div className="flex items-center gap-2">
                              <span className={`badge text-xs ${
                                lesson.type === 'quiz' ? 'bg-purple-100 text-purple-600' :
                                lesson.type === 'assignment' ? 'bg-amber-100 text-amber-600' :
                                lesson.type === 'coding' ? 'bg-secondary-100 text-secondary-600' :
                                'bg-blue-100 text-blue-600'
                              }`}>{lesson.type}</span>
                              <span className="text-xs text-lw-text-muted">{lesson.duration}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'instructor' && (
              <div className="card-base p-6">
                <div className="flex items-start gap-4 mb-5">
                  <img src={course.instructorAvatar} alt={course.instructor} className="w-16 h-16 rounded-2xl object-cover" />
                  <div>
                    <h3 className="text-xl font-bold text-lw-text">{course.instructor}</h3>
                    <p className="text-sm text-lw-text-secondary">{course.category} Expert & Educator</p>
                    <div className="flex items-center gap-3 mt-2 text-sm text-lw-text-muted">
                      <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> 4.9 Rating</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> 42,000 Students</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> 8 Courses</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-lw-text-secondary leading-relaxed">
                  A passionate educator with 10+ years of industry experience. Known for making complex topics accessible
                  through practical, project-based teaching. Has helped over 100,000 students worldwide break into tech.
                </p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <div className="flex items-center gap-6 card-base p-6">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-lw-text">{course.rating}</p>
                    <div className="flex gap-0.5 mt-1 justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(course.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-lw-text-muted mt-1">Course Rating</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5,4,3,2,1].map((star) => (
                      <div key={star} className="flex items-center gap-2">
                        <div className="progress-bar flex-1 h-2">
                          <div className="progress-fill bg-amber-400" style={{ width: `${star === 5 ? 78 : star === 4 ? 15 : star === 3 ? 5 : 1}%` }} />
                        </div>
                        <div className="flex items-center gap-0.5 w-8 justify-end">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="text-xs text-lw-text-muted">{star}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="card-base p-5">
              <h3 className="font-bold text-lw-text mb-3 text-sm">Your Progress</h3>
              {course.progress !== undefined ? (
                <>
                  <div className="flex justify-between text-xs text-lw-text-secondary mb-1.5">
                    <span>Course Progress</span>
                    <span className="font-bold text-primary-500">{course.progress}%</span>
                  </div>
                  <div className="progress-bar mb-4">
                    <div className="progress-fill" style={{ width: `${course.progress}%` }} />
                  </div>
                  <button
                    onClick={() => {
                      if (user) {
                        navigate(`/dashboard/student`);
                      } else {
                        navigate('/login');
                      }
                    }}
                    className="btn-primary w-full text-center block text-sm"
                  >
                    Continue Learning
                  </button>
                </>
              ) : (
                <button onClick={() => navigate(user ? getDashboardRouteForRole(user.role) : '/signup')} className="btn-primary w-full text-center block text-sm">
                  {user ? 'Continue Learning' : 'Enroll Now'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
