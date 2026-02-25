'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { FiSearch, FiMusic, FiDownload, FiX, FiHeadphones, FiBarChart2, FiUser, FiShield, FiAlertCircle, FiExternalLink, FiFilter, FiChevronDown, FiDatabase, FiGlobe, FiFileText } from 'react-icons/fi'

// ─── Constants ───────────────────────────────────────────────────────────────

const AGENT_ID = '699e7d76afdc74dd12d77d12'

const GENRE_OPTIONS = ['Pop', 'R&B', 'Rock', 'Hip-Hop', 'Classical', 'Jazz', 'Country', 'Electronic']
const REGION_OPTIONS = ['Global', 'Americas', 'Europe', 'Asia', 'Africa']
const DATASET_TYPE_OPTIONS = ['Acapella', 'Stems', 'Isolated Vocals']
const LICENSE_OPTIONS = ['Any', 'CC', 'Royalty-Free', 'Commercial OK']

const SAMPLE_DATA = {
  query: 'Top pop and R&B artists with vocal datasets',
  total_artists: 4,
  total_tracks_found: 12,
  tracks_with_clear_licensing: 8,
  artists: [
    {
      artist_name: 'Adele',
      bio_summary: 'Adele Laurie Blue Adkins is an English singer-songwriter known for her powerful mezzo-soprano voice and emotionally charged ballads. She has won numerous Grammy Awards and is one of the best-selling music artists of all time.',
      nationality: 'United Kingdom',
      genres: ['Pop', 'Soul', 'R&B'],
      vocal_classification: 'Mezzo-Soprano',
      vocal_tracks: [
        { track_name: 'Someone Like You (Acapella)', source: 'VocalArchive', format: 'WAV', duration: '4:45', download_link: 'https://example.com/adele-sly', quality_rating: 'High', is_free: true },
        { track_name: 'Hello (Isolated Vocals)', source: 'StemDB', format: 'FLAC', duration: '4:55', download_link: 'https://example.com/adele-hello', quality_rating: 'Studio', is_free: false },
        { track_name: 'Rolling in the Deep (Stems)', source: 'OpenVocals', format: 'WAV', duration: '3:48', download_link: 'https://example.com/adele-ritd', quality_rating: 'High', is_free: true },
      ],
      audio_metadata: {
        pitch_range: 'C3 - E5',
        timbre_characteristics: ['Warm', 'Rich', 'Full-bodied', 'Resonant'],
        vocal_style: ['Belting', 'Ballad', 'Emotional delivery'],
        common_keys: ['F Minor', 'A Minor', 'D Minor'],
      },
      licensing: [
        { source_name: 'VocalArchive', license_type: 'CC BY-NC 4.0', commercial_use: 'Non-commercial only', attribution_required: true },
        { source_name: 'OpenVocals', license_type: 'CC0 Public Domain', commercial_use: 'Allowed', attribution_required: false },
      ],
      overall_license_status: 'freely_usable',
    },
    {
      artist_name: 'The Weeknd',
      bio_summary: 'Abel Makkonen Tesfaye, known as The Weeknd, is a Canadian singer, songwriter, and record producer. His music blends R&B, pop, and electronic elements with a distinctive falsetto voice.',
      nationality: 'Canada',
      genres: ['R&B', 'Pop', 'Electronic'],
      vocal_classification: 'Tenor (Falsetto)',
      vocal_tracks: [
        { track_name: 'Blinding Lights (Acapella)', source: 'VocalArchive', format: 'MP3', duration: '3:20', download_link: 'https://example.com/weeknd-bl', quality_rating: 'Medium', is_free: true },
        { track_name: 'Save Your Tears (Stems)', source: 'StemDB', format: 'WAV', duration: '3:35', download_link: 'https://example.com/weeknd-syt', quality_rating: 'High', is_free: false },
      ],
      audio_metadata: {
        pitch_range: 'E3 - Bb5',
        timbre_characteristics: ['Airy', 'Ethereal', 'Smooth'],
        vocal_style: ['Falsetto', 'Crooning', 'Synth-pop vocal'],
        common_keys: ['C Major', 'F Major', 'Eb Major'],
      },
      licensing: [
        { source_name: 'VocalArchive', license_type: 'CC BY 4.0', commercial_use: 'Allowed with attribution', attribution_required: true },
        { source_name: 'StemDB', license_type: 'Restricted', commercial_use: 'Not allowed', attribution_required: true },
      ],
      overall_license_status: 'conditional',
    },
    {
      artist_name: 'Billie Eilish',
      bio_summary: 'Billie Eilish Pirate Baird O\'Connell is an American singer-songwriter known for her whispered vocals, dark aesthetic, and genre-defying music that blends pop, electropop, and alternative elements.',
      nationality: 'United States',
      genres: ['Pop', 'Electropop', 'Alternative'],
      vocal_classification: 'Soprano',
      vocal_tracks: [
        { track_name: 'Bad Guy (Isolated Vocals)', source: 'OpenVocals', format: 'WAV', duration: '3:14', download_link: 'https://example.com/billie-bg', quality_rating: 'High', is_free: true },
        { track_name: 'Ocean Eyes (Acapella)', source: 'VocalArchive', format: 'FLAC', duration: '3:20', download_link: 'https://example.com/billie-oe', quality_rating: 'Studio', is_free: true },
        { track_name: 'Lovely (Stems)', source: 'StemDB', format: 'WAV', duration: '3:21', download_link: 'https://example.com/billie-lovely', quality_rating: 'High', is_free: false },
      ],
      audio_metadata: {
        pitch_range: 'D3 - G5',
        timbre_characteristics: ['Whispered', 'Breathy', 'Intimate', 'Dark'],
        vocal_style: ['Whisper-singing', 'ASMR-like delivery', 'Layered harmonies'],
        common_keys: ['D Minor', 'G Minor', 'B Minor'],
      },
      licensing: [
        { source_name: 'OpenVocals', license_type: 'CC0 Public Domain', commercial_use: 'Allowed', attribution_required: false },
        { source_name: 'VocalArchive', license_type: 'CC BY-SA 4.0', commercial_use: 'Allowed with share-alike', attribution_required: true },
      ],
      overall_license_status: 'freely_usable',
    },
    {
      artist_name: 'Sam Smith',
      bio_summary: 'Sam Smith is an English singer and songwriter known for their soulful, emotive voice that spans a wide range. Their music draws from soul, pop, and R&B traditions with deeply personal and expressive lyrics.',
      nationality: 'United Kingdom',
      genres: ['Pop', 'Soul', 'R&B'],
      vocal_classification: 'Countertenor',
      vocal_tracks: [
        { track_name: 'Stay With Me (Acapella)', source: 'VocalArchive', format: 'WAV', duration: '2:52', download_link: 'https://example.com/sam-swm', quality_rating: 'High', is_free: true },
        { track_name: 'Too Good at Goodbyes (Stems)', source: 'StemDB', format: 'FLAC', duration: '3:21', download_link: 'https://example.com/sam-tgag', quality_rating: 'Studio', is_free: false },
        { track_name: 'Unholy (Isolated Vocals)', source: 'OpenVocals', format: 'MP3', duration: '2:36', download_link: 'https://example.com/sam-unholy', quality_rating: 'Medium', is_free: true },
        { track_name: 'Latch (Acapella)', source: 'VocalArchive', format: 'WAV', duration: '4:15', download_link: 'https://example.com/sam-latch', quality_rating: 'High', is_free: true },
      ],
      audio_metadata: {
        pitch_range: 'A2 - C6',
        timbre_characteristics: ['Soulful', 'Clear', 'Vibrant', 'Tender'],
        vocal_style: ['Vibrato-rich', 'Ballad', 'Gospel-influenced'],
        common_keys: ['Ab Major', 'C Minor', 'Eb Major'],
      },
      licensing: [
        { source_name: 'VocalArchive', license_type: 'Unknown', commercial_use: 'Unknown', attribution_required: false },
        { source_name: 'OpenVocals', license_type: 'CC BY-NC 4.0', commercial_use: 'Non-commercial only', attribution_required: true },
      ],
      overall_license_status: 'unknown',
    },
  ],
  filters_applied: {
    genre: 'Pop, R&B',
    region: 'Global',
    dataset_type: 'All',
    license_preference: 'Any',
  },
}

