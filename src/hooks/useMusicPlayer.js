// Music player hook — auto-plays on wish send, shuffles tracks
import { useState, useRef, useCallback } from 'react'

// 🎵 MUSIC FILE PATHS
// Drop your composed music files into /public/music/
// and rename them to match these paths exactly

const REGULAR_TRACKS = [
  '/music/track1.mp3',
  '/music/track2.mp3',
  '/music/track3.mp3',
]

const CELEBRANT_TRACK = '/music/celebrant-special.mp3'

export function useMusicPlayer() {
  const audioRef        = useRef(null)
  const [playing, setPlaying]           = useState(false)
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isCelebrant, setIsCelebrant]   = useState(false)
  const trackIndexRef   = useRef(0)

  const stopCurrent = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setPlaying(false)
  }, [])

  const playTrack = useCallback((src) => {
    stopCurrent()
    const audio = new Audio(src)
    audioRef.current = audio
    setCurrentTrack(src)
    setPlaying(true)

    audio.play().catch(err => {
      // Autoplay blocked — user needs to interact first
      console.warn('Autoplay blocked:', err)
      setPlaying(false)
    })

    audio.addEventListener('ended', () => {
      // Shuffle to next track (regular only)
      if (!isCelebrant) {
        const next = (trackIndexRef.current + 1) % REGULAR_TRACKS.length
        trackIndexRef.current = next
        playTrack(REGULAR_TRACKS[next])
      } else {
        setPlaying(false)
      }
    })
  }, [stopCurrent, isCelebrant])

  // Called when a regular wish is sent
  const playOnWish = useCallback(() => {
    setIsCelebrant(false)
    const idx = Math.floor(Math.random() * REGULAR_TRACKS.length)
    trackIndexRef.current = idx
    playTrack(REGULAR_TRACKS[idx])
  }, [playTrack])

  // Called when celebrant trigger fires
  const playCelebrantTrack = useCallback(() => {
    setIsCelebrant(true)
    playTrack(CELEBRANT_TRACK)
  }, [playTrack])

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.play()
      setPlaying(true)
    }
  }, [playing])

  return {
    playing,
    currentTrack,
    playOnWish,
    playCelebrantTrack,
    togglePlay,
    stopCurrent,
    REGULAR_TRACKS,
    CELEBRANT_TRACK,
  }
}
