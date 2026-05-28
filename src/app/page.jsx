import { PodcastWall } from '@/components/PodcastWall'
import { PODCASTS } from '@/data/podcasts'

async function fetchNRKImage(searchTerm) {
  try {
    const encoded = encodeURIComponent(searchTerm)
    const res = await fetch(
      `https://psapi.nrk.no/radio/search/search?q=${encoded}&maxResults=5`,
      { next: { revalidate: 86400 }, headers: { Accept: 'application/json' } }
    )
    if (!res.ok) return null
    const data = await res.json()
    const hit = data.results?.series?.results?.find(s => s.type === 'podcast')
    return hit?.images?.[1]?.uri ?? hit?.images?.[0]?.uri ?? null
  } catch {
    return null
  }
}

async function fetchOgImage(url) {
  try {
    const res = await fetch(url, {
      next: { revalidate: 86400 },
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; bot/1.0)',
        Accept: 'text/html',
      },
    })
    if (!res.ok) return null
    const html = await res.text()
    const match =
      html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/) ||
      html.match(/<meta[^>]+content="([^"]+)"[^>]+property="og:image"/)
    return match?.[1] ?? null
  } catch {
    return null
  }
}

export default async function Home() {
  const podcasts = await Promise.all(
    PODCASTS.map(async p => {
      if (p.imageUrl) return p

      let imageUrl = null

      if (p.provider === 'NRK' && p.nrkSearch) {
        imageUrl = await fetchNRKImage(p.nrkSearch)
      }

      if (!imageUrl && p.url) {
        imageUrl = await fetchOgImage(p.url)
      }

      return { ...p, imageUrl }
    })
  )

  return <PodcastWall podcasts={podcasts} />
}
