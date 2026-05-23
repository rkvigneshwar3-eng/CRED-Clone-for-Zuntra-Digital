import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Layout from './components/Layout'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Features from './pages/Features/Features'
import Design from './pages/Design/Design'
import Testimonials from './pages/Testimonials/Testimonials'
import SecurityPage from './pages/SecurityPage/SecurityPage'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="bg-black min-h-screen text-white">
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/design" element={<Design />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/security" element={<SecurityPage />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
