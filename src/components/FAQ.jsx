import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronDown, ChevronUp, HelpCircle, Shield, Clock, Users, Smartphone } from 'lucide-react'

const FAQ = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'What ages is this platform suitable for?',
      answer: 'MediConnect is designed for patients of all ages, from newborns to seniors. We have specialized pediatric care for children, general care for adults, and geriatric specialists for seniors. Each age group gets tailored care and appropriate medical attention.',
      category: 'General',
      icon: Users
    },
    {
      question: 'How long are the consultation sessions?',
      answer: 'Consultation duration varies based on the type of care needed. Initial consultations typically last 15-20 minutes, follow-ups are 10-15 minutes, and emergency consultations can be as short as 5-10 minutes. Our doctors ensure you get comprehensive care within the allocated time.',
      category: 'Consultations',
      icon: Clock
    },
    {
      question: 'Is the platform safe and HIPAA compliant?',
      answer: 'Absolutely! MediConnect is fully HIPAA compliant and uses bank-level encryption (256-bit SSL) to protect your health information. We never share your data with third parties, and all communications are encrypted end-to-end. Your privacy and security are our top priorities.',
      category: 'Security',
      icon: Shield
    },
    {
      question: 'Can schools and businesses use MediConnect?',
      answer: 'Yes! We offer enterprise solutions for schools, businesses, and organizations. Our platform includes bulk licensing, administrative dashboards, and specialized features for workplace wellness programs. Contact our enterprise team for custom pricing and features.',
      category: 'Enterprise',
      icon: Users
    },
    {
      question: 'What devices can I use to access MediConnect?',
      answer: 'MediConnect works on all devices! You can access our platform on smartphones (iOS/Android), tablets, laptops, and desktop computers. We have native mobile apps for the best experience, plus a responsive web interface that works on any browser.',
      category: 'Technology',
      icon: Smartphone
    },
    {
      question: 'How quickly can I see a doctor?',
      answer: 'Most patients connect with a doctor within 2-5 minutes. For urgent care, we have priority queuing that can get you seen in under 2 minutes. Our AI-powered triage system ensures you\'re matched with the right specialist quickly and efficiently.',
      category: 'Access',
      icon: Clock
    },
    {
      question: 'What if I need a prescription or lab work?',
      answer: 'Our doctors can prescribe medications when appropriate and send them directly to your preferred pharmacy. For lab work, we can order tests and send you to nearby facilities. We also offer at-home testing kits for certain conditions.',
      category: 'Care',
      icon: Shield
    },
    {
      question: 'Is there a limit on how many times I can use the service?',
      answer: 'It depends on your plan. The free Starter plan includes 3 consultations per month. Premium and Family plans offer unlimited consultations. All plans include 24/7 access to our symptom checker and health resources.',
      category: 'Plans',
      icon: Users
    }
  ]

  const categories = ['All', 'General', 'Consultations', 'Security', 'Enterprise', 'Technology', 'Access', 'Care', 'Plans']
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredFAQs = activeCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory)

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
    <section id="faq" className="section-padding bg-white">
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
            Frequently Asked{' '}
            <span className="text-gradient">Questions</span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Get answers to the most common questions about our telemedicine platform. 
            Can't find what you're looking for? Contact our support team.
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="max-w-4xl mx-auto space-y-4"
        >
          {filteredFAQs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                      <faq.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {faq.question}
                      </h3>
                      <span className="text-sm text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp className="w-6 h-6 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-gray-100">
                      <p className="text-gray-600 leading-relaxed pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-8 lg:p-12 border border-primary-100">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900 mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Our support team is here to help 24/7. Get in touch with us for personalized assistance 
              and expert guidance on using our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold py-3 px-8 rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                Contact Support
              </button>
              <button className="border-2 border-primary-600 text-primary-600 font-semibold py-3 px-8 rounded-xl hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:scale-105">
                Live Chat
              </button>
            </div>
            <div className="mt-6 text-sm text-gray-500">
              <p>Average response time: <span className="font-semibold text-green-600">Under 2 minutes</span></p>
              <p>Available languages: English, Spanish, French, German, Mandarin</p>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { number: '24/7', label: 'Support Available' },
            { number: '<2min', label: 'Response Time' },
            { number: '5+', label: 'Languages' },
            { number: '99.9%', label: 'Uptime' }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="text-2xl font-bold text-primary-600 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ

