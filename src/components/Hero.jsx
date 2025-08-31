import React from 'react'
import { motion } from 'framer-motion'
import { HeartPulse, Video, Clock, Shield, Star, Play } from 'lucide-react'

const Hero = ({ onStartTrial }) => {
  const benefits = [
    { icon: HeartPulse, text: '24/7 Care Access', color: 'text-pink-500' },
    { icon: Video, text: 'HD Video Calls', color: 'text-orange-500' },
    { icon: Clock, text: 'Quick Response', color: 'text-blue-500' },
    { icon: Shield, text: 'Secure & Private', color: 'text-green-500' }
  ]

  const todaySessions = [
    { name: 'Cardiac Consultation', duration: '15 min', icon: HeartPulse },
    { name: 'General Checkup', duration: '20 min', icon: Video },
    { name: 'Follow-up Visit', duration: '10 min', icon: Clock }
  ]

  return (
    <section className="section-padding pt-32 lg:pt-40">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                Modern{' '}
                <span className="text-gradient">Telemedicine</span>{' '}
                Platform
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-gray-600 leading-relaxed"
              >
                Connect with healthcare professionals from anywhere. Secure video consultations, 
                health monitoring, and 24/7 care access. Built with cutting-edge technology 
                for your health and convenience.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={onStartTrial}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>Start Free Trial</span>
              </button>
              <button className="btn-outline flex items-center justify-center space-x-2">
                <Video className="w-5 h-5" />
                <span>Explore Services</span>
              </button>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.text}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  className="text-center"
                >
                  <div className={`mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2`}>
                    <benefit.icon className={`w-6 h-6 ${benefit.color}`} />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{benefit.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Today's Sessions */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -left-10 w-24 h-24 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-full opacity-20"
            />
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-accent-200 to-primary-200 rounded-full opacity-20"
            />

            {/* Main Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full -translate-y-16 translate-x-16 opacity-50" />
              
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <h3 className="text-xl font-semibold text-gray-800">Today's Available Sessions</h3>
                </div>

                <div className="space-y-4">
                  {todaySessions.map((session, index) => (
                    <motion.div
                      key={session.name}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                      className="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300"
                    >
                      <div className="health-icon">
                        <session.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800">{session.name}</h4>
                        <p className="text-sm text-gray-600">{session.duration}</p>
                      </div>
                      <button className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center hover:bg-primary-200 transition-colors">
                        <Play className="w-4 h-4 text-primary-600" />
                      </button>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Next available: 2:30 PM</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">4.9/5</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero

