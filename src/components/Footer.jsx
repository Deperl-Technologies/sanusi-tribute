import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{
      position:'relative', zIndex:1,
      padding:'clamp(2rem,5vw,3.5rem) clamp(1.25rem,5vw,3rem)',
      textAlign:'center',
      borderTop:'1px solid rgba(200,151,42,0.08)',
    }}>
      <motion.div
        initial={{ opacity:0 }} whileInView={{ opacity:1 }}
        viewport={{ once:true }} transition={{ duration:1 }}
      >
        <div className="gold-divider" style={{ marginBottom:'clamp(1.25rem,3vw,2rem)' }}/>
        <p style={{
          fontFamily:"'DM Mono',monospace",
          fontSize:'clamp(0.68rem,1.4vw,0.75rem)',
          color:'var(--cream-dim)', opacity:0.35,
          letterSpacing:'0.12em', marginBottom:'0.6rem',
        }}>
          June 12, 2025 — A Life Celebrated
        </p>
        <p style={{
          fontSize:'clamp(0.82rem,1.8vw,0.92rem)',
          color:'var(--cream-dim)', opacity:0.55,
        }}>
          Built with ❤️ by{' '}
          <a href="https://portfoliozone.vercel.app" target="_blank" rel="noopener noreferrer"
            style={{ color:'var(--worn-gold)', textDecoration:'none', opacity:0.8 }}
          >Adeperl Innovations 🍁</a>
        </p>
      </motion.div>
    </footer>
  )
}
