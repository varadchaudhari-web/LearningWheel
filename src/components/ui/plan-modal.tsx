import { X, Check, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface PlanModalProps {
  planName: string;
  planDescription: string;
  price: number;
  yearlyPrice: number;
  isYearly: boolean;
  features: string[];
  onClose: () => void;
  onSignup: () => void;
  isPopular?: boolean;
}

export default function PlanModal({
  planName,
  planDescription,
  price,
  yearlyPrice,
  isYearly,
  features,
  onClose,
  onSignup,
  isPopular,
}: PlanModalProps) {
  const [showDemoMessage, setShowDemoMessage] = useState(false);
  const displayPrice = isYearly ? yearlyPrice : price;
  const monthlySavings = price > 0 && isYearly ? ((price - yearlyPrice) * 12).toFixed(0) : 0;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-md max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl border border-lw-border animate-scale-in flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-lw-border p-6 flex-shrink-0">
          <div>
            {isPopular && (
              <p className="text-xs font-bold uppercase tracking-wider text-primary-500 mb-2 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                Most Popular
              </p>
            )}
            <h2 className="text-2xl font-display font-bold text-lw-text">{planName}</h2>
            <p className="text-sm text-lw-text-secondary mt-1">{planDescription}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl p-2 text-lw-text-muted hover:bg-lw-surface hover:text-lw-text transition-colors flex-shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[calc(90vh-260px)] overflow-y-auto p-6 flex-1">
          {showDemoMessage ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-lw-text mb-2 text-center">Demo Site</h3>
              <p className="text-center text-lw-text-secondary mb-6">
                This is a demo site. Purchase is not possible at this time. However, you can explore all features on the free Starter plan!
              </p>
              <div className="w-full p-4 bg-blue-50 rounded-lg border border-blue-200 mb-6">
                <p className="text-sm text-blue-700">
                  <strong>Try the Starter Plan:</strong> Get free access to 5 courses, basic progress tracking, and community forum access.
                </p>
              </div>
            </div>
          ) : (
            <>
          {/* Pricing */}
          <div className="mb-6 pb-6 border-b border-lw-border">
            <div className="flex items-end gap-2 mb-2">
              <span className="text-5xl font-bold text-lw-text">${displayPrice}</span>
              <span className="text-lw-text-muted text-sm mb-1">/mo</span>
            </div>
            {isYearly && price > 0 && (
              <p className="text-sm text-green-600 font-semibold">
                Save ${monthlySavings}/year with yearly billing
              </p>
            )}
            {price === 0 && <p className="text-sm text-lw-text-secondary">Start free, upgrade anytime</p>}
          </div>

          {/* Features */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-lw-text mb-3">What's included:</p>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-sm text-lw-text-secondary">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div className="p-3 bg-primary-50 rounded-lg text-xs text-primary-700">
            30-day money-back guarantee on all paid plans
          </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-lw-border p-6 bg-lw-surface flex gap-3 flex-shrink-0">
          <button
            onClick={() => {
              if (showDemoMessage) {
                setShowDemoMessage(false);
              } else {
                onClose();
              }
            }}
            className="flex-1 px-4 py-3 rounded-xl border-2 border-lw-border text-lw-text font-semibold text-sm hover:border-primary-500 hover:text-primary-500 transition-colors whitespace-nowrap"
          >
            {showDemoMessage ? 'Back to Plan' : 'Back'}
          </button>
          <button
            onClick={() => {
              if (showDemoMessage) {
                onClose();
              } else {
                setShowDemoMessage(true);
              }
            }}
            className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all whitespace-nowrap ${
              isPopular
                ? 'bg-primary-500 text-white hover:bg-primary-600 shadow-primary'
                : 'bg-primary-500 text-white hover:bg-primary-600'
            }`}
          >
            {showDemoMessage ? 'Close' : 'Get Started'}
          </button>
        </div>
      </div>
    </div>
  );
}
