import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-[#201d19] text-[#f8f4ec] py-10 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between sm:flex-row gap-4">
        <div className="flex items-center space-x-2">
          <span className="text-muted-foreground text-sm font-marcellus">
            © {currentYear} The Bhav Collective.
          </span>
        </div>
        <div>
          <nav className="flex space-x-6 text-sm font-marcellus">
            <Link to="/privacy-policy" className="text-[#b9b0a5] hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-[#b9b0a5] hover:text-white transition-colors">
              Terms of Service
            </Link>
            <a href="https://www.avanishsamala.com/" target="_blank" rel="noopener noreferrer" className="text-[#b9b0a5] hover:text-white transition-colors">
              Developer Website
            </a>
          </nav>
        </div>
      </div>
    </motion.footer>
  )
}