// ─── Types ───────────────────────────────────────────────────────────────────

interface VocalTrack {
  track_name?: string
  source?: string
  format?: string
  duration?: string
  download_link?: string
  quality_rating?: string
  is_free?: boolean
}

interface AudioMetadata {
  pitch_range?: string
  timbre_characteristics?: string[]
  vocal_style?: string[]
  common_keys?: string[]
}

interface LicenseEntry {
  source_name?: string
  license_type?: string
  commercial_use?: string
  attribution_required?: boolean
}

interface Artist {
  artist_name?: string
  bio_summary?: string
  nationality?: string
  genres?: string[]
  vocal_classification?: string
  vocal_tracks?: VocalTrack[]
  audio_metadata?: AudioMetadata
  licensing?: LicenseEntry[]
  overall_license_status?: string
}

interface FiltersApplied {
  genre?: string
  region?: string
  dataset_type?: string
  license_preference?: string
}

interface SearchResults {
  query?: string
  total_artists?: number
  total_tracks_found?: number
  tracks_with_clear_licensing?: number
  artists?: Artist[]
  filters_applied?: FiltersApplied
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseAgentResponse(result: any): SearchResults | null {
  try {
    if (!result?.success) return null

    let data = result?.response?.result

    if (typeof data === 'string') {
      try { data = JSON.parse(data) } catch { return null }
    }

    if (data?.result) {
      data = data.result
    }

    if (!data && result?.response?.message) {
      try {
        const parsed = JSON.parse(result.response.message)
        data = parsed?.result || parsed
      } catch { /* ignore */ }
    }

    if (!data && result?.raw_response) {
      try {
        const parsed = JSON.parse(result.raw_response)
        data = parsed?.response?.result || parsed?.result || parsed
      } catch { /* ignore */ }
    }

    return data || null
  } catch {
    return null
  }
}

function getLicenseBadgeColor(status: string) {
  const s = (status || '').toLowerCase()
  if (s.includes('free') || s.includes('cc') || s.includes('open') || s.includes('public')) {
    return { bg: 'rgba(34, 197, 94, 0.15)', text: '#22c55e', border: 'rgba(34, 197, 94, 0.3)' }
  }
  if (s.includes('restrict') || s.includes('condition') || s.includes('limited')) {
    return { bg: 'rgba(234, 179, 8, 0.15)', text: '#eab308', border: 'rgba(234, 179, 8, 0.3)' }
  }
  return { bg: 'rgba(239, 68, 68, 0.15)', text: '#ef4444', border: 'rgba(239, 68, 68, 0.3)' }
}

function getLicenseRowColor(licenseType: string) {
  const s = (licenseType || '').toLowerCase()
  if (s.includes('cc0') || s.includes('public domain') || s.includes('free')) return '#22c55e'
  if (s.includes('cc') || s.includes('share') || s.includes('attribution')) return '#eab308'
  if (s.includes('restrict') || s.includes('not allowed')) return '#ef4444'
  if (s.includes('unknown')) return '#ef4444'
  return 'hsl(30, 8%, 55%)'
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### ')) return <h4 key={i} className="font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## ')) return <h3 key={i} className="font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# ')) return <h2 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line)) return <li key={i} className="ml-4 list-decimal text-sm">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm leading-[1.8]">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part
  )
}

