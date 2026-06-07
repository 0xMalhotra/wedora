"use client";
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(true)
  const audioRef = useRef(null)
  const playAttempted = useRef(false)

  useEffect(() => {
    // Initialize audio with the user's music file
    audioRef.current = new Audio('/music/din-shagna-da-lyrical-video-phillauri-anushka-sharma-diljit-dosanjh-jasle_bC8DsWuD.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.5
    
    const handleFirstInteraction = () => {
      if (!playAttempted.current && audioRef.current) {
        audioRef.current.play()
          .then(() => {
            playAttempted.current = true
            setIsPlaying(true)
          })
          .catch(err => console.log('Auto-play blocked, waiting for interaction'))
      }
    }

    // Try to play immediately (might be blocked)
    audioRef.current.play()
      .then(() => {
        playAttempted.current = true
      })
      .catch(() => {
        // Fallback: Play on first click/interaction
        window.addEventListener('click', handleFirstInteraction, { once: true })
        window.addEventListener('touchstart', handleFirstInteraction, { once: true })
      })
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      window.removeEventListener('click', handleFirstInteraction)
      window.removeEventListener('touchstart', handleFirstInteraction)
    }
  }, [])

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(err => console.log('Audio play failed:', err))
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <motion.button 
      className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-black/20 transition-all duration-500 hover:border-gold/60 hover:bg-gold/10 hover:shadow-[0_0_15px_rgba(201,168,76,0.2)]"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleMusic}
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
    >
      {isPlaying ? (
        <div className="flex items-end justify-center gap-[2px] h-3">
          <motion.div className="w-[1.5px] rounded-full bg-gold/70" animate={{ height: ['4px', '10px', '4px'] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="w-[1.5px] rounded-full bg-gold/90" animate={{ height: ['8px', '12px', '8px'] }} transition={{ duration: 1.2, delay: 0.2, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="w-[1.5px] rounded-full bg-gold/70" animate={{ height: ['6px', '8px', '6px'] }} transition={{ duration: 1.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }} />
        </div>
      ) : (
        <div className="flex items-end justify-center gap-[2px] h-3">
          <div className="w-[1.5px] h-[3px] rounded-full bg-gold/40" />
          <div className="w-[1.5px] h-[4px] rounded-full bg-gold/40" />
          <div className="w-[1.5px] h-[3px] rounded-full bg-gold/40" />
        </div>
      )}
    </motion.button>
  )
}

