import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router'
import { useDocumentMeta } from './hooks'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Home from './pages/Home'
import Products from './pages/Products'
import { About, Process, Certifications } from './pages/Company'
import Contact from './pages/Contact'
import './index.css'
import './home.css'
import './catalog.css'
import './company.css'

function App() {
  useDocumentMeta()
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/process" element={<Process />} />
          <Route path="/about" element={<About />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <div className="not-found">
                <span className="eyebrow">404</span>
                <h1>Page not found</h1>
                <div className="actions">
                  <Link className="btn gold" to="/">
                    Return Home
                  </Link>
                  <Link className="btn outline" to="/products">
                    Explore Stones
                  </Link>
                </div>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
