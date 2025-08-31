import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check, Star, Users, Shield, Clock, HeartPulse } from 'lucide-react'

const Pricing = ({ onStartTrial }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [billingCycle, setBillingCycle] = useState('monthly')

  const plans = [
    {
      name: 'Starter',
      subtitle: 'Perfect for new users',
      price: billingCycle === 'monthly' ? '$0' : '$0',
      originalPrice: null,
      description: 'Get started with basic telemedicine features',
      features: [
        '3 video consultations per month',
        'Basic health records',
        'Email support',
        'Mobile app access',
        'Standard security'
      ],
      buttonText: 'Get Started',
      popular: false,
      color: 'from-gray-500 to-gray-600'
    },
    {
      name: 'Premium',
      subtitle: 'Most popular choice',
      price: billingCycle === 'monthly' ? '$29' : '$290',
      originalPrice: billingCycle === 'monthly' ? '$39' : '$390',
      description: 'Unlimited access to all features',
      features: [
        'Unlimited video consultations',
        'Priority doctor matching',
        '24/7 support',
        'Advanced health analytics',
        'Family profiles (up to 4)',
        'Offline access',
        'Prescription management'
      ],
      buttonText: 'Start Free Trial',
      popular: true,
      color: 'from-primary-500 to-secondary-500'
    },
    {
      name: 'Family',
      subtitle: 'For multiple family members',
      price: billingCycle === 'monthly' ? '$49' : '$490',
      originalPrice: billingCycle === 'monthly' ? '$59' : '$590',
      description: 'Complete healthcare for the whole family',
      features: [
        'All Premium features',
        'Up to 6 family members',
        'Individual health tracking',
        'Family health insights',
        'Pediatric specialists',
        'Emergency care access',
        'Health coaching sessions'
      ],
      buttonText: 'Start Free Trial',
      popular: false,
      color: 'from-accent-500 to-pink-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Choose Your{' '}
            <span className="text-gradient">Healthcare Plan</span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8"
          >
            Start free, upgrade anytime. No hidden charges, no long-term commitments. 
            Choose the plan that best fits your healthcare needs.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            variants={itemVariants}
            className="inline-flex bg-gray-100 rounded-xl p-1 mb-8"
          >
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                billingCycle === 'yearly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-900 hover:text-gray-600'
              }`}
            >
              Yearly
              <span className="ml-2 text-sm text-green-600 font-medium">Save 20%</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid lg:grid-cols-3 gap-8 mb-16"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative bg-white rounded-3xl shadow-xl border-2 overflow-hidden ${
                plan.popular ? 'border-primary-500 scale-105' : 'border-gray-100'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-bl-xl text-sm font-medium">
                  <Star className="w-4 h-4 inline mr-1" />
                  Most Popular
                </div>
              )}

              <div className="p-8">
                {/* Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.subtitle}</p>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    {billingCycle === 'monthly' ? (
                      <span className="text-gray-600">/month</span>
                    ) : (
                      <span className="text-gray-600">/year</span>
                    )}
                  </div>
                  {plan.originalPrice && (
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-lg text-gray-500 line-through">{plan.originalPrice}</span>
                      <span className="text-sm text-green-600 font-medium">Save 20%</span>
                    </div>
                  )}
                  <p className="text-sm text-gray-600 mt-2">{plan.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={plan.name === 'Starter' ? undefined : onStartTrial}
                  className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white hover:from-primary-700 hover:to-secondary-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-8 border border-primary-100">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              All Plans Include
            </h3>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                { icon: Shield, title: 'HIPAA Compliant', desc: 'Bank-level security' },
                { icon: Clock, title: '24/7 Support', desc: 'Always here to help' },
                { icon: Users, title: 'Expert Doctors', desc: 'Board-certified specialists' }
              ].map((item, index) => (
                <div key={item.title} className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-6">
              * Free trial available for Premium and Family plans. Cancel anytime.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing

