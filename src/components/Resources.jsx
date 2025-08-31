import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Download, Calendar, BookOpen, FileText, Video, Users } from 'lucide-react'

const Resources = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const resources = [
    {
      icon: Download,
      title: 'Patient Starter Kit',
      description: 'Complete guide to getting started with telemedicine, including setup instructions and best practices.',
      format: 'PDF',
      size: '2.4 MB',
      downloads: '15,234',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Calendar,
      title: '7-Day Health Plan',
      description: 'Structured weekly routine for maintaining good health habits and preventive care practices.',
      format: 'PDF',
      size: '1.8 MB',
      downloads: '12,567',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: BookOpen,
      title: 'Family Health Guide',
      description: 'Comprehensive resource for managing family health, from children to seniors.',
      format: 'PDF',
      size: '3.1 MB',
      downloads: '8,943',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Step-by-step guides for using all platform features and maximizing your telemedicine experience.',
      format: 'Video',
      size: '45 min',
      downloads: '22,156',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Users,
      title: 'Caregiver Resources',
      description: 'Specialized materials for family caregivers, including emergency protocols and daily care routines.',
      format: 'PDF',
      size: '2.7 MB',
      downloads: '6,789',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: FileText,
      title: 'Health Templates',
      description: 'Printable forms for tracking symptoms, medications, and health goals.',
      format: 'PDF',
      size: '1.2 MB',
      downloads: '18,432',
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
            Patient & Family{' '}
            <span className="text-gradient">Resource Hub</span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Access comprehensive guides, printable resources, and educational materials designed to 
            help you make the most of your telemedicine experience and maintain optimal health.
          </motion.p>
        </motion.div>

        {/* Resources Grid */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start space-x-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${resource.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <resource.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {resource.title}
                    </h3>
                    <div className="flex items-center space-x-3 text-sm text-gray-500">
                      <span className="bg-gray-100 px-2 py-1 rounded-full">{resource.format}</span>
                      <span>{resource.size}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {resource.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{resource.downloads} downloads</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>

                {/* Download Button */}
                <button className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-medium py-3 px-6 rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center space-x-2">
                  <Download className="w-5 h-5" />
                  <span>Download Now</span>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Resource */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-gray-100"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900 mb-4">
                Complete Telemedicine Masterclass
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Master the art of virtual healthcare with our comprehensive video course. Learn how to 
                prepare for consultations, communicate effectively with doctors, and manage your health 
                records like a pro.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  '45+ video lessons',
                  'Interactive exercises',
                  'Downloadable worksheets',
                  'Certificate of completion',
                  'Lifetime access'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <button className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                Enroll Now - Free
              </button>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Video className="w-12 h-12 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Video Course</h4>
                <p className="text-gray-600 mb-4">45+ comprehensive lessons</p>
                <div className="text-3xl font-bold text-primary-600">$0</div>
                <p className="text-sm text-gray-500">Limited time offer</p>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white text-sm font-bold animate-bounce">
                Free
              </div>
            </div>
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-semibold mb-4">
              Stay Updated with Health Tips
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Get weekly health insights, platform updates, and exclusive resources delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              />
              <button className="bg-white text-primary-600 font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
            <p className="text-sm opacity-75 mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Resources

