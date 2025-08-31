import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HeartPulse, Play, Download, ArrowRight, Star, Shield, Clock } from 'lucide-react'

const CTA = ({ onStartTrial }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const features = [
    { icon: Shield, text: 'HIPAA Compliant', color: 'text-green-500' },
    { icon: Clock, text: '24/7 Available', color: 'text-blue-500' },
    { icon: Star, text: '4.9/5 Rating', color: 'text-yellow-500' }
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
    <section className="section-padding bg-gradient-to-br from-primary-600 to-secondary-600 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-float" />
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-white rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center text-white"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <HeartPulse className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Start Your{' '}
              <span className="text-yellow-300">Healthcare Journey</span>{' '}
              Today
            </h2>
            <p className="text-xl lg:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed mb-8">
              Join millions of patients who have transformed their healthcare experience. 
              Get started with your free trial and discover the future of medical care.
            </p>
          </motion.div>

          {/* Feature Highlights */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-6 mb-12"
          >
            {features.map((feature, index) => (
              <div key={feature.text} className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <feature.icon className={`w-5 h-5 ${feature.color}`} />
                <span className="font-medium">{feature.text}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
          >
            <button
              onClick={onStartTrial}
              className="bg-white text-primary-600 font-bold py-4 px-8 rounded-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center space-x-3 text-lg"
            >
              <Play className="w-6 h-6" />
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white font-bold py-4 px-8 rounded-2xl hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3 text-lg">
              <Download className="w-6 h-6" />
              <span>Download App</span>
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { number: '2M+', label: 'Active Patients' },
              { number: '5M+', label: 'Consultations' },
              { number: '99.8%', label: 'Satisfaction' },
              { number: '24/7', label: 'Availability' }
            ].map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  Ready to Experience the Future of Healthcare?
                </h3>
                <p className="text-lg opacity-90 mb-6 leading-relaxed">
                  Don't wait for office hours or travel long distances. Get professional medical care 
                  from the comfort of your home, 24/7. Your health shouldn't wait.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    'No long-term commitments',
                    'Cancel anytime',
                    'All major insurance accepted',
                    'Family plans available'
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-300 rounded-full" />
                      <span className="opacity-90">{benefit}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={onStartTrial}
                  className="bg-yellow-400 text-gray-900 font-bold py-4 px-8 rounded-xl hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center space-x-3"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              
              <div className="text-center">
                <div className="bg-white/20 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <HeartPulse className="w-16 h-16 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-4">Limited Time Offer</h4>
                  <div className="text-4xl font-bold text-yellow-300 mb-2">Free Trial</div>
                  <p className="text-white opacity-90 mb-6">No credit card required</p>
                  <div className="space-y-2 text-sm text-white opacity-80">
                    <p>✓ 7-day free trial</p>
                    <p>✓ Full access to all features</p>
                    <p>✓ Cancel anytime</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Final Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="mt-12 text-center"
        >
          <p className="text-white opacity-75 text-lg">
            Join the healthcare revolution. Start your free trial today and experience 
            the difference that modern telemedicine can make in your life.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA

