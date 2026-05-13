import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Brain, Code, Award, Zap, BookOpen, CheckCircle, ArrowRight, Star, Clock, Users, Lock } from 'lucide-react';
import { MOCK_COURSES } from '@/constants/mockData';
import SmartCta from '@/components/common/SmartCta';

const TRIAL_FEATURES = [
  { icon: BookOpen, title: '5 Free Courses', desc: 'Start any of our hand-picked beginner courses instantly', color: 'bg-primary-50 text-primary-600' },
  { icon: Brain, title: 'AI Skill Assessment', desc: 'Take a free AI-powered skill assessment and see your gaps', color: 'bg-secondary-50 text-secondary-600' },
  { icon: Code, title: 'Coding Playground', desc: 'Try our in-browser IDE with guided exercises', color: 'bg-purple-50 text-purple-600' },
  { icon: Award, title: '1 Free Certificate', desc: 'Complete a starter course and earn a verified certificate', color: 'bg-amber-50 text-amber-600' },
  { icon: Zap, title: 'Gamification', desc: 'Earn XP, badges, and maintain learning streaks for free', color: 'bg-green-50 text-green-600' },
  { icon: Users, title: 'Community Access', desc: 'Join study groups, discussion forums, and peer learning', color: 'bg-rose-50 text-rose-600' },
];

const TRIAL_LESSONS = [
  { title: 'Introduction to Web Development', type: 'video', duration: '12 min', free: true },
  { title: 'Your First HTML Page', type: 'video', duration: '18 min', free: true },
  { title: 'HTML Quiz: Basics', type: 'quiz', duration: '10 min', free: true },
  { title: 'CSS Fundamentals', type: 'video', duration: '22 min', free: false },
  { title: 'Flexbox Layout System', type: 'coding', duration: '30 min', free: false },
  { title: 'Build Your First Website', type: 'assignment', duration: '45 min', free: false },
];

