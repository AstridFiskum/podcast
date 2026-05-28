'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import { PodcastCard } from './PodcastCard'

function IconSearch() {
  return (
    <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function IconX() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export function PodcastWall({ podcasts }) {
  const providers = useMemo(() => {
    const set = new Set(podcasts.map(p => p.provider))
    return ['Alle', ...Array.from(set).sort()]
  }, [podcasts])

  const [filter, setFilter] = useState('Alle')
  const [query, setQuery] = useState('')
  const [playing, setPlaying] = useState(() => {
    if (typeof window === 'undefined') return null
    try { return localStorage.getItem('pod:playing') } catch { return null }
  })
  const [seen, setSeen] = useState(() => {
    if (typeof window === 'undefined') return new Set()
    try {
      const raw = localStorage.getItem('pod:seen')
      return new Set(raw ? JSON.parse(raw) : [])
    } catch { return new Set() }
  })

  const searchRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function handlePlay(id) {
    setPlaying(id)
    try {
      if (id) localStorage.setItem('pod:playing', id)
      else localStorage.removeItem('pod:playing')
    } catch {}
  }

  function handleToggleSeen(id, forceTrue = false) {
    setSeen(prev => {
      const next = new Set(prev)
      if (forceTrue) next.add(id)
      else if (next.has(id)) next.delete(id)
      else next.add(id)
      try { localStorage.setItem('pod:seen', JSON.stringify(Array.from(next))) } catch {}
      return next
    })
  }

  const counts = useMemo(() => {
    const c = { Alle: podcasts.length }
    for (const p of podcasts) c[p.provider] = (c[p.provider] || 0) + 1
    return c
  }, [podcasts])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return podcasts.filter(p => {
      if (filter !== 'Alle' && p.provider !== filter) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.provider.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
      )
    })
  }, [podcasts, filter, query])

  return (
    <div className="shell">
      <header className="masthead">
        <h1>Mine favoritt&shy;podcaster</h1>
        <p className="lede">Et lite arkiv over hva nytt som har kommet.</p>
      </header>

      <div className="toolbar" role="search">
        <div className="search">
          <IconSearch />
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Søk i podcaster…  ⌘K"
            aria-label="Søk i podcaster"
          />
          {query && (
            <button className="clear" onClick={() => setQuery('')} aria-label="Tøm søk">
              <IconX />
            </button>
          )}
        </div>

        <div className="filters" role="tablist" aria-label="Filtrer etter leverandør">
          {providers.map(p => (
            <button
              key={p}
              role="tab"
              aria-selected={filter === p}
              className={`pill ${filter === p ? 'is-active' : ''}`}
              onClick={() => setFilter(p)}
            >
              {p}
              <span className="count">{counts[p] ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="results-meta" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'podcast' : 'podcaster'}
        {filter !== 'Alle' && <> · {filter}</>}
        {query && <> · «{query}»</>}
      </div>

      <div className="grid" role="list">
        {filtered.length === 0 ? (
          <div className="empty" role="listitem">
            <strong>Ingen treff</strong>
            Prøv et annet søkeord, eller fjern filteret.
          </div>
        ) : (
          filtered.map((p, i) => (
            <PodcastCard
              key={p.id}
              podcast={p}
              index={i}
              isPlaying={playing === p.id}
              isSeen={seen.has(p.id)}
              onPlay={handlePlay}
              onToggleSeen={handleToggleSeen}
            />
          ))
        )}
      </div>

      <footer className="footer-note">
        <span>Trykk på en podcast for å åpne den hos leverandøren</span>
        <span>⌘K for å søke</span>
      </footer>
    </div>
  )
}
