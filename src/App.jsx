import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Services from './components/Services'
import Benefits from './components/Benefits'
import Comparison from './components/Comparison'
import Pricing from './components/Pricing'
import Resources from './components/Resources'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import TrialForm from './components/TrialForm'

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  const openForm = () => setIsFormOpen(true)
  const closeForm = () => setIsFormOpen(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header onStartTrial={openForm} />
      
      <main>
        <Hero onStartTrial={openForm} />
        <Features />
        <Services />
        <Benefits />
        <Comparison />
        <Pricing onStartTrial={openForm} />
        <Resources />
        <Testimonials />
        <FAQ />
        <CTA onStartTrial={openForm} />
      </main>
      
      <Footer />
      
      {/* Trial Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <TrialForm onClose={closeForm} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App

