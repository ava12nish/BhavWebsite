import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import counterFront from '../assets/collective/bhav-counter-front.png'
import counterAngle from '../assets/collective/bhav-counter-angle.png'

const photos = [
  { src: counterFront, view: 'front view' },
  { src: counterAngle, view: 'alternate view' },
]

export default function Counter() {
  const [index, setIndex] = useState(0)
  const photo = photos[index]

  function movePhoto(step: number) {
    setIndex(current => (current + step + photos.length) % photos.length)
  }

  return <div className="collective-page compact-page counter-compact-page">
    <section className="compact-counter"><motion.div initial={{ opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }} className="counter-gallery"><span className="coming-soon-badge">Coming soon</span><img className="counter-main-image" src={photo.src} alt={`Custom Bhav digital finger counter, ${photo.view}`} />
      <div className="counter-gallery-controls" role="group" aria-label="Product photos">
        <button type="button" aria-label="Previous photo" onClick={() => movePhoto(-1)}><ChevronLeft size={20} /></button>
        <span aria-live="polite">{index + 1} / {photos.length}</span>
        <button type="button" aria-label="Next photo" onClick={() => movePhoto(1)}><ChevronRight size={20} /></button>
      </div></motion.div><motion.div initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .1 }} className="counter-copy"><p className="eyebrow">A physical companion · small-batch release</p><h1>The Bhav<br /><em>Finger Counter.</em></h1><p>A custom Bhav-branded digital counter for japa—lightweight, discreet, and easy to carry through the day.</p><div className="counter-details"><div><strong>Simple by design</strong><span>One button, a clear display, and an adjustable finger loop.</span></div><div><strong>Made for daily practice</strong><span>A tactile companion when you want to keep your phone put away.</span></div></div><div className="local-note"><MapPin size={20} /><div><strong>Personal local delivery</strong><span>Friends & family in the New Jersey area</span></div></div><button type="button" disabled className="disabled-buy">Available soon</button><p className="fine-print">Pricing and ordering details will be shared when the first small batch is ready.</p></motion.div></section>
  </div>
}
