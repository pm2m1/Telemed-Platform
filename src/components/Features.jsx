import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Brain, Shield, Users, Clock, Heart, Zap } from 'lucide-react'

const Features = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Diagnostics',
      description: 'Advanced machine learning algorithms provide preliminary assessments and symptom analysis for faster care.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Secure & HIPAA Compliant',
      description: 'Bank-level encryption and strict privacy controls ensure your health data remains completely confidential.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Expert Medical Network',
      description: 'Connect with board-certified doctors, specialists, and healthcare professionals across all medical fields.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock access to healthcare professionals, emergency consultations, and medical guidance.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Heart,
      title: 'Personalized Care Plans',
      description: 'Customized treatment plans, medication management, and follow-up care tailored to your needs.',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Zap,
      title: 'Instant Connectivity',
      description: 'High-definition video calls with minimal latency, ensuring smooth and uninterrupted consultations.',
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
    <section id="features" className="section-padding bg-white">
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
            <span className="text-gradient">MediConnect</span>?
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            We combine cutting-edge technology with compassionate care to deliver a telemedicine 
            experience that's not just convenient, but truly transformative for your health journey.
          </motion.p>
        </motion.div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="feature-card group"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              
              {/* Hover Effect Line */}
              <div className={`w-0 h-1 bg-gradient-to-r ${feature.color} mt-6 group-hover:w-full transition-all duration-300 rounded-full`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 border border-primary-100">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Trusted by Millions
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join over 2 million patients who have experienced the future of healthcare. 
              Our platform has facilitated over 5 million successful consultations with a 
              99.8% satisfaction rate.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Board Certified Doctors</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features

