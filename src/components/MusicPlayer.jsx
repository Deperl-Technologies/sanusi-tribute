import { motion, AnimatePresence } from 'framer-motion'

export default function MusicPlayer({ playing, currentTrack, onToggle, tracks, celebrantTrack }) {
  if (!currentTrack) return null

  const isCelebrant = currentTrack === celebrantTrack
  const trackNum    = tracks.indexOf(currentTrack) + 1
  const trackName   = isCelebrant ? '🎂 Special Birthday Track' : `🎵 Track ${trackNum}`

  const handleDownload = () => {
    const a = document.createElement('a')
    a.href = currentTrack
    a.download = (isCelebrant ? 'Birthday-Special' : `Track-${trackNum}`) + '.mp3'
    a.click()
  }

  return (
    <AnimatePresence>
      <motion.div className="music-bar"
        style={{ position:'fixed', bottom:'clamp(1rem,3vw,1.5rem)', left:'50%', transform:'translateX(-50%)', zIndex:50 }}
        initial={{ opacity:0, y:60 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:60 }}
        transition={{ duration:0.5 }}
      >
        <div style={{
          display:'flex', alignItems:'center', gap:'clamp(0.65rem,2vw,1rem)',
          padding:'clamp(0.75rem,2vw,1rem) clamp(1rem,2.5vw,1.25rem)',
          borderRadius:999,
          background:'rgba(8,24,14,0.96)',
          border:'1px solid rgba(200,151,42,0.32)',
          backdropFilter:'blur(20px)',
          boxShadow:'0 8px 32px rgba(0,0,0,0.55), 0 0 0 1px rgba(200,151,42,0.08)',
        }}>
          {/* Waveform */}
          <div style={{ display:'flex', alignItems:'flex-end', gap:2.5, height:22, flexShrink:0 }}>
            {[0.4,0.85,0.55,1,0.45,0.9,0.3].map((h,i)=>(
              <motion.div key={i} style={{ width:3, borderRadius:2, background:'var(--worn-gold)', transformOrigin:'bottom' }}
                animate={playing
                  ? { scaleY:[h,0.15,h*1.1,0.2,h], height:22*h }
                  : { scaleY:0.25, height:22*h }
                }
                transition={{ duration:0.7+i*0.08, repeat:playing?Infinity:0, ease:'easeInOut' }}
              />
            ))}
          </div>

          {/* Info */}
          <div style={{ flex:1, minWidth:0 }}>
            <p style={{ fontFamily:"'DM Mono',monospace", fontSize:'clamp(0.68rem,1.5vw,0.75rem)', color:'var(--worn-gold)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
              {trackName}
            </p>
            <p style={{ fontSize:'clamp(0.65rem,1.4vw,0.7rem)', color:'var(--cream-dim)', opacity:0.6, marginTop:2 }}>
              {playing ? 'Now playing' : 'Paused'}
            </p>
          </div>

          {/* Play/Pause */}
          <button onClick={onToggle}
            style={{
              flexShrink:0, width:36, height:36, borderRadius:'50%',
              background:'var(--worn-gold)', color:'#0A1F14',
              fontSize:'0.85rem', cursor:'pointer',
              display:'flex', alignItems:'center', justifyContent:'center',
              transition:'transform 0.2s',
            }}
            onMouseEnter={e=>e.target.style.transform='scale(1.1)'}
            onMouseLeave={e=>e.target.style.transform='scale(1)'}
            aria-label={playing?'Pause':'Play'}
          >{playing?'⏸':'▶'}</button>

          {/* Download */}
          <button onClick={handleDownload}
            style={{
              flexShrink:0, width:32, height:32, borderRadius:'50%',
              background:'rgba(200,151,42,0.12)', border:'1px solid rgba(200,151,42,0.28)',
              color:'var(--worn-gold)', fontSize:'0.8rem', cursor:'pointer',
              display:'flex', alignItems:'center', justifyContent:'center',
              transition:'background 0.2s',
            }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(200,151,42,0.25)'}
            onMouseLeave={e=>e.currentTarget.style.background='rgba(200,151,42,0.12)'}
            aria-label="Download track" title="Download this track"
          >⬇</button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
