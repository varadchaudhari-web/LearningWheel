import { X } from 'lucide-react';

interface DemoModalProps {
  title: string;
  eyebrow?: string;
  image?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  onClose: () => void;
}

export default function DemoModal({ title, eyebrow, image, children, footer, onClose }: DemoModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl border border-lw-border animate-scale-in flex flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-lw-border p-5 flex-shrink-0">
          <div>
            {eyebrow && <p className="text-xs font-bold uppercase tracking-wider text-primary-500 mb-1">{eyebrow}</p>}
            <h2 className="text-xl font-display font-bold text-lw-text">{title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close popup"
            className="rounded-xl p-2 text-lw-text-muted hover:bg-lw-surface hover:text-lw-text transition-colors flex-shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[calc(90vh-200px)] overflow-y-auto flex-1">
          {image && <img src={image} alt={title} className="h-56 w-full object-cover" />}
          <div className="p-5">{children}</div>
        </div>
        {footer && <div className="border-t border-lw-border p-4 bg-lw-surface flex-shrink-0">{footer}</div>}
      </div>
    </div>
  );
}
