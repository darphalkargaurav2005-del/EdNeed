import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, HelpCircle, Star, Sparkles, Building2, User, GraduationCap, ArrowRight } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface Plan {
  name: string;
  icon: React.ElementType;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  gradient: string;
}

const plans: Plan[] = [
  {
    name: 'Free Plan',
    icon: User,
    priceMonthly: 0,
    priceYearly: 0,
    description: 'Perfect for exploring courses and starting your study journey.',
    features: [
      'Access to 5,000+ free courses',
      '5 AI Doubt Solving questions / day',
      'Basic community forum access',
      'Public study groups participation',
      'Standard progress tracking dashboard',
    ],
    cta: 'Get Started Free',
    gradient: 'from-blue-500/10 to-blue-500/5 border-blue-500/20 text-blue-500',
  },
  {
    name: 'Pro Learner',
    icon: Sparkles,
    priceMonthly: 499,
    priceYearly: 399,
    description: 'Accelerate learning with full AI access and 1-on-1 tutoring.',
    features: [
      'Unlimited access to all 50,000+ courses',
      'Unlimited AI Doubt Solving & Study Assistant',
      'Free 1-on-1 trial bookings with verified tutors',
      'Downloadable course certificates',
      'Exclusive revision guides & cheat sheets',
      'Priority support & ad-free experience',
    ],
    cta: 'Upgrade to Pro',
    popular: true,
    gradient: 'from-violet-600/20 to-violet-600/5 border-violet-600/20 text-violet-600',
  },
  {
    name: 'Educator Pro',
    icon: GraduationCap,
    priceMonthly: 999,
    priceYearly: 799,
    description: 'Grow your student base, publish courses, and earn revenue.',
    features: [
      'Create and host unlimited video/live courses',
      'Conduct 1-on-1 and group live classes',
      '70% revenue share on every student enrollment',
      'Detailed analytics & revenue dash panel',
      'Interactive quiz & assignment creators',
      'Marketing & discount coupon engine',
    ],
    cta: 'Start Teaching Now',
    gradient: 'from-emerald-500/10 to-emerald-500/5 border-emerald-500/20 text-emerald-500',
  },
  {
    name: 'Institutional ERP',
    icon: Building2,
    priceMonthly: 4999,
    priceYearly: 3999,
    description: 'LMS and full administrative dashboard for schools & colleges.',
    features: [
      'Full ERP dashboard for up to 5,000 students',
      'Student information system & student records',
      'Faculty timetable & classroom allocation scheduler',
      'Automatic fee collection tracking and invoicing',
      'Custom subdomain branding (e.g. yourschool.edneed.com)',
      'API integrations & dedicated account manager',
    ],
    cta: 'Contact Sales',
    gradient: 'from-amber-500/10 to-amber-500/5 border-amber-500/20 text-amber-500',
  },
];

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const handleSelectPlan = (plan: Plan) => {
    if (plan.name === 'Institutional ERP') {
      toast.success(`Thank you! Our institutional sales team will reach out to you shortly.`);
    } else {
      toast.success(`Subscribing to ${plan.name} (${billingPeriod}). Redirecting to checkout...`);
    }
  };

  return (
    <MainLayout>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600/5 via-violet-600/5 to-background pt-24 pb-12">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Pricing Plans</span>
          <h1 className="text-3xl lg:text-5xl font-heading font-bold mt-2 mb-4">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-muted-foreground text-sm mb-8">
            Choose the perfect plan to boost your learning path, build your teaching brand, or manage your institutional workflow.
          </p>

          {/* Billing Switcher */}
          <div className="inline-flex bg-muted rounded-full p-1 items-center gap-1">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-5 py-2 text-xs font-semibold rounded-full transition-all ${
                billingPeriod === 'monthly' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-5 py-2 text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 ${
                billingPeriod === 'yearly' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground'
              }`}
            >
              <span>Yearly</span>
              <Badge className="bg-emerald-500 text-white hover:bg-emerald-600 border-0 text-[9px] py-0 px-1.5">
                Save 20%
              </Badge>
            </button>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const price = billingPeriod === 'monthly' ? plan.priceMonthly : plan.priceYearly;
              return (
                <motion.div
                  key={plan.name}
                  whileHover={{ y: -5 }}
                  className={`bg-card border rounded-2xl p-6 flex flex-col justify-between hover:shadow-card-hover transition-all duration-300 relative ${
                    plan.popular ? 'border-primary shadow-glow/10' : 'border-border'
                  }`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 text-xs px-3 shadow-md">
                      Most Popular
                    </Badge>
                  )}

                  <div>
                    {/* Header */}
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-b ${plan.gradient} flex items-center justify-center`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading font-bold text-base text-foreground">{plan.name}</h3>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed mb-6 min-h-[36px]">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="mb-6">
                      {price === 0 ? (
                        <p className="text-3xl font-heading font-bold text-foreground">Free</p>
                      ) : (
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-heading font-bold text-foreground">₹{price}</span>
                          <span className="text-xs text-muted-foreground">/{billingPeriod === 'monthly' ? 'mo' : 'mo, billed annually'}</span>
                        </div>
                      )}
                    </div>

                    <hr className="border-border my-6" />

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex gap-2.5 items-start">
                          <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-muted-foreground leading-normal">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <Button
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full text-xs font-semibold shadow-sm ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0'
                        : 'bg-muted hover:bg-muted/80 text-foreground border border-border'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
