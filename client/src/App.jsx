import './App.css'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import Aboutus from './Pages/Aboutus'
import BlogDetails from './Pages/Blog/BlogDetail'
import BlogList from './Pages/Blog/Bloglist'
import CommitmentSection from './Pages/CommitmentSection'
import ExhibitionDetails from './Pages/Exhibition/ExhibitionDetail'
import ExhibitionList from './Pages/Exhibition/ExhibitionList'
import HealthAwareness from './Pages/HealthAwareness'
import Hero from './Pages/Hero'
import { OurServices } from './Pages/OurServices'
import StatsSection from './Pages/StatsSection'
import TestimonialsSlider from './Pages/Testimonials'
import WhyChooseUs from './Pages/WhyChooseUs'
import { FaWhatsapp } from 'react-icons/fa'

import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import ScrollToTop from './Components/ScrollToTop' // ← add this
import Contact from './Pages/ContactModel'

function HomePage() {
  return (
    <>
      <Hero />
      <CommitmentSection />
      <StatsSection />
      <HealthAwareness />
      <WhyChooseUs />
      <TestimonialsSlider />
    </>
  )
}

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* ← makes every navigation start at top */}
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/aboutus" element={<Aboutus/>} />
        <Route path="/services" element={<OurServices/>} />
        <Route path="/exhibitions" element={<ExhibitionList/>} />
        <Route path="/exhibitions/:slug" element={<ExhibitionDetails/>} />
        <Route path="/blogs" element={<BlogList/>} />
        <Route path="/blog/:slug" element={<BlogDetails/>} />
        <Route path="/contactus" element={<Contact/>} />

        {/* Add more routes here as needed */}
      </Routes>

      <Footer />

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/YOUR_PHONE_NUMBER" 
        className="fixed bottom-6 left-6 bg-green-500 text-white p-4 rounded-full shadow-lg z-50 animate-pulse hover:bg-green-600 transition-colors duration-300"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
    </Router>
  )
}

export default App
