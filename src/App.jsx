import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Contact from './pages/Contact'
import Career from './pages/Career'
import CareerApply from './pages/CareerApply'
import Quote from './pages/Quote'
import Offer from './pages/Offer'
import PrivacyPolicy from './pages/PrivacyPolicy'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-emerald focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <div className="min-h-screen bg-paper">
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Services />} />
            <Route path="/service/:slug" element={<ServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career/career-openings" element={<Career />} />
            <Route path="/career/apply" element={<CareerApply />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/offer" element={<Offer />} />
            <Route path="/quote" element={<Quote formKey="general" />} />
            <Route path="/searcharbitragesquote" element={<Quote formKey="search" />} />
            <Route path="/socialmediamarketingquote" element={<Quote formKey="social" />} />
            <Route path="/monetisationquote" element={<Quote formKey="monetisation" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
