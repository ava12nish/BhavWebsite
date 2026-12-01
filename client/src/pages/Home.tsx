import { motion } from 'framer-motion'
import { ArrowUpRight, Music2, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import bhavIcon from '../assets/collective/bhav-app-icon.png'
import harmoniumIcon from '../assets/collective/harmonium-app-icon.png'
import counterImage from '../assets/collective/bhav-counter-front.png'

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.65, ease: 'easeOut' as const } }

export default function Home() {
  return (
    <div className="collective-page">
      <section className="collective-hero">
        <div className="collective-orbit orbit-one" /><div className="collective-orbit orbit-two" />
        <motion.div {...reveal} className="collective-hero-copy">
          <p className="eyebrow"><Sparkles size={14} /> The Bhav Collective</p>
          <h1>Tools for a life<br /><em>of devotion.</em></h1>
          <p className="hero-subtitle">Thoughtful apps and simple objects made to bring presence, music, and sacred rhythm into everyday practice.</p>
          <div className="hero-actions"><Link to="/apps" className="primary-button">Explore the apps <ArrowUpRight size={17} /></Link><Link to="/counter" className="text-link">Meet the finger counter</Link></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .15 }} className="hero-still-life">
          <div className="hero-product hero-counter"><img src={counterImage} alt="Bhav digital finger counter" /></div>
          <div className="hero-app-icon hero-icon-bhav"><img src={bhavIcon} alt="Bhav app icon" /></div>
          <div className="hero-app-icon hero-icon-harmonium"><img src={harmoniumIcon} alt="Bhav Harmonium app icon" /></div>
          <span className="hand-note">one intention,<br />many forms</span>
        </motion.div>
      </section>

      <section className="collective-intro">
        <p>Made in New Jersey · shared with friends, family, and fellow practitioners</p>
        <h2>Bhav began as a home for daily practice. Now it is growing into a small family of things that help you read, play, count, and return to what matters.</h2>
      </section>

      <section className="home-paths">
        <Link to="/apps" className="home-path home-path-apps"><div><Music2 size={22} /><p>The apps</p><h2>Bhav & Bhav Harmonium</h2><span>See both apps <ArrowUpRight size={16} /></span></div><div className="path-icons"><img src={bhavIcon} alt="" /><img src={harmoniumIcon} alt="" /></div></Link>
        <Link to="/counter" className="home-path home-path-counter"><div><p>Physical companion</p><h2>Bhav Finger Counter</h2><span>Preview the counter <ArrowUpRight size={16} /></span></div><img src={counterImage} alt="Bhav Finger Counter" /></Link>
      </section>
    </div>
  )
}
