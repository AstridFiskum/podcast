'use client'

import Image from 'next/image'

function IconPlay() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 8 5.5z" />
    </svg>
  )
}

function IconPause() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5 10 17.5 19 7.5" />
    </svg>
  )
}

function IconCircle() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="7.5" />
    </svg>
  )
}

function Placeholder({ provider }) {
  const colors = {
    NRK: '#ff4d8b',
    Spotify: '#1db954',
    Podimo: '#b8a4ed',
  }
  const color = colors[provider] ?? '#a4d4c5'
  return (
    <div
      className="cover-art"
      style={{ background: `linear-gradient(135deg, #1c1f23 0%, ${color}22 100%)` }}
    />
  )
}

export function PodcastCard({ podcast, isPlaying, isSeen, onPlay, onToggleSeen, index }) {
  const { id, title, provider, url, desc, imageUrl } = podcast

  function handleCardClick(e) {
    if (e.target.closest('button')) return
    onPlay(id)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function handlePlayClick(e) {
    e.preventDefault()
    e.stopPropagation()
    if (isPlaying) {
      onPlay(null)
    } else {
      onPlay(id)
      onToggleSeen(id, true)
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  function handleSeenClick(e) {
    e.preventDefault()
    e.stopPropagation()
    onToggleSeen(id)
  }

  return (
    <div
      className={`card ${isPlaying ? 'is-playing' : ''} ${isSeen ? 'is-seen' : ''}`}
      style={{ '--card-index': index }}
      onClick={handleCardClick}
      role="article"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleCardClick(e)
      }}
    >
      <div className="cover">
        {imageUrl ? (
          <>
            <div className="cover-blur" style={{ backgroundImage: `url(${imageUrl})` }} />
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="cover-art"
              sizes="(max-width: 600px) 50vw, (max-width: 860px) 33vw, (max-width: 1100px) 25vw, 20vw"
              unoptimized
            />
          </>
        ) : (
          <Placeholder provider={provider} />
        )}

        {isPlaying && (
          <div className="np" aria-label="Spilles nå">
            <span className="np-bars" aria-hidden="true">
              <span /><span /><span /><span />
            </span>
            spilles nå
          </div>
        )}

        <button
          className={`seen-toggle ${isSeen ? 'is-seen' : ''}`}
          aria-label={isSeen ? `Marker «${title}» som ikke hørt` : `Marker «${title}» som hørt`}
          aria-pressed={isSeen}
          onClick={handleSeenClick}
        >
          {isSeen ? <IconCheck /> : <IconCircle />}
        </button>

        <div className="overlay" aria-hidden="true" />

        <button
          className={`play-fab ${isPlaying ? 'is-playing' : ''}`}
          aria-label={isPlaying ? `Pause ${title}` : `Spill av ${title}`}
          onClick={handlePlayClick}
        >
          {isPlaying ? <IconPause /> : <IconPlay />}
        </button>

        <div className="info-pop" aria-hidden="true">
          <span className="ip-provider">{provider}</span>
          <div className="ip-desc">{desc}</div>
        </div>
      </div>

      <div className="card-title">{title}</div>
    </div>
  )
}
