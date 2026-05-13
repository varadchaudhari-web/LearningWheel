import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Zap, ArrowRight } from 'lucide-react';
import { PRICING_PLANS } from '@/constants/mockData';
import SmartCta from '@/components/common/SmartCta';
import PlanModal from '@/components/ui/plan-modal';

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<typeof PRICING_PLANS[0] | null>(null);

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold text-secondary-300 uppercase tracking-wider">Pricing</span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mt-3 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-white/80 text-lg mb-8">
            Start free, upgrade when you're ready. All plans include a 30-day money-back guarantee.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full p-1">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${!isYearly ? 'bg-white text-primary-600' : 'text-white/80'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1.5 ${isYearly ? 'bg-white text-primary-600' : 'text-white/80'}`}
            >
              Yearly
              <span className="badge bg-accent-500 text-white text-xs">-35%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative card-base p-6 flex flex-col ${plan.isPopular ? 'border-primary-500 border-2 shadow-glow' : ''}`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold rounded-full shadow-primary">
                      <Zap className="w-3 h-3" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-5">
                  <h3 className="text-lg font-display font-bold text-lw-text">{plan.name}</h3>
                  <p className="text-sm text-lw-text-secondary mt-1">{plan.description}</p>
                </div>

                <div className="mb-5">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold text-lw-text">
                      ${isYearly ? plan.yearlyPrice : plan.price}
                    </span>
                    <span className="text-lw-text-muted text-sm mb-1">/mo</span>
                  </div>
                  {isYearly && plan.price > 0 && (
                    <p className="text-xs text-green-600 font-semibold mt-1">
                      Save ${((plan.price - plan.yearlyPrice) * 12).toFixed(0)}/year
                    </p>
                  )}
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-green-600" />
                      </div>
                      <span className="text-lw-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedPlan(plan)}
                  className={`w-full text-center py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                    plan.isPopular
                      ? 'bg-primary-500 text-white hover:bg-primary-600 shadow-primary'
                      : 'border-2 border-lw-border text-lw-text hover:border-primary-500 hover:text-primary-500'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ snippet */}
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-lw-text mb-4">Frequently Asked Billing Questions</h2>
          <div className="space-y-4 text-left mt-8">
            {[
              { q: 'Can I cancel anytime?', a: 'Yes! You can cancel your subscription at any time. You\'ll retain access until the end of your billing period.' },
              { q: 'Is there a free trial?', a: 'The Starter plan is completely free forever. Pro and Elite plans come with a 30-day money-back guarantee.' },
              { q: 'Do you offer student discounts?', a: 'Yes! Students with a valid .edu email get 50% off all paid plans. Contact our support team to apply.' },
            ].map((item) => (
              <div key={item.q} className="card-base p-5">
                <p className="font-semibold text-lw-text mb-2">{item.q}</p>
                <p className="text-sm text-lw-text-secondary">{item.a}</p>
              </div>
            ))}
          </div>
          <Link to="/faq" className="inline-flex items-center gap-2 mt-6 text-primary-500 font-semibold">
            View All FAQs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="text-center px-4">
          <h2 className="text-3xl font-display font-bold text-white mb-4">Start Learning for Free Today</h2>
          <p className="text-white/80 mb-6">No credit card required. Upgrade whenever you're ready.</p>
          <SmartCta loggedOutLabel="Get Started Free" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl" />
        </div>
      </section>

      {/* Plan Modal */}
      {selectedPlan && (
        <PlanModal
          planName={selectedPlan.name}
          planDescription={selectedPlan.description}
          price={selectedPlan.price}
          yearlyPrice={selectedPlan.yearlyPrice}
          isYearly={isYearly}
          features={selectedPlan.features}
          isPopular={selectedPlan.isPopular}
          onClose={() => setSelectedPlan(null)}
          onSignup={() => {}}
        />
      )}
    </div>
  );
}
