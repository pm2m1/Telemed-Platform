import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote, Heart, ThumbsUp, Award } from 'lucide-react'

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Mother of 2',
      age: '35',
      rating: 5,
      quote: 'MediConnect has been a game-changer for our family. My kids can see pediatricians without leaving home, and the quality of care is exceptional. The platform is so easy to use!',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      condition: 'Pediatric Care',
      improvement: 'Reduced ER visits by 80%'
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer',
      age: '42',
      rating: 5,
      quote: 'As someone with a busy schedule, being able to consult with specialists at 2 AM when I had severe back pain was incredible. The doctor was professional and helped me immediately.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      condition: 'Chronic Pain Management',
      improvement: 'Pain reduced by 70%'
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Cardiologist',
      age: '38',
      rating: 5,
      quote: 'I\'ve been using MediConnect for over a year, and the quality of patient care is outstanding. The platform makes it easy to provide comprehensive care remotely.',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec0?w=150&h=150&fit=crop&crop=face',
      condition: 'Cardiology',
      improvement: 'Patient satisfaction: 98%'
    },
    {
      name: 'Robert Thompson',
      role: 'Retired Teacher',
      age: '68',
      rating: 5,
      quote: 'The convenience of getting medical care from my living room is amazing. My doctor is always available, and the follow-up care has been excellent.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      condition: 'General Health',
      improvement: 'Improved medication adherence'
    },
    {
      name: 'Lisa Park',
      role: 'Small Business Owner',
      age: '29',
      rating: 5,
      quote: 'I was skeptical about telemedicine at first, but MediConnect exceeded all my expectations. The doctors are knowledgeable, caring, and the platform is incredibly user-friendly.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      condition: 'Mental Health',
      improvement: 'Anxiety symptoms reduced by 60%'
    },
    {
      name: 'David Williams',
      role: 'IT Consultant',
      age: '45',
      rating: 5,
      quote: 'The AI-powered symptom checker helped me identify a serious condition early. The platform connected me with the right specialist within minutes. Truly life-saving technology.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      condition: 'Early Detection',
      improvement: 'Early diagnosis saved life'
    }
  ]

  const stats = [
    { number: '99.8%', label: 'Patient Satisfaction', icon: Heart, color: 'text-red-500' },
    { number: '2.3M+', label: 'Successful Consultations', icon: ThumbsUp, color: 'text-green-500' },
    { number: '4.9/5', label: 'Average Rating', icon: Star, color: 'text-yellow-500' },
    { number: '98%', label: 'Doctor Retention', icon: Award, color: 'text-blue-500' }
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
    <section className="section-padding bg-white">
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
            What{' '}
            <span className="text-gradient">Families Say</span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Real stories from real patients who have transformed their healthcare experience 
            with MediConnect. See how our platform is making a difference in lives every day.
          </motion.p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center p-6 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl border border-primary-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-4">
                <Quote className="w-8 h-8 text-primary-200" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </blockquote>

              {/* Patient Info */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}, {testimonial.age}</p>
                </div>
              </div>

              {/* Condition & Improvement */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Condition: <span className="font-medium text-gray-900">{testimonial.condition}</span></span>
                </div>
                <div className="mt-2 text-sm text-green-600 font-medium">
                  {testimonial.improvement}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Success Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 lg:p-12 text-white"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-semibold mb-4">
                Sarah's Story: A Mother's Relief
              </h3>
              <p className="text-lg opacity-90 mb-6 leading-relaxed">
                "When my 3-year-old had a high fever at 3 AM, I was terrified. MediConnect connected 
                us with a pediatrician within 2 minutes. The doctor was incredibly caring and helped 
                us through the crisis. We avoided an unnecessary ER visit and got proper care immediately."
              </p>
              <div className="space-y-3 mb-6">
                {[
                  'Emergency consultation in 2 minutes',
                  'Avoided unnecessary ER visit',
                  'Professional pediatric care',
                  'Peace of mind for parents'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span className="opacity-90">{benefit}</span>
                  </div>
                ))}
              </div>
              <button className="bg-white text-primary-600 font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
                Read Full Story
              </button>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-16 h-16 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Sarah Johnson</h4>
              <p className="opacity-90">Mother of 2, Premium Member</p>
              <div className="mt-4 flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-300 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-8 border border-primary-100">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Join Thousands of Satisfied Patients
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Experience the same level of care and convenience that our patients rave about. 
              Start your telemedicine journey today.
            </p>
            <button className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold py-3 px-8 rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Start Free Trial
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials

