import { motion } from 'framer-motion'
import { Check, Music2 } from 'lucide-react'
import AppleBadge from '../assets/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg'
import bhavIcon from '../assets/collective/bhav-app-icon.png'
import harmoniumIcon from '../assets/collective/harmonium-app-icon.png'
import harmoniumPreview from '../assets/collective/harmonium-keyboard.png'
import readScreen from '../assets/screenshots/Read.PNG'
import calendarScreen from '../assets/screenshots/Calendar.PNG'

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.65, ease: 'easeOut' as const } }
function AppStoreLink({ href, label }: { href: string; label: string }) { return <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="app-store-link"><img src={AppleBadge} alt="Download on the App Store" /></a> }

export default function Apps() {
  return <div className="collective-page compact-page apps-compact-page">
    <header className="compact-heading"><div><p className="eyebrow">The apps</p><h1>One intention. <em>More ways to practice.</em></h1></div><p>Two quiet companions, designed with the same warmth and attention.</p></header>
    <section className="compact-app-grid">
      <motion.article {...reveal} className="compact-app-card bhav-feature"><div className="compact-app-copy"><div className="compact-product-title"><img src={bhavIcon} alt="" className="product-icon" /><div><p className="product-kicker">Bhav</p><h2>A home for your daily practice.</h2></div></div><p>Scripture, reflection, the Vaishnava calendar, and daily japa in one calm, ad-free space.</p><ul className="feature-list"><li><Check size={16} /> Daily wisdom</li><li><Check size={16} /> Calendar & japa counter</li></ul><AppStoreLink href="https://apps.apple.com/us/app/bhav/id6737873463" label="Download Bhav on the App Store" /></div><div className="compact-phone-pair"><img src={readScreen} alt="Bhav daily reading screen" /><img src={calendarScreen} alt="Bhav calendar screen" /></div></motion.article>
      <motion.article {...reveal} className="compact-app-card harmonium-feature"><div className="compact-app-copy"><div className="compact-product-title"><img src={harmoniumIcon} alt="" className="product-icon" /><div><p className="product-kicker">Bhav Harmonium</p><h2>Find your Sa. Follow your melody.</h2></div></div><p>A responsive pocket harmonium for kirtan, personal practice, and finding your voice.</p><ul className="feature-list"><li><Music2 size={16} /> Expressive keyboard</li><li><Check size={16} /> Scale changer & coupler</li></ul><AppStoreLink href="https://apps.apple.com/us/app/bhav-harmonium/id6815304777" label="Download Bhav Harmonium on the App Store" /></div><div className="compact-harmonium"><img src={harmoniumPreview} alt="Bhav Harmonium playing interface" /></div></motion.article>
    </section>
  </div>
}
