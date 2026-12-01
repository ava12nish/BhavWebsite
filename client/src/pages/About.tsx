import { motion } from 'framer-motion'
import { Heart, Instagram, Mail, Sparkles } from 'lucide-react'
import SuvratAbout from '../assets/suvrat_about.png'
import AvanishAbout from '../assets/avanish_about.png'
import DamodarAbout from '../assets/damodar_about_2.png'
import bhavIcon from '../assets/collective/bhav-app-icon.png'
import harmoniumIcon from '../assets/collective/harmonium-app-icon.png'

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: .65, ease: 'easeOut' as const } }

const team = [
  { name: 'Avanish Samala', role: 'Founder', email: 'avanishsamala@gmail.com', instagram: 'ava12nish', image: AvanishAbout, bio: 'Shapes the vision, products, and experience of the Bhav Collective.' },
  { name: 'Damodar Kamani', role: 'Engineering', email: 'damodarkamani@gmail.com', instagram: 'dam_kamani', image: DamodarAbout, bio: 'Builds the technical foundation that brings each Bhav product to life.' },
  { name: 'Suvrat Agrawal', role: 'Marketing', email: 'suvrat.agrawal@gmail.com', instagram: 'suvrat2108', image: SuvratAbout, bio: 'Helps the collective reach the people and communities it is made for.' },
]

export default function About() {
  return <div className="collective-page compact-page story-compact-page">
    <main className="story-dashboard">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="story-compact-intro"><p className="eyebrow"><Sparkles size={14} /> Our story</p><h1>Devotion belongs<br /><em>in everyday life.</em></h1><p>Bhav is a small, independent collection of digital and physical tools made to support spiritual practice with beauty, simplicity, and care.</p><div className="story-mini-icons"><img src={bhavIcon} alt="Bhav app icon" /><img src={harmoniumIcon} alt="Bhav Harmonium app icon" /></div></motion.section>
      <motion.section {...reveal} className="compact-mission"><Heart size={21} /><p className="eyebrow">Our mission</p><h2>To make thoughtful tools that help devotional practice feel more present, personal, and natural in everyday life.</h2><p>Bhav began with scripture, reflection, the Vaishnava calendar, and japa. Harmonium brought music into the family; the finger counter brings that intention into a simple physical object.</p><div className="compact-values"><span><strong>Practice first</strong>Useful before anything else.</span><span><strong>Quiet by design</strong>Warm, focused, and calm.</span><span><strong>Made personally</strong>Built for our community.</span></div></motion.section>
      <section className="compact-team"><div className="compact-team-heading"><p className="eyebrow">The people behind Bhav</p><h2>A small team, building with care.</h2></div><div className="compact-team-list">{team.map((person, index) => <motion.article key={person.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 + index * .07 }}><img src={person.image} alt={person.name} /><div><p>{person.role}</p><h3>{person.name}</h3><div className="team-links"><a href={`mailto:${person.email}`} aria-label={`Email ${person.name}`}><Mail size={14} /></a><a href={`https://instagram.com/${person.instagram}`} target="_blank" rel="noreferrer" aria-label={`${person.name} on Instagram`}><Instagram size={14} /></a></div></div></motion.article>)}</div></section>
    </main>
  </div>
}
