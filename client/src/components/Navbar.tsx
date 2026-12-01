import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '../components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "../components/ui/sheet"

const navItems = [
  { name: 'Apps', path: '/apps' },
  { name: 'Finger Counter', path: '/counter' },
  { name: 'Our Story', path: '/about' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 w-full px-5 sm:px-8 py-4 backdrop-blur-xl bg-[#F8F4EC]/90 border-b border-[#2b251e]/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="cursor-pointer hover:opacity-75 transition-opacity flex flex-col leading-none"
          >
            <span className="text-[25px] font-marcellus text-[#241f19]">Bhav</span>
            <span className="text-[8px] uppercase tracking-[.28em] text-[#8d5b32] mt-1">The Collective</span>
          </motion.div>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex space-x-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link 
                to={item.path} 
                className={`px-4 py-2 rounded-full transition-all duration-300 text-[13px] font-medium ${
                  location.pathname === item.path
                    ? 'bg-[#a95720]/10 text-[#8f4619]'
                    : 'text-[#60584f] hover:bg-white/60 hover:text-[#241f19]'
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost" 
              size="icon"
              className="md:hidden hover:bg-white/70"
            >
              <Menu className="h-6 w-6 text-foreground" />
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-background border-l border-border/40 pt-16 px-6">
            <div className="absolute right-4 top-4">
              <SheetClose asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="hover:bg-muted"
                >
                  <X className="h-6 w-6 text-foreground" />
                </Button>
              </SheetClose>
            </div>
            <nav className="mt-8">
              <ul className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`block rounded-xl px-4 py-3 text-lg font-marcellus transition-all ${
                        location.pathname === item.path
                          ? 'bg-primary/10 text-primary font-semibold'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
