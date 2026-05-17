import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Gallery from '../components/Gallery'
import Process from '../components/Process'
import CTA from '../components/CTA'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'
import QuoteModal from '../components/QuoteModal'

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)

  return (
    <>
      <Navbar onBook={() => setBookingOpen(true)} onQuote={() => setQuoteOpen(true)} />
      <Hero onBook={() => setBookingOpen(true)} onQuote={() => setQuoteOpen(true)} />
      <Services onBook={() => setBookingOpen(true)} />
      <Gallery />
      <Process />
      <CTA onBook={() => setBookingOpen(true)} onQuote={() => setQuoteOpen(true)} />
      <Footer />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  )
}
