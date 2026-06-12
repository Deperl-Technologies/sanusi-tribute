import { motion } from 'framer-motion'

export default function WishBookCTA({ onOpen }) {
  return (
    <section style={{
      position:'relative', zIndex:1,
      padding:'var(--section-py) 0',
      borderTop:'1px solid rgba(200,151,42,0.08)',
    }}>
      <div className="section-wrap">
        <motion.div
          style={{
            maxWidth:580, margin:'0 auto', textAlign:'center',
            padding:'clamp(2.5rem,6vw,4rem) clamp(1.5rem,4vw,3rem)',
            background:'rgba(27,58,40,0.3)',
            border:'1px solid rgba(200,151,42,0.15)',
            borderRadius:'clamp(20px,3vw,28px)',
            backdropFilter:'blur(12px)',
          }}
          initial={{ opacity:0, y:40 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-60px' }}
          transition={{ duration:0.9, ease:[0.22,1,0.36,1] }}
        >
          {/* Icon */}
          <motion.div
            animate={{ y:[0,-7,0] }}
            transition={{ duration:3.2, repeat:Infinity, ease:'easeInOut' }}
            style={{ fontSize:'clamp(3rem,6vw,3.8rem)', marginBottom:'clamp(1.25rem,3vw,1.75rem)', lineHeight:1 }}
          >
            📖
          </motion.div>

          <p className="label" style={{ marginBottom:'clamp(0.75rem,2vw,1rem)' }}>
            The People Have Something to Say
          </p>

          <h2 style={{
            fontFamily:"'Playfair Display',serif",
            fontSize:'clamp(1.7rem,5vw,2.6rem)',
            fontWeight:800,
            color:'var(--cream)',
            lineHeight:1.2,
            marginBottom:'clamp(1rem,2.5vw,1.5rem)',
          }}>
            The Wish Book is Open
          </h2>

          <div className="gold-divider" style={{ marginBottom:'clamp(1rem,2.5vw,1.5rem)' }}/>

          <p style={{
            fontFamily:"'Playfair Display',serif",
            fontStyle:'italic',
            fontSize:'clamp(0.95rem,2vw,1.1rem)',
            color:'var(--parchment)',
            opacity:0.82,
            lineHeight:1.8,
            marginBottom:'clamp(2rem,4vw,2.75rem)',
          }}>
            The people who've watched you, learned from you,
            and been loved by you — they have something to say.
          </p>

          <motion.button className="cta-btn" onClick={onOpen}
            whileHover={{ scale:1.04, y:-2 }} whileTap={{ scale:0.97 }}
          >
            Open the Wish Book 📖
          </motion.button>

          <p style={{
            marginTop:'clamp(1rem,2vw,1.25rem)',
            fontSize:'clamp(0.7rem,1.5vw,0.78rem)',
            color:'var(--cream-dim)',
            opacity:0.5,
            fontFamily:"'DM Mono',monospace",
            letterSpacing:'0.08em',
          }}>
            Leave your prayers, your words, your love.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
