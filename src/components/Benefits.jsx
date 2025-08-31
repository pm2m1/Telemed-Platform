import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, Clock, Users, Smartphone, Globe, Award } from 'lucide-react'

const Benefits = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const benefits = [
    {
      icon: Shield,
      title: 'Ad-Free & Secure',
      description: 'Child-first design with privacy controls and no external ads. HIPAA compliant with bank-level encryption.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock access to healthcare professionals. No more waiting for office hours or scheduling conflicts.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Multi-Profile Support',
      description: 'Create personalized profiles for each family member. Individual health tracking and care plans.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Smartphone,
      title: 'Offline Access',
      description: 'Download favorite sessions and health records for access anywhere, even without internet connection.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Connect with healthcare professionals worldwide. Access to specialists regardless of your location.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'All doctors are board-certified and verified. Continuous quality monitoring and patient satisfaction tracking.',
      color: 'from-yellow-500 to-orange-500'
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
    <section id="benefits" className="section-padding bg-white">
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
            Built for{' '}
            <span className="text-gradient">Patients</span>,{' '}
            Loved by{' '}
            <span className="text-gradient">Families</span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Our platform is designed with patient experience at the core, offering features that 
            make healthcare accessible, convenient, and truly beneficial for everyone.
          </motion.p>
        </motion.div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="feature-card group relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
                
                {/* Hover Effect Line */}
                <div className={`w-0 h-1 bg-gradient-to-r ${benefit.color} mt-6 group-hover:w-full transition-all duration-300 rounded-full`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-8 lg:p-12 border border-primary-100">
            <div className="text-center mb-12">
              <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900 mb-4">
                Trusted by Millions Worldwide
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our platform has revolutionized healthcare delivery, making quality medical care 
                accessible to everyone, everywhere.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: '2M+', label: 'Active Patients', color: 'text-primary-600' },
                { number: '5M+', label: 'Consultations', color: 'text-secondary-600' },
                { number: '99.8%', label: 'Satisfaction Rate', color: 'text-green-600' },
                { number: '24/7', label: 'Availability', color: 'text-accent-600' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className={`text-3xl lg:text-4xl font-bold ${stat.color} mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Benefits

