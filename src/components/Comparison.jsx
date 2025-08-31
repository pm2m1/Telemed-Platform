import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check, X, Star, Shield, Clock, Users, Globe } from 'lucide-react'

const Comparison = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const comparisonData = [
    {
      feature: 'AI-Powered Diagnostics',
      mediConnect: true,
      others: false,
      description: 'Advanced machine learning for preliminary assessments'
    },
    {
      feature: 'HIPAA Compliant Security',
      mediConnect: true,
      others: false,
      description: 'Bank-level encryption and strict privacy controls'
    },
    {
      feature: '24/7 Doctor Availability',
      mediConnect: true,
      others: false,
      description: 'Round-the-clock access to healthcare professionals'
    },
    {
      feature: 'Global Specialist Network',
      mediConnect: true,
      others: false,
      description: 'Access to specialists worldwide'
    },
    {
      feature: 'Multi-Profile Support',
      mediConnect: true,
      others: false,
      description: 'Individual profiles for each family member'
    },
    {
      feature: 'Offline Access',
      mediConnect: true,
      others: false,
      description: 'Download content for offline use'
    },
    {
      feature: 'Instant Video Calls',
      mediConnect: true,
      others: true,
      description: 'High-quality video consultations'
    },
    {
      feature: 'Basic Health Records',
      mediConnect: true,
      others: true,
      description: 'Store and manage health information'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section className="section-padding gradient-bg">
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
            Why Choose{' '}
            <span className="text-gradient">MediConnect</span>{' '}
            Over Others?
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            See how our platform stands out from the competition with cutting-edge features, 
            superior security, and unmatched patient care experience.
          </motion.p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
        >
          {/* Table Header */}
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white p-6 lg:p-8">
            <div className="grid grid-cols-3 gap-6 items-center">
              <div className="text-left">
                <h3 className="text-lg font-semibold">Features</h3>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-300" />
                  <span className="font-semibold">MediConnect</span>
                </div>
                <p className="text-sm opacity-90">Premium Platform</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Users className="w-5 h-5" />
                  <span className="font-semibold">Other Apps</span>
                </div>
                <p className="text-sm opacity-90">Basic Features</p>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {comparisonData.map((item, index) => (
              <motion.div
                key={item.feature}
                variants={itemVariants}
                className="grid grid-cols-3 gap-6 p-6 lg:p-8 hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{item.feature}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
                
                <div className="text-center">
                  {item.mediConnect ? (
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-green-100 rounded-full">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-red-100 rounded-full">
                      <X className="w-5 h-5 text-red-600" />
                    </div>
                  )}
                </div>
                
                <div className="text-center">
                  {item.others ? (
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-green-100 rounded-full">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-red-100 rounded-full">
                      <X className="w-5 h-5 text-red-600" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: Shield,
              title: 'Unmatched Security',
              description: 'Bank-level encryption and HIPAA compliance that goes beyond industry standards.',
              color: 'from-green-500 to-emerald-500'
            },
            {
              icon: Clock,
              title: 'Always Available',
              description: '24/7 access to healthcare professionals with average response times under 2 minutes.',
              color: 'from-blue-500 to-cyan-500'
            },
            {
              icon: Globe,
              title: 'Global Reach',
              description: 'Connect with specialists worldwide, breaking down geographical barriers to quality care.',
              color: 'from-purple-500 to-pink-500'
            }
          ].map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h4>
              <p className="text-sm text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-semibold mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join millions of patients who have already discovered why MediConnect is the 
              leading choice for modern telemedicine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-xl hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-xl hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105">
                View Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Comparison