// ─── ErrorBoundary ───────────────────────────────────────────────────────────

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center" style={{ background: 'hsl(30, 8%, 6%)', color: 'hsl(30, 10%, 90%)' }}>
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2 font-serif">Something went wrong</h2>
            <p className="text-sm mb-4" style={{ color: 'hsl(30, 8%, 55%)' }}>{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 rounded-none text-sm font-serif"
              style={{ background: 'hsl(40, 50%, 55%)', color: 'hsl(30, 8%, 6%)' }}
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="rounded-none p-6 space-y-4 animate-pulse" style={{ background: 'hsl(30, 6%, 9%)', border: '1px solid hsl(30, 6%, 20%)' }}>
      <div className="flex items-center justify-between">
        <div className="h-6 w-40 rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
        <div className="h-5 w-24 rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
      </div>
      <div className="h-4 w-full rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
      <div className="h-4 w-3/4 rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
      <div className="flex gap-2 mt-3">
        <div className="h-6 w-16 rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
        <div className="h-6 w-16 rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
        <div className="h-6 w-16 rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="h-5 w-28 rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
        <div className="h-5 w-20 rounded-none" style={{ background: 'hsl(30, 5%, 18%)' }} />
      </div>
    </div>
  )
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1.5 text-xs font-serif tracking-[0.1em] transition-all duration-200 rounded-none border"
      style={{
        background: active ? 'hsl(40, 60%, 60%)' : 'hsl(30, 5%, 14%)',
        color: active ? 'hsl(30, 8%, 6%)' : 'hsl(30, 10%, 90%)',
        borderColor: active ? 'hsl(40, 60%, 60%)' : 'hsl(30, 6%, 20%)',
        fontWeight: active ? 500 : 300,
      }}
    >
      {label}
    </button>
  )
}

function StatBadge({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-none border" style={{ background: 'hsl(30, 6%, 9%)', borderColor: 'hsl(30, 6%, 20%)' }}>
      <span className="text-xs tracking-[0.1em] font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>{label}</span>
      <span className="text-sm font-serif" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>{value}</span>
    </div>
  )
}

