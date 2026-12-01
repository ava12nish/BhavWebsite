import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import Home from "./pages/Home"
import Apps from "./pages/Apps"
import Counter from "./pages/Counter"
import About from "./pages/About"
import Download from "./pages/Download"
import Contact from "./pages/Contact"
import { Footer } from './components/Footer'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/calendar" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/download" element={<Download />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}
