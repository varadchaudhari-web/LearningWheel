import { Link } from 'react-router-dom';
import { Star, Clock, Users, BookOpen, Play, ArrowRight, CheckCircle } from 'lucide-react';
import type { Course } from '@/types';
import { useState } from 'react';
import DemoModal from '@/components/ui/demo-modal';

interface CourseCardProps {
  course: Course;
  showProgress?: boolean;
}

export default function CourseCard({ course, showProgress = false }: CourseCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="card-base group block w-full overflow-hidden hover:-translate-y-1 transition-all duration-300 text-left"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden aspect-video">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
            <Play className="w-5 h-5 text-primary-600 ml-0.5" />
          </div>
        </div>
        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1.5">
          {course.isBestseller && (
            <span className="badge bg-accent-500 text-white text-xs">Bestseller</span>
          )}
          {course.isNew && (
            <span className="badge bg-secondary-500 text-white text-xs">New</span>
          )}
          {course.isFeatured && (
            <span className="badge bg-primary-500 text-white text-xs">Featured</span>
          )}
        </div>
        <div className="absolute top-2 right-2">
          <span className={`badge text-xs font-semibold ${
            course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
            course.level === 'Intermediate' ? 'bg-amber-100 text-amber-700' :
            'bg-red-100 text-red-700'
          }`}>
            {course.level}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <span className="text-xs font-semibold text-primary-500 bg-primary-50 px-2 py-0.5 rounded-md">
          {course.category}
        </span>

        {/* Title */}
        <h3 className="mt-2 text-sm font-semibold text-lw-text line-clamp-2 group-hover:text-primary-500 transition-colors leading-snug">
          {course.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center gap-2 mt-2.5">
          <img src={course.instructorAvatar} alt={course.instructor} className="w-5 h-5 rounded-full object-cover" />
          <span className="text-xs text-lw-text-secondary">{course.instructor}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 mt-2.5 text-xs text-lw-text-secondary">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="font-semibold text-amber-600">{course.rating}</span>
            <span className="text-lw-text-muted">({course.reviews.toLocaleString()})</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{course.lessons} lessons</span>
          </div>
        </div>

        {/* Progress Bar (if enrolled) */}
        {showProgress && course.progress !== undefined && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-lw-text-secondary mb-1">
              <span>Progress</span>
              <span className="font-semibold text-primary-500">{course.progress}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${course.progress}%` }} />
            </div>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-lw-border">
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-primary-600">${course.price}</span>
            {course.originalPrice && (
              <span className="text-sm text-lw-text-muted line-through">${course.originalPrice}</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-lw-text-muted">
            <Users className="w-3.5 h-3.5" />
            <span>{(course.students / 1000).toFixed(1)}k</span>
          </div>
        </div>
      </div>
    </button>
    {open && (
      <DemoModal
        title={course.title}
        eyebrow={course.category}
        image={course.thumbnail}
        onClose={() => setOpen(false)}
        footer={
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <p className="text-xs text-lw-text-secondary">Demo preview includes syllabus, instructor, reviews, and enrollment details.</p>
            <Link to={`/courses/${course.id}`} onClick={() => setOpen(false)} className="btn-primary inline-flex items-center justify-center gap-2 text-sm py-2.5">
              View Full Course <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        }
      >
        <div className="space-y-5">
          <p className="text-sm leading-6 text-lw-text-secondary">{course.description}</p>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { label: 'Level', value: course.level },
              { label: 'Duration', value: course.duration },
              { label: 'Lessons', value: `${course.lessons}` },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-lw-surface p-3">
                <p className="text-xs text-lw-text-muted">{item.label}</p>
                <p className="text-sm font-bold text-lw-text mt-1">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-lw-border p-4">
            <img src={course.instructorAvatar} alt={course.instructor} className="w-11 h-11 rounded-xl object-cover" />
            <div>
              <p className="text-sm font-bold text-lw-text">{course.instructor}</p>
              <p className="text-xs text-lw-text-muted">{course.students.toLocaleString()} learners enrolled · {course.rating}/5 rating</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-lw-text mb-3">What you will work on</h3>
            <div className="grid sm:grid-cols-2 gap-2">
              {course.tags.slice(0, 4).map((tag) => (
                <div key={tag} className="flex items-center gap-2 text-sm text-lw-text-secondary">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  {tag} practice modules
                </div>
              ))}
            </div>
          </div>
        </div>
      </DemoModal>
    )}
    </>
  );
}