function ArtistCard({ artist, onClick }: { artist: Artist; onClick: () => void }) {
  const licenseColors = getLicenseBadgeColor(artist?.overall_license_status || '')
  const tracksCount = Array.isArray(artist?.vocal_tracks) ? artist.vocal_tracks.length : 0

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-none p-6 transition-all duration-300 group"
      style={{ background: 'hsl(30, 6%, 9%)', border: '1px solid hsl(30, 6%, 20%)' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(40, 50%, 55%)' }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(30, 6%, 20%)' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-serif tracking-[0.1em]" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
            {artist?.artist_name ?? 'Unknown Artist'}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <FiGlobe size={12} style={{ color: 'hsl(30, 8%, 55%)' }} />
            <span className="text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
              {artist?.nationality ?? 'Unknown'}
            </span>
          </div>
        </div>
        <span className="px-2 py-1 text-xs font-serif tracking-[0.1em] rounded-none border" style={{ background: 'hsl(30, 5%, 14%)', borderColor: 'hsl(30, 6%, 20%)', color: 'hsl(200, 20%, 50%)', fontWeight: 400 }}>
          {artist?.vocal_classification ?? 'N/A'}
        </span>
      </div>

      {/* Genre tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {Array.isArray(artist?.genres) && artist.genres.map((genre, i) => (
          <span key={i} className="px-2 py-0.5 text-[10px] font-serif tracking-[0.1em] rounded-none" style={{ background: 'hsl(30, 5%, 18%)', color: 'hsl(30, 10%, 90%)', fontWeight: 300 }}>
            {genre}
          </span>
        ))}
      </div>

      {/* Bio snippet */}
      <p className="text-xs font-serif leading-[1.8] mb-4 line-clamp-2" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
        {artist?.bio_summary ?? 'No biography available.'}
      </p>

      {/* Tracks count */}
      <div className="flex items-center gap-2 mb-3">
        <FiHeadphones size={12} style={{ color: 'hsl(40, 60%, 60%)' }} />
        <span className="text-xs font-serif tracking-[0.1em]" style={{ color: 'hsl(40, 60%, 60%)', fontWeight: 400 }}>
          {tracksCount} track{tracksCount !== 1 ? 's' : ''} found
        </span>
      </div>

      {/* Audio metadata chips */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {artist?.audio_metadata?.pitch_range && (
          <span className="px-2 py-0.5 text-[10px] font-serif tracking-[0.1em] rounded-none border" style={{ borderColor: 'hsl(30, 6%, 20%)', color: 'hsl(30, 10%, 90%)', fontWeight: 300 }}>
            {artist.audio_metadata.pitch_range}
          </span>
        )}
        {Array.isArray(artist?.audio_metadata?.timbre_characteristics) && artist.audio_metadata.timbre_characteristics.slice(0, 3).map((t, i) => (
          <span key={i} className="px-2 py-0.5 text-[10px] font-serif tracking-[0.1em] rounded-none border" style={{ borderColor: 'hsl(30, 6%, 20%)', color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
            {t}
          </span>
        ))}
      </div>

      {/* License status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <FiShield size={12} style={{ color: licenseColors.text }} />
          <span className="text-xs font-serif tracking-[0.1em] px-2 py-0.5 rounded-none" style={{ background: licenseColors.bg, color: licenseColors.text, border: `1px solid ${licenseColors.border}`, fontWeight: 400 }}>
            {(artist?.overall_license_status || 'unknown').replace(/_/g, ' ')}
          </span>
        </div>
        <span className="text-[10px] font-serif tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 300 }}>
          View details
        </span>
      </div>
    </button>
  )
}

function DetailModal({ artist, onClose }: { artist: Artist; onClose: () => void }) {
  const licenseColors = getLicenseBadgeColor(artist?.overall_license_status || '')

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-8 px-4"
      style={{ background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="w-full max-w-4xl rounded-none relative" style={{ background: 'hsl(30, 6%, 9%)', border: '1px solid hsl(30, 6%, 20%)' }}>
        {/* Modal Header */}
        <div className="p-6 flex items-start justify-between" style={{ borderBottom: '1px solid hsl(30, 6%, 20%)' }}>
          <div>
            <h2 className="text-2xl font-serif tracking-[0.1em]" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
              {artist?.artist_name ?? 'Unknown Artist'}
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <div className="flex items-center gap-1.5">
                <FiGlobe size={12} style={{ color: 'hsl(30, 8%, 55%)' }} />
                <span className="text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                  {artist?.nationality ?? 'Unknown'}
                </span>
              </div>
              <span className="px-2 py-0.5 text-xs font-serif tracking-[0.1em] rounded-none border" style={{ background: 'hsl(30, 5%, 14%)', borderColor: 'hsl(30, 6%, 20%)', color: 'hsl(200, 20%, 50%)', fontWeight: 400 }}>
                {artist?.vocal_classification ?? 'N/A'}
              </span>
              <span className="px-2 py-0.5 text-xs font-serif tracking-[0.1em] rounded-none" style={{ background: licenseColors.bg, color: licenseColors.text, border: `1px solid ${licenseColors.border}`, fontWeight: 400 }}>
                {(artist?.overall_license_status || 'unknown').replace(/_/g, ' ')}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {Array.isArray(artist?.genres) && artist.genres.map((genre, i) => (
                <span key={i} className="px-2 py-0.5 text-[10px] font-serif tracking-[0.1em] rounded-none" style={{ background: 'hsl(30, 5%, 18%)', color: 'hsl(30, 10%, 90%)', fontWeight: 300 }}>
                  {genre}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-none transition-colors flex-shrink-0"
            style={{ color: 'hsl(30, 8%, 55%)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'hsl(30, 10%, 90%)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'hsl(30, 8%, 55%)' }}
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-8">
          {/* Biography */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <FiUser size={16} style={{ color: 'hsl(40, 50%, 55%)' }} />
              <h3 className="text-sm font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
                Biography
              </h3>
            </div>
            <div style={{ color: 'hsl(30, 10%, 90%)' }} className="font-serif">
              {renderMarkdown(artist?.bio_summary ?? 'No biography available.')}
            </div>
          </section>

          {/* Audio Metadata */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <FiBarChart2 size={16} style={{ color: 'hsl(40, 50%, 55%)' }} />
              <h3 className="text-sm font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
                Audio Metadata
              </h3>
            </div>
            <div className="p-4 rounded-none space-y-4" style={{ background: 'hsl(30, 8%, 6%)', border: '1px solid hsl(30, 6%, 20%)' }}>
              {/* Pitch Range */}
              <div>
                <span className="text-[10px] font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>Pitch Range</span>
                <p className="text-sm font-serif mt-1" style={{ color: 'hsl(30, 10%, 90%)', fontWeight: 400 }}>
                  {artist?.audio_metadata?.pitch_range ?? 'N/A'}
                </p>
              </div>

              {/* Timbre Characteristics */}
              <div>
                <span className="text-[10px] font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>Timbre Characteristics</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {Array.isArray(artist?.audio_metadata?.timbre_characteristics) && artist.audio_metadata.timbre_characteristics.length > 0 ? (
                    artist.audio_metadata.timbre_characteristics.map((t, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-serif tracking-[0.1em] rounded-none border" style={{ borderColor: 'hsl(40, 50%, 55%)', color: 'hsl(40, 50%, 55%)', fontWeight: 300 }}>
                        {t}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)' }}>N/A</span>
                  )}
                </div>
              </div>

              {/* Vocal Style */}
              <div>
                <span className="text-[10px] font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>Vocal Style</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {Array.isArray(artist?.audio_metadata?.vocal_style) && artist.audio_metadata.vocal_style.length > 0 ? (
                    artist.audio_metadata.vocal_style.map((s, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-serif tracking-[0.1em] rounded-none border" style={{ borderColor: 'hsl(200, 20%, 50%)', color: 'hsl(200, 20%, 50%)', fontWeight: 300 }}>
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)' }}>N/A</span>
                  )}
                </div>
              </div>

              {/* Common Keys */}
              <div>
                <span className="text-[10px] font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>Common Keys</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {Array.isArray(artist?.audio_metadata?.common_keys) && artist.audio_metadata.common_keys.length > 0 ? (
                    artist.audio_metadata.common_keys.map((k, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-serif tracking-[0.1em] rounded-none" style={{ background: 'hsl(30, 5%, 14%)', color: 'hsl(30, 10%, 90%)', fontWeight: 300 }}>
                        {k}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)' }}>N/A</span>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Vocal Tracks */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <FiHeadphones size={16} style={{ color: 'hsl(40, 50%, 55%)' }} />
              <h3 className="text-sm font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
                Vocal Tracks
              </h3>
              <span className="text-xs font-serif ml-1" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                ({Array.isArray(artist?.vocal_tracks) ? artist.vocal_tracks.length : 0})
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid hsl(30, 6%, 20%)' }}>
                    {['Track Name', 'Source', 'Format', 'Duration', 'Quality', 'Free', 'Download'].map((h) => (
                      <th key={h} className="py-2 px-3 text-left text-[10px] font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(artist?.vocal_tracks) && artist.vocal_tracks.length > 0 ? (
                    artist.vocal_tracks.map((track, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid hsl(30, 6%, 20%)' }} className="transition-colors" onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'hsl(30, 5%, 12%)' }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}>
                        <td className="py-3 px-3 text-xs font-serif" style={{ color: 'hsl(30, 10%, 90%)', fontWeight: 400 }}>
                          {track?.track_name ?? 'Untitled'}
                        </td>
                        <td className="py-3 px-3 text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                          {track?.source ?? 'N/A'}
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-1.5 py-0.5 text-[10px] font-serif tracking-[0.1em] rounded-none" style={{ background: 'hsl(30, 5%, 18%)', color: 'hsl(30, 10%, 90%)', fontWeight: 300 }}>
                            {track?.format ?? 'N/A'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                          {track?.duration ?? 'N/A'}
                        </td>
                        <td className="py-3 px-3 text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                          {track?.quality_rating ?? 'N/A'}
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-1.5 py-0.5 text-[10px] font-serif rounded-none" style={{ background: track?.is_free ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: track?.is_free ? '#22c55e' : '#ef4444', border: `1px solid ${track?.is_free ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}` }}>
                            {track?.is_free ? 'Free' : 'Paid'}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          {track?.download_link ? (
                            <a href={track.download_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-serif transition-colors" style={{ color: 'hsl(40, 50%, 55%)' }} onClick={(e) => e.stopPropagation()}>
                              <FiDownload size={12} />
                              <span className="hidden sm:inline">Download</span>
                            </a>
                          ) : (
                            <span className="text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)' }}>N/A</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-6 px-3 text-center text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                        No vocal tracks available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Licensing */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <FiShield size={16} style={{ color: 'hsl(40, 50%, 55%)' }} />
              <h3 className="text-sm font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
                Licensing
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid hsl(30, 6%, 20%)' }}>
                    {['Source', 'License Type', 'Commercial Use', 'Attribution'].map((h) => (
                      <th key={h} className="py-2 px-3 text-left text-[10px] font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(artist?.licensing) && artist.licensing.length > 0 ? (
                    artist.licensing.map((lic, i) => {
                      const rowColor = getLicenseRowColor(lic?.license_type || '')
                      return (
                        <tr key={i} style={{ borderBottom: '1px solid hsl(30, 6%, 20%)' }}>
                          <td className="py-3 px-3 text-xs font-serif" style={{ color: 'hsl(30, 10%, 90%)', fontWeight: 400 }}>
                            {lic?.source_name ?? 'N/A'}
                          </td>
                          <td className="py-3 px-3 text-xs font-serif" style={{ color: rowColor, fontWeight: 400 }}>
                            {lic?.license_type ?? 'Unknown'}
                          </td>
                          <td className="py-3 px-3 text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                            {lic?.commercial_use ?? 'Unknown'}
                          </td>
                          <td className="py-3 px-3">
                            <span className="px-1.5 py-0.5 text-[10px] font-serif rounded-none" style={{ background: lic?.attribution_required ? 'rgba(234, 179, 8, 0.15)' : 'rgba(34, 197, 94, 0.15)', color: lic?.attribution_required ? '#eab308' : '#22c55e', border: `1px solid ${lic?.attribution_required ? 'rgba(234, 179, 8, 0.3)' : 'rgba(34, 197, 94, 0.3)'}` }}>
                              {lic?.attribution_required ? 'Required' : 'Not Required'}
                            </span>
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan={4} className="py-6 px-3 text-center text-xs font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                        No licensing information available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function Page() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<SearchResults | null>(null)
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null)
  const [showSampleData, setShowSampleData] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState({
    genre: [] as string[],
    region: [] as string[],
    datasetType: [] as string[],
    license: [] as string[],
  })

  const displayData = showSampleData && !results ? SAMPLE_DATA : results

  const toggleFilter = useCallback((category: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value],
    }))
  }, [])

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) return
    setIsLoading(true)
    setError(null)
    setResults(null)
    setActiveAgentId(AGENT_ID)

    let message = searchQuery
    if (filters.genre.length) message += ` | Genre: ${filters.genre.join(', ')}`
    if (filters.region.length) message += ` | Region: ${filters.region.join(', ')}`
    if (filters.datasetType.length) message += ` | Type: ${filters.datasetType.join(', ')}`
    if (filters.license.length) message += ` | License: ${filters.license.join(', ')}`

    try {
      const result = await callAIAgent(message, AGENT_ID)
      const data = parseAgentResponse(result)

      if (data && Array.isArray(data?.artists)) {
        setResults(data)
      } else if (data) {
        setResults(data)
      } else {
        setError('No results found. Try broadening your search or adjusting filters.')
      }
    } catch (err) {
      setError('An error occurred while searching. Please try again.')
    } finally {
      setIsLoading(false)
      setActiveAgentId(null)
    }
  }, [searchQuery, filters])

  const handleExport = useCallback(() => {
    if (!displayData) return
    const blob = new Blob([JSON.stringify(displayData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `voicematch-results-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [displayData])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }, [handleSearch])

  const artists = Array.isArray(displayData?.artists) ? displayData.artists : []

  return (
    <ErrorBoundary>
      <div
        className="min-h-screen font-serif"
        style={{
          background: 'hsl(30, 8%, 6%)',
          color: 'hsl(30, 10%, 90%)',
          fontFamily: 'Didot, "Bodoni MT", "Noto Serif", serif',
        }}
      >
        {/* ── Header ────────────────────────────────────────────── */}
        <header
          className="sticky top-0 z-40 px-6 py-4 flex items-center justify-between"
          style={{
            background: 'hsla(30, 8%, 6%, 0.95)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid hsl(30, 6%, 20%)',
          }}
        >
          <div>
            <h1 className="text-xl font-serif tracking-[0.15em]" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
              VoiceMatch
            </h1>
            <p className="text-[10px] font-serif tracking-[0.2em] uppercase mt-0.5" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
              Artist Voice Matching Dataset Agent
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Sample Data Toggle */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <span className="text-[10px] font-serif tracking-[0.1em] uppercase hidden sm:inline" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                Sample Data
              </span>
              <div
                className="relative w-10 h-5 rounded-none transition-colors cursor-pointer"
                style={{ background: showSampleData ? 'hsl(40, 50%, 55%)' : 'hsl(30, 5%, 25%)', border: '1px solid hsl(30, 6%, 20%)' }}
                onClick={() => setShowSampleData(prev => !prev)}
              >
                <div
                  className="absolute top-0.5 w-3.5 h-3.5 rounded-none transition-all duration-200"
                  style={{
                    background: showSampleData ? 'hsl(30, 8%, 6%)' : 'hsl(30, 8%, 55%)',
                    left: showSampleData ? '22px' : '2px',
                  }}
                />
              </div>
            </label>

            {/* Export Button */}
            <button
              onClick={handleExport}
              disabled={!displayData}
              className="flex items-center gap-2 px-4 py-2 text-xs font-serif tracking-[0.1em] rounded-none border transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ background: 'transparent', borderColor: 'hsl(30, 6%, 20%)', color: 'hsl(30, 10%, 90%)', fontWeight: 300 }}
              onMouseEnter={(e) => { if (displayData) { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(40, 50%, 55%)'; (e.currentTarget as HTMLElement).style.color = 'hsl(40, 50%, 55%)' } }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(30, 6%, 20%)'; (e.currentTarget as HTMLElement).style.color = 'hsl(30, 10%, 90%)' }}
            >
              <FiFileText size={14} />
              <span className="hidden sm:inline">Export Results</span>
            </button>
          </div>
        </header>

        {/* ── Search Section ────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 pt-16 pb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-serif tracking-[0.1em] mb-2" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
              Discover Vocal Datasets
            </h2>
            <p className="text-sm font-serif tracking-[0.1em] leading-[1.8]" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
              Search by artist name, genre, or batch query to find vocal tracks, metadata, and licensing
            </p>
          </div>

          {/* Search Input */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div
              className="flex-1 flex items-center gap-3 px-4 py-3 rounded-none border transition-colors"
              style={{ background: 'hsl(30, 6%, 9%)', borderColor: 'hsl(30, 6%, 20%)' }}
              onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(40, 50%, 55%)' }}
              onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(30, 6%, 20%)' }}
            >
              <FiSearch size={18} className="flex-shrink-0" style={{ color: 'hsl(30, 8%, 55%)' }} />
              <input
                type="text"
                placeholder="Search artist name or 'Top 50 pop artists'..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-sm font-serif tracking-[0.05em]"
                style={{ color: 'hsl(30, 10%, 90%)', fontWeight: 300 }}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={isLoading || !searchQuery.trim()}
              className="px-8 py-3 text-sm font-serif tracking-[0.15em] uppercase rounded-none transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
              style={{ background: 'hsl(40, 50%, 55%)', color: 'hsl(30, 8%, 6%)', fontWeight: 500 }}
              onMouseEnter={(e) => { if (!isLoading && searchQuery.trim()) (e.currentTarget as HTMLElement).style.background = 'hsl(40, 60%, 60%)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'hsl(40, 50%, 55%)' }}
            >
              {isLoading ? (
                <span className="flex items-center gap-2 justify-center">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Searching
                </span>
              ) : (
                'Search Datasets'
              )}
            </button>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setFiltersOpen(prev => !prev)}
            className="flex items-center gap-2 mt-4 text-xs font-serif tracking-[0.1em] transition-colors"
            style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}
          >
            <FiFilter size={14} />
            <span>Filters</span>
            <FiChevronDown size={14} style={{ transform: filtersOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms' }} />
            {(filters.genre.length + filters.region.length + filters.datasetType.length + filters.license.length) > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] rounded-none" style={{ background: 'hsl(40, 50%, 55%)', color: 'hsl(30, 8%, 6%)', fontWeight: 500 }}>
                {filters.genre.length + filters.region.length + filters.datasetType.length + filters.license.length}
              </span>
            )}
          </button>

          {/* Filter Chips */}
          {filtersOpen && (
            <div className="mt-4 p-5 rounded-none border space-y-4" style={{ background: 'hsl(30, 6%, 9%)', borderColor: 'hsl(30, 6%, 20%)' }}>
              <div>
                <span className="text-[10px] font-serif tracking-[0.15em] uppercase block mb-2" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>Genre</span>
                <div className="flex flex-wrap gap-2">
                  {GENRE_OPTIONS.map((g) => (
                    <FilterChip key={g} label={g} active={filters.genre.includes(g)} onClick={() => toggleFilter('genre', g)} />
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-serif tracking-[0.15em] uppercase block mb-2" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>Region</span>
                <div className="flex flex-wrap gap-2">
                  {REGION_OPTIONS.map((r) => (
                    <FilterChip key={r} label={r} active={filters.region.includes(r)} onClick={() => toggleFilter('region', r)} />
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-serif tracking-[0.15em] uppercase block mb-2" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>Dataset Type</span>
                <div className="flex flex-wrap gap-2">
                  {DATASET_TYPE_OPTIONS.map((d) => (
                    <FilterChip key={d} label={d} active={filters.datasetType.includes(d)} onClick={() => toggleFilter('datasetType', d)} />
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-serif tracking-[0.15em] uppercase block mb-2" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>License</span>
                <div className="flex flex-wrap gap-2">
                  {LICENSE_OPTIONS.map((l) => (
                    <FilterChip key={l} label={l} active={filters.license.includes(l)} onClick={() => toggleFilter('license', l)} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ── Content Area ──────────────────────────────────────── */}
        <main className="max-w-6xl mx-auto px-6 pb-24">
          {/* Loading State */}
          {isLoading && (
            <div>
              <p className="text-center text-sm font-serif tracking-[0.1em] mb-6" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                Researching vocal datasets, metadata, and licensing...
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !isLoading && (
            <div className="max-w-lg mx-auto p-6 rounded-none border text-center" style={{ background: 'rgba(239, 68, 68, 0.08)', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
              <FiAlertCircle size={32} className="mx-auto mb-3" style={{ color: '#ef4444' }} />
              <p className="text-sm font-serif mb-4" style={{ color: '#ef4444', fontWeight: 400 }}>
                {error}
              </p>
              <button
                onClick={handleSearch}
                className="px-6 py-2 text-xs font-serif tracking-[0.15em] uppercase rounded-none border transition-colors"
                style={{ borderColor: 'rgba(239, 68, 68, 0.3)', color: '#ef4444', fontWeight: 400 }}
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !error && !displayData && (
            <div className="text-center py-20">
              <FiMusic size={48} className="mx-auto mb-4" style={{ color: 'hsl(30, 5%, 25%)' }} />
              <h3 className="text-lg font-serif tracking-[0.1em] mb-2" style={{ color: 'hsl(30, 10%, 90%)', fontWeight: 400 }}>
                Search for an artist to discover their vocal datasets
              </h3>
              <p className="text-xs font-serif tracking-[0.1em]" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                Enter an artist name or batch query to get started
              </p>
            </div>
          )}

          {/* Results */}
          {!isLoading && displayData && (
            <>
              {/* Results Summary Bar */}
              <div className="flex flex-wrap items-center gap-3 mb-8 p-4 rounded-none border" style={{ background: 'hsl(30, 6%, 9%)', borderColor: 'hsl(30, 6%, 20%)' }}>
                <div className="flex items-center gap-2 mr-2">
                  <FiDatabase size={14} style={{ color: 'hsl(40, 50%, 55%)' }} />
                  <span className="text-xs font-serif tracking-[0.1em] uppercase" style={{ color: 'hsl(40, 50%, 55%)', fontWeight: 500 }}>
                    Results
                  </span>
                </div>
                <StatBadge label="Artists" value={displayData?.total_artists ?? artists.length} />
                <StatBadge label="Vocal Tracks" value={displayData?.total_tracks_found ?? 0} />
                <StatBadge label="Clear Licensing" value={displayData?.tracks_with_clear_licensing ?? 0} />
                {displayData?.filters_applied && (
                  <div className="ml-auto flex flex-wrap items-center gap-2">
                    {displayData.filters_applied.genre && displayData.filters_applied.genre !== 'All' && (
                      <span className="text-[10px] font-serif tracking-[0.1em] px-2 py-0.5 rounded-none" style={{ background: 'hsl(30, 5%, 18%)', color: 'hsl(30, 8%, 55%)' }}>
                        {displayData.filters_applied.genre}
                      </span>
                    )}
                    {displayData.filters_applied.region && displayData.filters_applied.region !== 'All' && (
                      <span className="text-[10px] font-serif tracking-[0.1em] px-2 py-0.5 rounded-none" style={{ background: 'hsl(30, 5%, 18%)', color: 'hsl(30, 8%, 55%)' }}>
                        {displayData.filters_applied.region}
                      </span>
                    )}
                    {displayData.filters_applied.dataset_type && displayData.filters_applied.dataset_type !== 'All' && (
                      <span className="text-[10px] font-serif tracking-[0.1em] px-2 py-0.5 rounded-none" style={{ background: 'hsl(30, 5%, 18%)', color: 'hsl(30, 8%, 55%)' }}>
                        {displayData.filters_applied.dataset_type}
                      </span>
                    )}
                    {displayData.filters_applied.license_preference && displayData.filters_applied.license_preference !== 'Any' && displayData.filters_applied.license_preference !== 'All' && (
                      <span className="text-[10px] font-serif tracking-[0.1em] px-2 py-0.5 rounded-none" style={{ background: 'hsl(30, 5%, 18%)', color: 'hsl(30, 8%, 55%)' }}>
                        {displayData.filters_applied.license_preference}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Artist Cards Grid */}
              {artists.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {artists.map((artist, i) => (
                    <ArtistCard
                      key={`${artist?.artist_name ?? 'artist'}-${i}`}
                      artist={artist}
                      onClick={() => setSelectedArtist(artist)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-sm font-serif" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                    No artists found in results. Try a different search query.
                  </p>
                </div>
              )}
            </>
          )}
        </main>

        {/* ── Agent Status Footer ───────────────────────────────── */}
        <footer
          className="fixed bottom-0 left-0 right-0 px-6 py-3 flex items-center justify-between z-30"
          style={{
            background: 'hsla(30, 8%, 6%, 0.95)',
            backdropFilter: 'blur(12px)',
            borderTop: '1px solid hsl(30, 6%, 20%)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: activeAgentId ? 'hsl(40, 50%, 55%)' : 'hsl(30, 5%, 25%)',
                boxShadow: activeAgentId ? '0 0 8px hsl(40, 50%, 55%)' : 'none',
              }}
            />
            <div>
              <span className="text-[10px] font-serif tracking-[0.15em] uppercase" style={{ color: 'hsl(30, 8%, 55%)', fontWeight: 300 }}>
                Dataset Coordinator Manager
              </span>
              <span className="text-[10px] font-serif ml-2" style={{ color: 'hsl(30, 5%, 35%)', fontWeight: 300 }}>
                {activeAgentId ? 'Processing...' : 'Ready'}
              </span>
            </div>
          </div>
          <span className="text-[10px] font-serif tracking-[0.1em]" style={{ color: 'hsl(30, 5%, 30%)', fontWeight: 300 }}>
            Powered by Lyzr
          </span>
        </footer>

        {/* ── Detail Modal ──────────────────────────────────────── */}
        {selectedArtist && (
          <DetailModal
            artist={selectedArtist}
            onClose={() => setSelectedArtist(null)}
          />
        )}
      </div>
    </ErrorBoundary>
  )
}