export default function FreeTrial() {
  const [activeDemo, setActiveDemo] = useState<'quiz' | 'code' | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const freeCourses = MOCK_COURSES.slice(0, 3);

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium mb-5">
            <Zap className="w-4 h-4" /> Free Trial — No Credit Card Required
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            Try LearningWheel <span className="text-accent-300">Free</span>
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Experience the full power of AI-powered learning for free. Access courses, take quizzes, try our coding playground, and earn your first certificate.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <SmartCta loggedOutLabel="Start Free Trial" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg" />
            <Link to="/pricing" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/60 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
              See All Plans
            </Link>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-display font-bold text-lw-text">What's Included in Your Free Trial</h2>
            <p className="text-lw-text-secondary mt-2 text-sm">No time limit. Keep your free plan forever.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRIAL_FEATURES.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card-base p-5 hover:-translate-y-1 transition-all duration-300">
                <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lw-text text-sm mb-1">{title}</h3>
                <p className="text-xs text-lw-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo: Interactive Quiz */}
      <section className="py-16 bg-lw-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-display font-bold text-lw-text">Try a Demo Lesson</h2>
            <p className="text-lw-text-secondary mt-2 text-sm">Experience our interactive learning tools before signing up.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Quiz Demo */}
            <div className="card-base overflow-hidden">
              <div className="p-5 border-b border-lw-border bg-gradient-to-r from-primary-50 to-secondary-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                    <Brain className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-lw-text text-sm">Interactive Quiz</p>
                    <p className="text-xs text-lw-text-muted">HTML Basics — Question 1 of 5</p>
                  </div>
                  <span className="ml-auto badge bg-secondary-100 text-secondary-700 text-xs">Free Demo</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className={`flex-1 h-1.5 rounded-full ${i === 0 ? 'bg-primary-500' : 'bg-lw-border'}`} />
                  ))}
                </div>
              </div>
              <div className="p-5">
                <p className="font-semibold text-lw-text text-sm mb-4">What does HTML stand for?</p>
                <div className="space-y-2.5">
                  {[
                    'HyperText Markup Language',
                    'HighText Machine Language',
                    'HyperTransfer Markup Language',
                    'HyperText Making Links',
                  ].map((opt, i) => (
                    <button
                      key={opt}
                      onClick={() => !quizSubmitted && setSelectedAnswer(i)}
                      className={`w-full text-left p-3 rounded-xl text-sm border-2 transition-all ${
                        quizSubmitted
                          ? i === 0
                            ? 'border-green-400 bg-green-50 text-green-700'
                            : selectedAnswer === i
                            ? 'border-red-400 bg-red-50 text-red-600'
                            : 'border-lw-border text-lw-text-secondary opacity-60'
                          : selectedAnswer === i
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-lw-border text-lw-text hover:border-primary-300'
                      }`}
                    >
                      <span className="font-semibold mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
                      {quizSubmitted && i === 0 && <CheckCircle className="inline w-4 h-4 ml-2 text-green-500" />}
                    </button>
                  ))}
                </div>
                {!quizSubmitted ? (
                  <button
                    onClick={() => selectedAnswer !== null && setQuizSubmitted(true)}
                    disabled={selectedAnswer === null}
                    className={`w-full mt-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${selectedAnswer !== null ? 'bg-primary-500 text-white hover:bg-primary-600' : 'bg-lw-border text-lw-text-muted cursor-not-allowed'}`}
                  >
                    Submit Answer
                  </button>
                ) : (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl">
                    <p className="text-sm font-semibold text-green-700">
                      {selectedAnswer === 0 ? 'Correct! +10 XP' : 'Not quite. The correct answer is A.'}
                    </p>
                    <p className="text-xs text-green-600 mt-1">HTML (HyperText Markup Language) is the standard language for creating web pages.</p>
                    <button onClick={() => { setSelectedAnswer(null); setQuizSubmitted(false); }} className="mt-2 text-xs text-primary-500 font-semibold hover:underline">Try Again</button>
                  </div>
                )}
              </div>
            </div>

            {/* Code Playground Demo */}
            <div className="card-base overflow-hidden">
              <div className="p-5 border-b border-lw-border bg-gradient-to-r from-secondary-50 to-primary-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-secondary-500 rounded-lg flex items-center justify-center">
                    <Code className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-lw-text text-sm">Coding Playground</p>
                    <p className="text-xs text-lw-text-muted">HTML Exercise — In-Browser IDE</p>
                  </div>
                  <span className="ml-auto badge bg-primary-100 text-primary-700 text-xs">Demo</span>
                </div>
              </div>
              <div className="p-0">
                {/* Mock code editor */}
                <div className="bg-slate-900 font-mono text-xs p-4 min-h-40">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-2 text-slate-400 text-xs">index.html</span>
                  </div>
                  <pre className="text-slate-300 leading-relaxed overflow-x-auto">{`<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>Welcome to HTML!</p>
  </body>
</html>`}</pre>
                </div>
                <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
                  <span className="text-slate-400 text-xs">Output Preview</span>
                  <button className="px-3 py-1 bg-green-500 text-white rounded text-xs font-semibold hover:bg-green-600 transition-colors flex items-center gap-1">
                    <Play className="w-3 h-3" /> Run
                  </button>
                </div>
                <div className="bg-white border border-lw-border p-4 min-h-24">
                  <h1 className="text-xl font-bold text-lw-text">Hello, World!</h1>
                  <p className="text-sm text-lw-text-secondary mt-1">Welcome to HTML!</p>
                </div>
                <div className="p-3 bg-lw-surface border-t border-lw-border">
                  <p className="text-xs text-lw-text-muted">Sign up to edit code and run your own exercises</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Course Curriculum Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-display font-bold text-lw-text">Sample Curriculum</h2>
            <p className="text-lw-text-secondary mt-2 text-sm">From the Web Development Bootcamp — available in free trial</p>
          </div>
          <div className="card-base overflow-hidden">
            <div className="p-5 border-b border-lw-border flex items-center justify-between">
              <div>
                <p className="font-bold text-lw-text">Module 1: HTML Fundamentals</p>
                <p className="text-xs text-lw-text-muted mt-0.5">3 of 6 lessons free to try</p>
              </div>
              <span className="badge bg-secondary-100 text-secondary-700 text-xs">Free Preview</span>
            </div>
            {TRIAL_LESSONS.map((lesson, i) => (
              <div key={lesson.title} className={`flex items-center gap-3 px-5 py-4 border-b border-lw-border last:border-0 ${!lesson.free ? 'opacity-60' : 'hover:bg-lw-surface transition-colors cursor-pointer'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${lesson.free ? 'bg-primary-100' : 'bg-lw-border'}`}>
                  {lesson.free ? <Play className="w-3.5 h-3.5 text-primary-600 ml-0.5" /> : <Lock className="w-3.5 h-3.5 text-lw-text-muted" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-lw-text">{lesson.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Clock className="w-3 h-3 text-lw-text-muted" />
                    <span className="text-xs text-lw-text-muted">{lesson.duration}</span>
                    <span className={`badge text-xs ${
                      lesson.type === 'quiz' ? 'bg-purple-100 text-purple-700' :
                      lesson.type === 'coding' ? 'bg-secondary-100 text-secondary-700' :
                      lesson.type === 'assignment' ? 'bg-amber-100 text-amber-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>{lesson.type}</span>
                  </div>
                </div>
                <span className={`badge text-xs ${lesson.free ? 'bg-green-100 text-green-700' : 'bg-lw-border text-lw-text-muted'}`}>
                  {lesson.free ? 'Free' : 'Enrolled'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Courses */}
      <section className="py-16 bg-lw-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-display font-bold text-lw-text">Free Starter Courses</h2>
            <p className="text-lw-text-secondary mt-2 text-sm">Start learning immediately — no credit card needed.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {freeCourses.map(course => (
              <Link key={course.id} to={`/courses/${course.id}`} className="card-base overflow-hidden hover:-translate-y-1 transition-all duration-300 group block">
                <div className="relative aspect-video overflow-hidden">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-2 left-2 badge bg-green-500 text-white text-xs">Free Trial</span>
                </div>
                <div className="p-4">
                  <p className="font-bold text-lw-text text-sm line-clamp-2 group-hover:text-primary-500 transition-colors">{course.title}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-lw-text-secondary">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>{(course.students / 1000).toFixed(1)}k</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-3">Ready to Start Learning?</h2>
          <p className="text-white/80 mb-6">Create your free account and get instant access to all trial features.</p>
          <SmartCta loggedOutLabel="Create Free Account" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg" />
          <p className="text-white/50 text-xs mt-3">No credit card • Free forever • Upgrade anytime</p>
        </div>
      </section>
    </div>
  );
}
