import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift, Heart, Music2, Volume2, VolumeX, Sparkles, Camera, Mail, Star, LockKeyhole, X, Cake, ArrowDown, PartyPopper } from 'lucide-react'
import { recipientName, senderName, welcomeLine, letterParagraphs, memories, hiddenMessages } from './config'


const photos = memories.map((caption, i) => ({
  id: i + 1,
  src: `${import.meta.env.BASE_URL}photos/photo-${String(i + 1).padStart(2, '0')}.jpg`,
  caption
}))


function burst() {
  const symbols = ['💗', '✨', '🌸', '💕', '⭐']
  for (let i = 0; i < 24; i++) {
    const el = document.createElement('span')
    el.className = 'float-burst'
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)]
    el.style.left = `${Math.random() * 100}vw`
    el.style.animationDuration = `${2.5 + Math.random() * 2.5}s`
    document.body.appendChild(el)
    setTimeout(() => el.remove(), 5200)
  }
}

function PhotoCard({ photo, onOpen }) {
  const [failed, setFailed] = useState(false)
  return <motion.button className="photo-card" whileHover={{ y: -7, rotate: (photo.id % 2 ? 2 : -2) }} whileTap={{ scale: .97 }} onClick={() => onOpen(photo)} aria-label={`Open memory ${photo.id}`}>
    <div className="photo-frame">
      {!failed ? <img src={photo.src} alt={`Memory ${photo.id}`} loading="lazy" onError={() => setFailed(true)} /> :
        <div className="photo-placeholder"><Camera size={28} /><span>Add your photo</span><small>{String(photo.id).padStart(2, '0')}</small></div>}
    </div>
    <span className="photo-caption">{photo.caption}</span>
  </motion.button>
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [giftOpen, setGiftOpen] = useState(false)
  const [candles, setCandles] = useState(true)
  const [musicOn, setMusicOn] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const [photoOpen, setPhotoOpen] = useState(null)
  const [secret, setSecret] = useState(null)
  const [finalOpen, setFinalOpen] = useState(false)
  const audioRef = useRef(null)

  const secrets = useMemo(() => hiddenMessages, [])
  const start = async () => {
    setEntered(true)
    burst()
    if (audioRef.current) {
      try { await audioRef.current.play(); setMusicOn(true) } catch { setMusicOn(false) }
    }
  }
  const toggleMusic = async () => {
    if (!audioRef.current) return

    if (musicOn) {
      audioRef.current.pause()
      setMusicOn(false)
    } else {
      try {
        await audioRef.current.play()
        setMusicOn(true)
      } catch (error) {
        console.error('Music playback failed:', error)
        setMusicOn(false)
        alert('Unable to play birthday music. Please check your music file.')
      }
    }
  }
  const openGift = () => { setGiftOpen(true); burst() }
  const blowCandles = () => { setCandles(false); burst() }

  return <div className="app-shell">
    <audio
      ref={audioRef}
      src={`${import.meta.env.BASE_URL}music/birthday.mp3`}
      loop
    />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#top"><Heart size={17} fill="currentColor" /> for {recipientName}</a>
      <button className="music-button" onClick={toggleMusic}><span className="music-icon">{musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}</span>{musicOn ? 'Music on' : 'Music off'}</button>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <motion.div className="hero-orbit" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}><span>✦</span><span>♡</span><span>✧</span></motion.div>
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="hero-content">
          <div className="eyebrow"><Sparkles size={14} /> A SPECIAL LITTLE SURPRISE <Sparkles size={14} /></div>
          <p className="script-line">For someone wonderfully special</p>
          <h1>Happy Birthday,<br /><em>{recipientName}</em><span className="pink-dot">.</span></h1>
          <p className="hero-sub">{welcomeLine}<br />Made with care, just for you. 💗</p>
          {!entered ? <button className="primary-button" onClick={start}><Mail size={18} /> Open your surprise <Heart size={16} fill="currentColor" /></button> :
            <a className="primary-button" href="#gift"><Sparkles size={18} /> Let the magic begin <ArrowDown size={16} /></a>}
          <div className="hero-note">A little something from {senderName}</div>
        </motion.div>
        <div className="hero-flower flower-left">✿</div><div className="hero-flower flower-right">✿</div>
        <div className="scroll-hint"><span /> SCROLL TO EXPLORE <span /></div>
      </section>

      <AnimatePresence>
        {entered && <motion.section id="gift" className="section-wrap gift-section" initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }}>
          <div className="section-heading"><span className="eyebrow">01 · A LITTLE GIFT</span><h2>Something special<br /><em>is waiting for you</em></h2><p>It may be a small box, but it carries a whole lot of love.</p></div>
          <motion.button className={`gift-box ${giftOpen ? 'opened' : ''}`} onClick={openGift} whileTap={{ scale: .94 }} aria-label="Open the gift">
            <span className="gift-glow" /><span className="gift-lid" /><span className="gift-body" /><span className="gift-ribbon-v" /><span className="gift-ribbon-h" /><span className="gift-bow">♡</span>
            {giftOpen && <motion.span className="gift-spark" initial={{ scale: 0 }} animate={{ scale: 1.4, opacity: 0 }} transition={{ duration: 1 }}>✨</motion.span>}
          </motion.button>
          <p className="gift-instruction">{giftOpen ? 'Surprise! There is so much more below. 💗' : 'Tap the gift to open it'}</p>
          {giftOpen && <a href="#cake" className="text-link">Continue to your birthday celebration ↓</a>}
        </motion.section>}
      </AnimatePresence>

      {entered && <>
        <section id="cake" className="cake-section section-wrap">
          <div className="section-heading"><span className="eyebrow">02 · MAKE A WISH</span><h2>A cake for <em>you</em></h2><p>Close your eyes, make a wish, and tap to blow out the candles.</p></div>
          <div className="cake-stage">
            <div className="cake-candles">{[0, 1, 2].map(n => <span className="candle" key={n}><i className={candles ? 'flame lit' : 'flame'} /></span>)}</div>
            <div className="cake-top" /><div className="cake-layer layer-one" /><div className="cake-layer layer-two" /><div className="cake-plate" />
            <div className="cake-sprinkles">✦　·　✧　·　✦</div>
          </div>
          <button className="secondary-button" onClick={blowCandles}><Sparkles size={17} />{candles ? 'Blow the candles' : 'Your wish is on its way!'}</button>
        </section>

        <section id="memories" className="memories-section section-wrap">
          <div className="section-heading"><span className="eyebrow">03 · THE MEMORY GARDEN</span><h2>Little moments,<br /><em>forever favourites</em></h2><p>Tap any picture to open it. Each one has a little message.</p></div>
          <div className="gallery-grid">{photos.map(photo => <PhotoCard key={photo.id} photo={photo} onOpen={setPhotoOpen} />)}</div>
          <p className="gallery-footnote"><Heart size={14} fill="currentColor" /> 30 little frames, with room for many more memories.</p>
        </section>

        <section className="secret-section section-wrap">
          <div className="section-heading"><span className="eyebrow">04 · LITTLE SECRETS</span><h2>A few words <em>for you</em></h2><p>Choose a star. It is hiding a message.</p></div>
          <div className="secret-stars">{secrets.map((message, i) => <button key={i} className={`secret-star star-${i}`} onClick={() => setSecret(message)} aria-label={`Reveal secret ${i + 1}`}><Star size={25} fill="currentColor" /><span>Tap me</span></button>)}</div>
        </section>

        <section className="letter-section section-wrap">
          <div className="letter-decoration">♡</div>
          <div className="section-heading"><span className="eyebrow">05 · FROM THE HEART</span><h2>A letter, <em>just for you</em></h2><p>Some feelings deserve more than a quick text.</p></div>
          {!letterOpen ? <button className="primary-button" onClick={() => setLetterOpen(true)}><Mail size={18} /> Open your letter</button> :
            <motion.article className="letter-paper" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="letter-top">A LITTLE NOTE FOR {recipientName.toUpperCase()} <Heart size={15} fill="currentColor" /></div>
              {letterParagraphs.map((p, i) => <p key={i}>{p}</p>)}
              <div className="letter-sign">With warmth, <br /><em>{senderName}</em></div>
            </motion.article>}
        </section>

        <section className="final-section section-wrap">
          <div className="final-stars">✦　✧　⋆　♡　⋆　✧　✦</div>
          <span className="eyebrow">06 · ONE LAST THING</span>
          <h2>And if you ever<br />forget how special you are...</h2>
          <p>Come back to this little world. It will be right here, waiting.</p>
          <button className="primary-button" onClick={() => { setFinalOpen(true); burst() }}><LockKeyhole size={17} /> Reveal the final surprise</button>
          {finalOpen && <motion.div className="final-reveal" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="big-heart">♡</div><h3>You make the world a little brighter, {recipientName}.</h3>
            <p>Happy birthday. May life be as kind to you as your heart deserves. 💗</p>
            <div className="final-sign">Made with love, just for you ✨</div>
          </motion.div>}
          <div className="final-stars">🌷　💗　🦋　✨　🌷</div>
        </section>
      </>}
    </main>

    <footer className="footer"><Heart size={14} fill="currentColor" /> A little world made just for {recipientName} <span>·</span> Made with care</footer>

    <AnimatePresence>
      {photoOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPhotoOpen(null)}>
        <motion.div className="photo-modal" initial={{ scale: .85, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .9 }} onClick={e => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setPhotoOpen(null)}><X /></button>
          <img src={photoOpen.src} alt={`Memory ${photoOpen.id}`} onError={e => { e.currentTarget.style.display = 'none' }} />
          <div className="modal-caption"><span>MEMORY NO. {String(photoOpen.id).padStart(2, '0')}</span><p>{photoOpen.caption}</p><Heart size={18} fill="currentColor" /></div>
        </motion.div>
      </motion.div>}
      {secret && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSecret(null)}>
        <motion.div className="secret-modal" initial={{ scale: .8 }} animate={{ scale: 1 }} exit={{ scale: .8 }} onClick={e => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setSecret(null)}><X /></button><div className="secret-heart">♡</div><p>{secret}</p><button className="secondary-button" onClick={() => setSecret(null)}>Keep this close 💗</button>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </div>
}