import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Destinations from './components/Destinations'
import About from './components/About'
import Quiz from './components/Quiz'
import Chatbot from './components/Chatbot'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'

export default function App() {
  const [bookingDest, setBookingDest] = useState(null)

  return (
    <div className="min-h-screen bg-dark-800">
      <Navbar />
      <Hero />
      <Destinations onBook={setBookingDest} />
      <Quiz onBook={setBookingDest} />
      <About />
      <Footer />
      <Chatbot />

      <AnimatePresence>
        {bookingDest && (
          <BookingForm
            destination={bookingDest}
            onClose={() => setBookingDest(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
