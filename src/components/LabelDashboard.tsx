'use client'

import { useState, useEffect, useRef } from 'react'
import { Session } from './AppWrapper'
import MainApp from './MainApp'
import DropTestEmbed from './DropTestEmbed'
import { artistProfiles, getArtistModalData, ArtistModalData } from '../data/artistProfiles'
import HoodModal from './HoodModal'
import type { HoodNode, ClusterZone, ScanEvent, BriefData } from './HoodModal'

interface Props {
  session: Session
  onLogout: () => void
  onDropTest: () => void
}

type Tab = 'first' | 'hood' | 'roster' | 'campaigns'

const S = {
  bg: '#0A0A0A', card: '#141414', card2: '#1C1C1C',
  accent: '#AAFF45', amber: '#FFB830', blue: '#4A9EFF',
  green: '#44CC77', white: '#F5F5F5', muted: '#AAAAAA', border: '#2A2A2A',
}

const MAVIN_ARTISTS = [
  { handle: '@ayrastarr', name: 'Ayra Starr', deo: 94, cluster: 'Afrobeats Pop', color: '#ff6b00', letter: 'A' },
  { handle: '@heisrema', name: 'Rema', deo: 91, cluster: 'Afrobeats Fusion', color: '#7b2fbe', letter: 'R' },
  { handle: '@johnnydrille', name: 'Johnny Drille', deo: 90, cluster: 'Indie Soul', color: '#0066cc', letter: 'J' },
  { handle: '@ladipoe', name: 'Ladipoe', deo: 88, cluster: 'Rap / Spoken Word', color: '#cc4400', letter: 'L' },
  { handle: '@thislovn', name: 'Lovn', deo: 85, cluster: 'Afro R&B', color: '#00aa44', letter: 'V' },
  { handle: '@iam_magixx', name: 'Magixx', deo: 82, cluster: 'Afropop', color: '#cc0066', letter: 'M' },
  { handle: '@itsbayanni', name: 'Bayanni', deo: 79, cluster: 'Afropop', color: '#0099aa', letter: 'B' },
  { handle: '@boyspyce', name: 'Boy Spyce', deo: 76, cluster: 'Indie Afrobeats', color: '#884400', letter: 'S' },
  { handle: '@cupidfszn', name: 'Cupid', deo: 71, cluster: 'Street Afropop', color: '#555555', letter: 'C', amber: true },
]

const MAVIN_POSITIONS = [
  { x: '50%', y: '45%', a: MAVIN_ARTISTS[0], main: true },
  { x: '28%', y: '28%', a: MAVIN_ARTISTS[1] },
  { x: '70%', y: '25%', a: MAVIN_ARTISTS[2] },
  { x: '18%', y: '55%', a: MAVIN_ARTISTS[3] },
  { x: '78%', y: '55%', a: MAVIN_ARTISTS[4] },
  { x: '35%', y: '72%', a: MAVIN_ARTISTS[5] },
  { x: '62%', y: '70%', a: MAVIN_ARTISTS[6] },
  { x: '82%', y: '38%', a: MAVIN_ARTISTS[7] },
  { x: '22%', y: '78%', a: MAVIN_ARTISTS[8] },
]

const MAVIN_CLUSTERS = [
  { label: 'Afrobeats', color: '#ff6b00', members: [0, 1] },
  { label: 'Indie / Soul', color: '#0066cc', members: [2] },
  { label: 'Rap', color: '#cc4400', members: [3] },
  { label: 'Afro R&B', color: '#00aa44', members: [4] },
  { label: 'Afropop', color: '#cc0066', members: [5, 6] },
  { label: 'Street', color: '#555555', members: [7, 8] },
]

const MAVIN_CONNECTIONS = [[0,1],[0,2],[1,3],[0,4],[5,6],[7,8]]

const MAVIN_CAMPAIGNS = [
  { artists: '@ayrastarr', title: 'Spotify Afrobeats Spotlight S2', status: 'BRIEFING', statusColor: '#4A9EFF', creators: 3, starts: 'In 5 days' },
  { artists: '@heisrema · @johnnydrille', title: 'Apple Music Africa Push', status: 'ACTIVE', statusColor: '#44CC77', creators: 2, progress: 50, week: 'Week 2 of 4' },
  { artists: '@ayrastarr · @itsbayanni · @iam_magixx', title: 'TikTok Afrobeats Challenge', status: 'ACTIVE', statusColor: '#44CC77', creators: 3, progress: 33, week: 'Week 1 of 3' },
]

// ── Wordmark ─────────────────────────────────────────────────────────────────
function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <span
      style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.15em', color: '#fff', cursor: 'pointer' }}
      onClick={onClick}
    >
      NAB<span style={{ position: 'relative', display: 'inline-block' }}>O<span style={{ position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', background: S.accent, left: '50%', top: '52%', transform: 'translate(-50%,-50%)' }} /></span>RHOOD
    </span>
  )
}

// ── DropTestBtn ───────────────────────────────────────────────────────────────
function DropTestBtn({ onClick }: { onClick: () => void }) {
  return (
    <>
      <style>{`@keyframes ldDtGlow{0%,100%{box-shadow:0 0 8px rgba(170,255,69,0.4);}50%{box-shadow:0 0 20px rgba(170,255,69,0.8);}}`}</style>
      <button onClick={onClick} style={{
        background: 'rgba(170,255,69,0.08)', border: '1px solid rgba(170,255,69,0.4)',
        borderRadius: '8px', padding: '6px 14px', color: S.accent,
        fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px',
        letterSpacing: '0.06em', cursor: 'pointer',
        animation: 'ldDtGlow 2s ease-in-out infinite',
      }}>↓ Drop Test</button>
    </>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function LabelNav({ tab, setTab, onLogout, onDropTest }: { tab: Tab; setTab: (t: Tab) => void; onLogout: () => void; onDropTest: () => void }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${S.border}`, display: 'flex',
      alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', height: '60px',
    }}>
      <Wordmark onClick={() => setTab('first')} />

      <div style={{ display: 'flex', gap: '4px', background: '#080808', border: '1px solid #181818', borderRadius: '20px', padding: '3px' }}>
        {[
          { id: 'hood' as Tab, label: 'HOOD' },
          { id: 'roster' as Tab, label: 'ROSTER' },
          { id: 'campaigns' as Tab, label: 'CAMPAIGNS' },
        ].map(item => (
          <button key={item.id} onClick={() => setTab(item.id)} style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px',
            letterSpacing: '0.08em', padding: '5px 14px', borderRadius: '16px',
            border: 'none', background: tab === item.id ? 'rgba(170,255,69,0.1)' : 'transparent',
            color: tab === item.id ? S.accent : '#444', cursor: 'pointer', transition: 'all 0.15s',
          }}>{item.label}</button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <DropTestBtn onClick={onDropTest} />
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <span style={{ fontSize: '18px' }}>🔔</span>
          <span style={{
            position: 'absolute', top: '-4px', right: '-6px',
            background: S.accent, color: '#080808', borderRadius: '999px',
            fontSize: '9px', fontWeight: 800, padding: '1px 4px', fontFamily: "'Syne', sans-serif",
          }}>5</span>
        </div>

        <div ref={ref} style={{ position: 'relative' }}>
          <div onClick={() => setDropdownOpen(!dropdownOpen)} style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: '#1C1C1C', border: `2px solid ${S.accent}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px',
            color: S.accent, cursor: 'pointer',
          }}>MR</div>

          {dropdownOpen && (
            <div style={{
              position: 'absolute', top: '44px', right: 0,
              background: '#141414', border: `1px solid ${S.border}`,
              borderRadius: '12px', padding: '8px', minWidth: '180px', zIndex: 200,
            }}>
              <div style={{ padding: '8px 12px 12px', borderBottom: `1px solid ${S.border}`, marginBottom: '4px' }}>
                <div style={{ fontSize: '12px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>Mavin Records</div>
              </div>
              {['Account Settings', 'Billing', 'Team Members'].map(item => (
                <button key={item} style={{
                  display: 'block', width: '100%', padding: '8px 12px',
                  background: 'none', border: 'none', color: S.muted, fontSize: '13px',
                  textAlign: 'left', cursor: 'pointer', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif",
                  transition: 'background 0.15s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#1C1C1C')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                >{item}</button>
              ))}
              <div style={{ height: '1px', background: S.border, margin: '4px 0' }} />
              <button onClick={onLogout} style={{
                display: 'block', width: '100%', padding: '8px 12px',
                background: 'none', border: 'none', color: '#ff6060', fontSize: '13px',
                textAlign: 'left', cursor: 'pointer', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif",
              }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,96,96,0.08)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'none')}
              >Sign out</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

// ── Card helpers ──────────────────────────────────────────────────────────────
function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px', ...style }}>{children}</div>
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '16px' }}>{children}</div>
}

// ── RosterHoodModal — now delegates to shared HoodModal ───────────────────────
function RosterHoodModal({ open, onClose, artistHandle, initialTab }: { open: boolean; onClose: () => void; artistHandle?: string | null; initialTab?: 'map' | 'scan' | 'brief' }) {
  const artistModalData: ArtistModalData | null = artistHandle ? getArtistModalData(artistHandle) : null
  const artistModalProfile = artistHandle ? artistProfiles[artistHandle.replace('@', '').toLowerCase()] : null
  const isArtistMode = !!(artistModalData && artistModalProfile)

  // Build HoodModal props based on mode
  const rosterNodes: HoodNode[] = MAVIN_ARTISTS.map((a, i) => ({
    handle: a.handle,
    letter: a.letter,
    color: (a as typeof a & { amber?: boolean }).amber ? S.amber : a.color,
    x: MAVIN_POSITIONS[i]?.x ?? '50%',
    y: MAVIN_POSITIONS[i]?.y ?? '50%',
    deo: a.deo,
    cluster: a.cluster,
  }))

  const rosterClusterZones: ClusterZone[] = MAVIN_CLUSTERS.map((cl, i) => {
    const positions = [
      { cx: '40%', cy: '35%', rx: '20%', ry: '16%' },
      { cx: '70%', cy: '30%', rx: '14%', ry: '12%' },
      { cx: '22%', cy: '55%', rx: '12%', ry: '14%' },
      { cx: '78%', cy: '55%', rx: '12%', ry: '14%' },
      { cx: '50%', cy: '72%', rx: '18%', ry: '12%' },
      { cx: '25%', cy: '75%', rx: '12%', ry: '10%' },
    ]
    const pos = positions[i] ?? { cx: '50%', cy: '50%', rx: '15%', ry: '12%' }
    return { label: cl.label, color: cl.color, ...pos }
  })

  const rosterScanEvents: ScanEvent[] = [
    { badge: 'RISING', color: S.green, text: '@ayrastarr Bedroom Acoustic format up +312% — post now', time: 'just now' },
    { badge: 'OVERLAP', color: S.amber, text: '@heisrema and @ayrastarr competing in same Afrobeats Pop cluster', time: '2h ago' },
    { badge: 'OPPORTUNITY', color: S.accent, text: 'Fan Reaction Compilations gap — 0 Mavin artists own it (+180%)', time: '4h ago' },
    { badge: 'ALERT', color: '#ff4040', text: '@cupidfszn DEO at 71 — needs content strategy review', time: '6h ago' },
    { badge: 'CLUSTER', color: S.blue, text: 'Indie Soul cluster quieting — window closing for @johnnydrille', time: '10h ago' },
    { badge: 'MATCH', color: S.green, text: 'Spotify Africa RFP: @ladipoe and @heisrema are strong matches', time: '1d ago' },
  ]

  const rosterBriefData: BriefData = {
    deo: 84,
    cluster: 'Afrobeats Multi-Cluster',
    trend: '+5 clusters active',
    contentGaps: [
      { pct: '+180%', label: 'Fan Reaction Compilations' },
      { pct: '+240%', label: 'Studio BTS Series' },
      { pct: '+155%', label: 'Origin Story Narrative' },
    ],
    recommendedFormats: [
      { format: 'Bedroom Acoustic (Ayra Starr)', badge: 'RISING 🔥', badgeColor: S.green },
      { format: 'Challenge Format (Bayanni/Magixx)', badge: 'TRENDING', badgeColor: S.blue },
      { format: 'Origin Story (Ladipoe)', badge: 'STABLE', badgeColor: S.muted },
    ],
  }

  // Artist mode data
  let artistNodes: HoodNode[] = []
  let artistClusterZones: ClusterZone[] = []
  let artistScanEvents: ScanEvent[] = []
  let artistBriefData: BriefData | undefined

  if (isArtistMode && artistModalData && artistModalProfile) {
    artistNodes = artistModalData.hoodMapNodes.map((node, i) => {
      const positions = [{ x: '30%', y: '22%' }, { x: '72%', y: '20%' }, { x: '18%', y: '70%' }, { x: '80%', y: '64%' }]
      const pos = positions[i] ?? { x: '50%', y: '30%' }
      return {
        handle: node.handle,
        letter: node.handle.charAt(1).toUpperCase(),
        color: node.color,
        x: pos.x,
        y: pos.y,
        deo: 0,
        cluster: '',
        followers: node.followers,
      }
    })

    artistClusterZones = [{
      label: artistModalData.briefCluster,
      color: S.accent,
      cx: '50%', cy: '46%', rx: '25%', ry: '18%',
    }]

    artistScanEvents = artistModalData.scanDetections.map(det => ({
      badge: det.badge,
      color: det.badgeColor === 'blue' ? S.blue : det.badgeColor === 'green' ? S.green : S.amber,
      text: det.headline + (det.detail ? ' — ' + det.detail : ''),
      time: det.time,
    }))

    artistBriefData = {
      deo: artistModalData.briefScore,
      cluster: artistModalData.briefCluster,
      trend: artistModalProfile.clusterTrend,
      contentGaps: artistModalProfile.contentGaps.map(g => ({ pct: '', label: g.title })),
      recommendedFormats: artistModalProfile.similarFormats.map(f => ({ format: f, badge: 'MATCH', badgeColor: S.accent })),
    }
  }

  const modalTitle = isArtistMode
    ? `${artistHandle} — HOOD`
    : 'Mavin Records — FULL HOOD'

  const centerNodeData = isArtistMode
    ? { letter: artistHandle?.charAt(1).toUpperCase() ?? 'A', label: artistHandle ?? '', color: S.accent }
    : { letter: 'MR', label: 'Mavin Records', color: S.accent }

  return (
    <HoodModal
      open={open}
      onClose={onClose}
      initialTab={initialTab}
      title={modalTitle}
      centerNode={centerNodeData}
      nodes={isArtistMode ? artistNodes : rosterNodes}
      clusterZones={isArtistMode ? artistClusterZones : rosterClusterZones}
      unclaimedZone={isArtistMode
        ? { text: artistModalData?.unclaimedZone ?? '', x: '82%', y: '20%' }
        : { text: '+180% · Fan Reaction Compilations · unclaimed', x: '82%', y: '18%' }
      }
      scanEvents={isArtistMode ? artistScanEvents : rosterScanEvents}
      briefData={isArtistMode ? artistBriefData : rosterBriefData}
    />
  )
}

// ── Existing hood-tab sub-components ─────────────────────────────────────────
function RosterHoodMapCard({ onOpen }: { onOpen: () => void }) {
  return (
    <Card>
      <CardTitle>Roster Hood Map</CardTitle>
      <div style={{ position: 'relative', height: '220px', background: '#0D0D0D', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 45%, ${S.accent}06 0%, transparent 60%)` }} />
        {MAVIN_POSITIONS.map(({ x, y, a, main }) => (
          <div key={a.handle} style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', zIndex: main ? 3 : 1 }}>
            <div style={{ width: main ? '40px' : '30px', height: main ? '40px' : '30px', borderRadius: '50%', background: `${a.color}25`, border: `${main ? 2 : 1}px solid ${(a as typeof a & { amber?: boolean }).amber ? S.amber : a.color}88`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: main ? '13px' : '10px', color: (a as typeof a & { amber?: boolean }).amber ? S.amber : a.color, boxShadow: main ? `0 0 16px ${a.color}33` : 'none' }}>{a.letter}</div>
            <span style={{ fontSize: '8px', color: '#666', whiteSpace: 'nowrap', fontFamily: "'Syne', sans-serif" }}>{a.handle}</span>
          </div>
        ))}
      </div>
      <button style={{ width: '100%', background: 'transparent', border: `1px solid ${S.accent}50`, borderRadius: '8px', padding: '8px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.08em', cursor: 'pointer', transition: 'background 0.15s' }}
        onMouseEnter={e => (e.currentTarget.style.background = `${S.accent}10`)}
        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        onClick={onOpen}
      >OPEN FULL HOOD →</button>
    </Card>
  )
}

function DeoOverview() {
  return (
    <Card>
      <CardTitle>Roster DEO Overview</CardTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {MAVIN_ARTISTS.map((a, i) => (
          <div key={a.handle} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: `${a.color}20`, border: `1px solid ${a.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '9px', color: a.color, flexShrink: 0 }}>{a.letter}</div>
            <span style={{ flex: 1, fontSize: '12px', color: i === 0 ? S.white : '#ccc', fontFamily: "'DM Sans', sans-serif" }}>{a.handle}</span>
            <div style={{ width: '80px', height: '4px', background: '#1C1C1C', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${a.deo}%`, background: (a as typeof a & { amber?: boolean }).amber ? S.amber : S.accent, borderRadius: '2px' }} />
            </div>
            <span style={{ fontSize: '11px', fontFamily: "'Syne', sans-serif", fontWeight: 800, color: (a as typeof a & { amber?: boolean }).amber ? S.amber : S.accent, width: '28px', textAlign: 'right', flexShrink: 0 }}>{a.deo}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

function LiveScan() {
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white }}>Hood Scan — Live</div>
        <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${S.green}15`, border: `1px solid ${S.green}40`, color: S.green, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>● LIVE</span>
      </div>
      {[
        { badge: 'RISING 🔥', color: S.green, text: '@ayrastarr format gaining +94% in Afrobeats Pop', time: '3m ago' },
        { badge: 'NEW ENTRY', color: S.blue, text: '@heisrema entered Fusion Afrobeats cluster', time: '41m ago' },
        { badge: 'OPPORTUNITY', color: S.amber, text: 'Studio BTS format unclaimed — @iam_magixx fit: 91%', time: '2h ago' },
      ].map((s, i) => (
        <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', paddingBottom: '12px', borderBottom: i < 2 ? '1px solid #111' : 'none', marginBottom: i < 2 ? '12px' : 0 }}>
          <span style={{ flexShrink: 0, display: 'inline-block', padding: '2px 6px', borderRadius: '4px', background: `${s.color}15`, border: `1px solid ${s.color}40`, color: s.color, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800, marginTop: '2px', whiteSpace: 'nowrap' }}>{s.badge}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '12px', color: '#ccc', lineHeight: 1.45, marginBottom: '2px' }}>{s.text}</div>
            <div style={{ fontSize: '10px', color: '#444' }}>{s.time}</div>
          </div>
        </div>
      ))}
      <button style={{ background: 'none', border: 'none', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.08em', cursor: 'pointer', padding: 0, marginTop: '12px' }}>SEE ALL DETECTIONS →</button>
    </Card>
  )
}

function ArtistProfiles() {
  const [showAddModal, setShowAddModal] = useState(false)
  return (
    <Card style={{ maxHeight: '600px', overflowY: 'auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white }}>Artist Profiles</div>
        <button onClick={() => setShowAddModal(true)} style={{ background: 'transparent', border: `1px solid ${S.border}`, borderRadius: '8px', padding: '4px 10px', color: S.muted, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer' }}>+ Add artist</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {MAVIN_ARTISTS.map(a => (
          <div key={a.handle} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '10px', background: S.card2, border: '1px solid #222' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: `${a.color}25`, border: `1px solid ${a.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', color: a.color, flexShrink: 0 }}>{a.letter}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{a.handle}</div>
              <div style={{ fontSize: '11px', color: '#555', marginTop: '1px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.cluster}</div>
            </div>
            <span style={{ padding: '2px 7px', borderRadius: '999px', background: (a as typeof a & { amber?: boolean }).amber ? `${S.amber}15` : `${S.accent}12`, border: `1px solid ${(a as typeof a & { amber?: boolean }).amber ? S.amber : S.accent}40`, color: (a as typeof a & { amber?: boolean }).amber ? S.amber : S.accent, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 800, flexShrink: 0 }}>DEO {a.deo}</span>
          </div>
        ))}
      </div>
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300 }} onClick={() => setShowAddModal(false)}>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '28px', width: '360px' }} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px', color: S.white, marginBottom: '20px' }}>Add Artist</div>
            <input placeholder="@handle" style={{ width: '100%', background: S.card2, border: `1px solid ${S.border}`, borderRadius: '8px', padding: '12px', color: S.white, fontSize: '14px', outline: 'none', boxSizing: 'border-box', fontFamily: "'DM Sans', sans-serif" }} />
            <button style={{ marginTop: '16px', width: '100%', background: S.accent, border: 'none', borderRadius: '8px', padding: '12px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', letterSpacing: '0.08em', cursor: 'pointer' }}>ADD TO ROSTER</button>
          </div>
        </div>
      )}
    </Card>
  )
}

function SharedOpportunities() {
  return (
    <Card>
      <CardTitle>Shared Opportunities</CardTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[
          { format: 'Studio BTS Series', growth: '+240%', artists: '@ayrastarr · @heisrema', opp: '94%' },
          { format: 'Afrobeats Challenge Format', growth: '+180%', artists: '@itsbayanni · @iam_magixx · @cupidfszn', opp: '82%' },
          { format: 'Origin Story Narrative', growth: '+155%', artists: '@johnnydrille · @ladipoe', opp: '78%' },
        ].map((o, i) => (
          <div key={i} style={{ padding: '12px', background: S.card2, borderRadius: '10px', border: '1px solid #222' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{o.format}</span>
              <span style={{ fontSize: '11px', fontWeight: 800, color: S.accent, fontFamily: "'Syne', sans-serif", flexShrink: 0, marginLeft: '8px' }}>{o.growth}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#555', marginBottom: '6px' }}>{o.artists}</div>
            <div style={{ fontSize: '10px', color: '#444' }}>Opportunity score: <span style={{ color: S.accent }}>{o.opp}</span></div>
          </div>
        ))}
      </div>
      <button style={{ background: 'none', border: 'none', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.08em', cursor: 'pointer', padding: 0, marginTop: '12px' }}>SEE ALL →</button>
    </Card>
  )
}

// ── Campaigns tab ─────────────────────────────────────────────────────────────
// ── Campaign detail view ──────────────────────────────────────────────────────
const CAMPAIGN_DETAIL_DNA = [
  ['Visual Style', 'Bold, high-contrast Afrobeats aesthetics with warm tones'],
  ['Editing Pattern', 'Fast cuts synced to beat drops, 15–30s ideal length'],
  ['Audio Pattern', 'Afrobeats Pop with vocal hooks front-loaded'],
  ['Caption Structure', 'Hook phrase + artist tag + streaming CTA'],
  ['Emotional Tone', 'Celebratory, aspirational, community pride'],
  ['Niche Classification', 'Afrobeats Pop / Pan-African Sound'],
] as [string, string][]

const CAMPAIGN_CLUSTERS = [
  { name: 'Afrobeats Pop', trend: '+312%', creators: ['@ayrastarr', '@heisrema', '@ladipoe'], variations: ['Dance challenge edits', 'Vocal harmony cuts', 'Street reaction clips'], active: true },
  { name: 'Pan-African Sound', trend: '+180%', creators: ['@ladipoe', '@heisrema'], variations: ['Multilingual verses', 'Diaspora collabs', 'Heritage visuals'], active: false },
  { name: 'New Wave Afro', trend: '+155%', creators: ['@ayrastarr'], variations: ['Gen-Z slang hooks', 'Minimal beat drops', 'Mirror selfie style'], active: false },
  { name: 'Classic Afrobeats', trend: 'Peak', creators: ['@heisrema', '@ladipoe'], variations: ['Live session clips', 'Stage performance cuts', 'Fan tribute edits'], active: false },
]

const CAMPAIGN_GAPS = [
  { growth: '+240%', format: 'Behind-the-scenes studio sessions', why: 'Audience wants process content — none of the 3 artists are posting BTS during this campaign window.', opp: '96%' },
  { growth: '+185%', format: 'Fan reaction compilation reels', why: 'Reaction content is surging across Afrobeats. @ayrastarr has the fanbase to own this.', opp: '78%' },
  { growth: '+140%', format: 'Multilingual verse drops', why: '@ladipoe\'s Yoruba-English style maps perfectly to this underserved format trend.', opp: '65%' },
]

const CAMPAIGN_ARTISTS = [
  { letter: 'A', color: S.accent, handle: '@ayrastarr', posts: 12, reach: '4.8M', eng: '96%', deo: 94 },
  { letter: 'H', color: S.blue, handle: '@heisrema', posts: 8, reach: '2.4M', eng: '88%', deo: 87 },
  { letter: 'L', color: S.amber, handle: '@ladipoe', posts: 9, reach: '3.1M', eng: '82%', deo: 82 },
]

const CAMPAIGN_CONTENT_SCROLL = [
  { gradient: 'linear-gradient(135deg,#1a0a2e,#3d1f6e)', letter: 'A', handle: '@ayrastarr', views: '4.8M', eng: '96%', badge: 'TOP PERFORMER' },
  { gradient: 'linear-gradient(135deg,#001a33,#003d7a)', letter: 'H', handle: '@heisrema', views: '2.4M', eng: '88%', badge: 'TRENDING' },
  { gradient: 'linear-gradient(135deg,#1a0a00,#3d2200)', letter: 'L', handle: '@ladipoe', views: '3.1M', eng: '82%', badge: 'RISING' },
  { gradient: 'linear-gradient(135deg,#001a10,#003d25)', letter: 'A', handle: '@ayrastarr', views: '1.9M', eng: '79%', badge: 'VIRAL' },
  { gradient: 'linear-gradient(135deg,#1a1a00,#3d3d00)', letter: 'H', handle: '@heisrema', views: '2.1M', eng: '85%', badge: 'HOT' },
]

function CampaignDetailView({ onBack }: { onBack: () => void }) {
  return (
    <div style={{ padding: '32px 32px 80px', maxWidth: '1200px', margin: '0 auto' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', cursor: 'pointer', padding: 0, marginBottom: '24px' }}>← Back to Campaigns</button>

      {/* Campaign identity card */}
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '28px', marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <span style={{ padding: '3px 10px', borderRadius: '999px', background: `${S.blue}18`, color: S.blue, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800, border: `1px solid ${S.blue}40`, letterSpacing: '0.08em' }}>BRIEFING</span>
              <span style={{ fontSize: '11px', color: '#555' }}>Starts in 5 days</span>
            </div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '22px', color: S.white, marginBottom: '4px' }}>Spotify Afrobeats Spotlight S2</div>
            <div style={{ fontSize: '13px', color: S.muted, marginBottom: '16px' }}>Partner: Spotify Africa · 3 artists</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {CAMPAIGN_ARTISTS.map(a => (
                <div key={a.handle} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: S.card2, border: `1px solid ${S.border}`, borderRadius: '999px', padding: '4px 10px 4px 4px' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: `${a.color}20`, border: `1px solid ${a.color}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '8px', color: a.color }}>{a.letter}</div>
                  <span style={{ fontSize: '11px', color: S.white, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{a.handle}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            {[['Total Reach', '10.3M'], ['Avg Engagement', '89%'], ['Avg DEO', '88']].map(([label, val]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '22px', color: S.accent }}>{val}</div>
                <div style={{ fontSize: '10px', color: '#555', marginTop: '2px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: '20px' }}>
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Campaign Content DNA */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>Campaign Content DNA</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {CAMPAIGN_DETAIL_DNA.map(([label, value]) => (
                <div key={label} style={{ background: S.card2, border: '1px solid #252525', borderRadius: '10px', padding: '12px 14px' }}>
                  <div style={{ fontSize: '9px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '5px' }}>{label}</div>
                  <div style={{ fontSize: '12px', color: S.white, lineHeight: 1.4 }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Campaign Cluster Map */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>Campaign Cluster Map</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {CAMPAIGN_CLUSTERS.map((cl) => (
                <div key={cl.name} style={{ background: cl.active ? 'linear-gradient(135deg,#0f1a00,#0d1300)' : S.card2, border: `1px solid ${cl.active ? S.accent + '55' : '#252525'}`, borderRadius: '12px', padding: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <div style={{ fontSize: '11px', color: S.white, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{cl.name}</div>
                    {cl.active && <span style={{ fontSize: '8px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, background: `${S.accent}15`, padding: '1px 6px', borderRadius: '4px', border: `1px solid ${S.accent}40` }}>● YOUR CLUSTER</span>}
                  </div>
                  <div style={{ fontSize: '10px', color: cl.active ? S.accent : S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '8px' }}>{cl.trend}</div>
                  <div style={{ fontSize: '8px', color: '#555', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>CREATORS</div>
                  {cl.creators.map(c => (
                    <div key={c} style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: cl.active ? S.accent : '#444', flexShrink: 0, display: 'inline-block' }} />
                      <span style={{ fontSize: '10px', color: cl.active ? S.white : '#666' }}>{c}</span>
                    </div>
                  ))}
                  <div style={{ height: '1px', background: '#252525', margin: '8px 0' }} />
                  <div style={{ fontSize: '8px', color: '#555', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>EMERGING VARIATIONS</div>
                  {cl.variations.map(v => (
                    <div key={v} style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', marginBottom: '2px' }}>
                      <span style={{ color: cl.active ? S.accent : '#444', fontSize: '9px', flexShrink: 0, marginTop: '1px' }}>▸</span>
                      <span style={{ fontSize: '10px', color: cl.active ? '#ccc' : '#555', lineHeight: 1.3 }}>{v}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Content Gap Analysis */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>Content Gap Analysis for This Campaign</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {CAMPAIGN_GAPS.map((g) => (
                <div key={g.format} style={{ background: S.card2, borderRadius: '12px', padding: '16px', borderLeft: `3px solid ${S.accent}` }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '26px', color: S.accent, flexShrink: 0, lineHeight: 1 }}>{g.growth}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', color: S.white, marginBottom: '4px' }}>{g.format}</div>
                      <div style={{ fontSize: '12px', color: '#777', lineHeight: 1.5, marginBottom: '10px' }}>{g.why}</div>
                      <div style={{ fontSize: '9px', color: '#555', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em', marginBottom: '5px' }}>OPPORTUNITY SCORE · {g.opp}</div>
                      <div style={{ height: '3px', background: '#1a1a1a', borderRadius: '2px', overflow: 'hidden', marginBottom: '10px' }}>
                        <div style={{ height: '100%', width: g.opp, background: `linear-gradient(90deg, ${S.accent}, transparent)`, borderRadius: '2px' }} />
                      </div>
                      <button style={{ background: 'none', border: `1px solid ${S.accent}40`, borderRadius: '6px', padding: '4px 12px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '9px', letterSpacing: '0.08em', cursor: 'pointer' }}>EXPLORE →</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Campaign Content Performance scroll */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>Campaign Content Performance</div>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
              {CAMPAIGN_CONTENT_SCROLL.map((card, i) => (
                <div key={i} style={{ flexShrink: 0, width: '140px', borderRadius: '14px', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}>
                  <div style={{ width: '140px', aspectRatio: '9/14', background: card.gradient, position: 'relative', display: 'flex', alignItems: 'flex-end' }}>
                    <div style={{ position: 'absolute', top: '8px', left: '8px', padding: '2px 7px', borderRadius: '4px', background: 'rgba(0,0,0,0.7)', border: `1px solid ${S.accent}40`, color: S.accent, fontSize: '7px', fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: '0.06em' }}>{card.badge}</div>
                    <div style={{ position: 'absolute', bottom: '8px', left: '8px', right: '8px' }}>
                      <div style={{ fontSize: '13px', color: S.white, fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>{card.views}</div>
                      <div style={{ fontSize: '9px', color: '#aaa' }}>views</div>
                    </div>
                  </div>
                  <div style={{ background: '#0f0f0f', padding: '8px 10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
                      <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: `${CAMPAIGN_ARTISTS.find(a => a.handle === card.handle)?.color ?? S.accent}25`, border: `1px solid ${CAMPAIGN_ARTISTS.find(a => a.handle === card.handle)?.color ?? S.accent}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '7px', fontFamily: "'Syne', sans-serif", fontWeight: 800, color: CAMPAIGN_ARTISTS.find(a => a.handle === card.handle)?.color ?? S.accent, flexShrink: 0 }}>{card.letter}</div>
                      <span style={{ fontSize: '10px', color: S.white, fontFamily: "'Syne', sans-serif", fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{card.handle}</span>
                    </div>
                    <div style={{ fontSize: '10px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>{card.eng} eng.</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTAs */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ flex: 1, padding: '13px', background: 'transparent', border: `1.5px solid ${S.accent}`, borderRadius: '12px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: 'pointer', textTransform: 'uppercase' as const }}>See Campaign Hood Map →</button>
            <button style={{ flex: 1, padding: '13px', background: S.accent, border: 'none', borderRadius: '12px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: 'pointer', textTransform: 'uppercase' as const }}>See Campaign Strategy Brief →</button>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Artist Rankings */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>Artist Content Rankings</div>
            {CAMPAIGN_ARTISTS.map((a, i) => (
              <div key={a.handle} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: i < CAMPAIGN_ARTISTS.length - 1 ? `1px solid ${S.border}` : 'none' }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: '#333', width: '16px', flexShrink: 0 }}>{i + 1}</span>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: `${a.color}20`, border: `2px solid ${a.color}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: a.color, flexShrink: 0 }}>{a.letter}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: S.white, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '2px' }}>{a.handle}</div>
                  <div style={{ fontSize: '10px', color: '#555' }}>{a.posts} posts · {a.reach} reach</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '13px', color: a.color, fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>{a.eng}</div>
                  <div style={{ fontSize: '9px', color: '#555' }}>eng.</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: '16px', padding: '12px', background: S.card2, borderRadius: '10px' }}>
              <div style={{ fontSize: '10px', color: '#555', marginBottom: '4px' }}>Campaign Avg DEO</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ flex: 1, height: '6px', background: '#1a1a1a', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: '88%', background: S.accent, borderRadius: '3px' }} />
                </div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px', color: S.accent }}>88</span>
              </div>
            </div>
          </div>

          {/* Campaign Cluster Insights */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>Campaign Cluster Insights</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { badge: 'RISING', color: S.green, text: '@ayrastarr Afrobeats Pop format up +312% — align content now', time: 'just now' },
                { badge: 'OVERLAP', color: S.amber, text: '@heisrema and @ayrastarr share the Afrobeats Pop cluster — coordinate drops', time: '1h ago' },
                { badge: 'GAP', color: S.accent, text: 'BTS studio content gap — no artists posting, +240% trend unclaimed', time: '3h ago' },
                { badge: 'MATCH', color: S.blue, text: '@ladipoe multilingual style perfectly matches emerging variation trend', time: '5h ago' },
              ].map((e, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '12px', background: `${e.color}06`, borderRadius: '10px', border: `1px solid ${e.color}18` }}>
                  <span style={{ flexShrink: 0, display: 'inline-block', padding: '2px 6px', borderRadius: '4px', background: `${e.color}15`, border: `1px solid ${e.color}40`, color: e.color, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800, marginTop: '1px' }}>{e.badge}</span>
                  <div>
                    <div style={{ fontSize: '12px', color: '#ccc', lineHeight: 1.45, marginBottom: '2px' }}>{e.text}</div>
                    <div style={{ fontSize: '10px', color: '#444' }}>{e.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Similar artists in cluster */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>Trending Formats in Cluster</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['Dance challenge edits', 'Vocal harmony cuts', 'Street reaction clips', 'Afrobeats mashup reels', 'Verse preview drops', 'Live performance BTS'].map(f => (
                <span key={f} style={{ padding: '5px 12px', borderRadius: '999px', background: '#1a1a1a', border: `1px solid ${S.border}`, color: S.muted, fontSize: '11px', fontFamily: "'DM Sans', sans-serif" }}>{f}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CampaignsTab() {
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null)

  if (selectedCampaign) {
    return <CampaignDetailView onBack={() => setSelectedCampaign(null)} />
  }

  return (
    <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: S.white }}>Campaigns</h1>
        <button style={{ background: S.accent, border: 'none', borderRadius: '8px', padding: '10px 18px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: 'pointer' }}>+ New Campaign</button>
      </div>
      <p style={{ color: S.muted, fontSize: '14px', marginBottom: '32px' }}>Active partnerships and deals</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.12em', color: S.green, marginBottom: '16px', textTransform: 'uppercase' }}>● ACTIVE</div>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '18px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: S.white, fontFamily: "'DM Sans', sans-serif", marginBottom: '6px' }}>Spotify Afrobeats Spotlight S2</div>
            <div style={{ fontSize: '11px', color: '#555', marginBottom: '10px' }}>Partner: Spotify Africa</div>
            <div style={{ fontSize: '11px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '8px' }}>@ayrastarr · @heisrema · @ladipoe</div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
              <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${S.blue}15`, color: S.blue, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, border: `1px solid ${S.blue}40` }}>BRIEFING</span>
              <span style={{ fontSize: '11px', color: '#555' }}>Starts in 5 days</span>
            </div>
            <button onClick={() => setSelectedCampaign('spotify-spotlight')} style={{ background: 'none', border: 'none', color: S.accent, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em', cursor: 'pointer', padding: 0 }}>VIEW CAMPAIGN →</button>
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.12em', color: S.amber, marginBottom: '16px', textTransform: 'uppercase' }}>● IN PROGRESS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { id: 'apple-music', title: 'Apple Music Africa Push', partner: 'Apple Music', artists: '@heisrema · @johnnydrille', week: 'WEEK 2 OF 4', progress: 50, deo: 90 },
              { id: 'tiktok-challenge', title: 'TikTok Afrobeats Challenge', partner: 'TikTok Nigeria', artists: '@ayrastarr · @itsbayanni · @iam_magixx', week: 'WEEK 1 OF 3', progress: 33, deo: 85 },
            ].map((c) => (
              <div key={c.id} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '18px' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: S.white, fontFamily: "'DM Sans', sans-serif", marginBottom: '4px' }}>{c.title}</div>
                <div style={{ fontSize: '11px', color: '#555', marginBottom: '8px' }}>Partner: {c.partner}</div>
                <div style={{ fontSize: '11px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '10px' }}>{c.artists}</div>
                <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${S.amber}15`, color: S.amber, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, border: `1px solid ${S.amber}40`, display: 'inline-block', marginBottom: '8px' }}>{c.week}</span>
                <div style={{ background: '#1a1a1a', borderRadius: '4px', height: '4px', marginBottom: '8px' }}>
                  <div style={{ height: '100%', width: `${c.progress}%`, background: S.amber, borderRadius: '4px' }} />
                </div>
                <div style={{ fontSize: '11px', color: '#555', marginBottom: '8px' }}>Avg DEO: <span style={{ color: S.accent }}>{c.deo}</span></div>
                <button onClick={() => setSelectedCampaign(c.id)} style={{ background: 'none', border: 'none', color: S.accent, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em', cursor: 'pointer', padding: 0 }}>VIEW CAMPAIGN →</button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.12em', color: '#555', marginBottom: '16px', textTransform: 'uppercase' }}>✓ COMPLETED</div>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '18px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#666', fontFamily: "'DM Sans', sans-serif", marginBottom: '4px' }}>Pepsi Music Festival Promo</div>
            <div style={{ fontSize: '11px', color: '#444', marginBottom: '8px' }}>Partner: Pepsi Nigeria</div>
            <div style={{ fontSize: '11px', color: '#555', marginBottom: '10px' }}>All roster</div>
            <span style={{ padding: '2px 8px', borderRadius: '999px', background: '#1C1C1C', color: '#555', fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, border: '1px solid #2A2A2A', display: 'inline-block', marginBottom: '8px' }}>COMPLETED</span>
            <div style={{ fontSize: '11px', color: '#555', marginBottom: '10px' }}>91 avg DEO · +2.3M combined reach</div>
            <button onClick={() => setSelectedCampaign('pepsi-promo')} style={{ background: 'none', border: 'none', color: S.accent, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em', cursor: 'pointer', padding: 0 }}>VIEW REPORT →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── First screen ──────────────────────────────────────────────────────────────
function FirstScreen({ onSelectArtist, onOpenRoster }: { onSelectArtist: () => void; onOpenRoster: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 60px)', padding: '48px 24px' }}>
      <div style={{ maxWidth: '760px', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: S.white, marginBottom: '10px' }}>Mavin Records</div>
          <div style={{ fontSize: '14px', color: S.muted }}>What would you like to do today?</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Card 1 */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '32px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: `${S.accent}18`, border: `1px solid ${S.accent}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', marginBottom: '20px' }}>◉</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '10px' }}>Analyse Artist Profile</div>
            <div style={{ fontSize: '13px', color: S.muted, lineHeight: 1.6, flex: 1, marginBottom: '24px' }}>Run a full neighborhood analysis on any artist on your roster. Get their content DNA, cluster map, DEO score, and strategic brief.</div>
            <button onClick={onSelectArtist} style={{ background: S.accent, border: 'none', borderRadius: '10px', padding: '12px 20px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', letterSpacing: '0.08em', cursor: 'pointer' }}>Select Artist →</button>
          </div>
          {/* Card 2 */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '32px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#1C1C1C', border: `1px solid ${S.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', color: S.muted, marginBottom: '20px' }}>▦</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '10px' }}>See Roster</div>
            <div style={{ fontSize: '13px', color: S.muted, lineHeight: 1.6, flex: 1, marginBottom: '24px' }}>View your collective roster hood map, DEO rankings, campaign activity, and creator intelligence across all artists.</div>
            <button onClick={onOpenRoster} style={{ background: 'transparent', border: `1px solid ${S.accent}`, borderRadius: '10px', padding: '12px 20px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', letterSpacing: '0.08em', cursor: 'pointer' }}>Open Roster →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Artist selection screen ───────────────────────────────────────────────────
type ArtistEntry = typeof MAVIN_ARTISTS[number]

function ArtistSelectionScreen({ onBack, onSelect }: { onBack: () => void; onSelect: (a: ArtistEntry) => void }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [url, setUrl] = useState('')
  const [urlFocused, setUrlFocused] = useState(false)
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '48px 24px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', cursor: 'pointer', padding: 0, marginBottom: '8px' }}>← Back</button>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '22px', color: S.white, marginBottom: '8px', marginTop: '24px' }}>Which artist would you like to analyse?</div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: S.muted, marginBottom: '32px' }}>Select an artist from the Mavin Records roster.</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
        {MAVIN_ARTISTS.map(a => (
          <div
            key={a.handle}
            style={{ background: S.card, border: `1px solid ${hovered === a.handle ? `${a.color}80` : S.border}`, borderRadius: '14px', padding: '20px', cursor: 'pointer', transition: 'border-color 0.15s' }}
            onMouseEnter={() => setHovered(a.handle)}
            onMouseLeave={() => setHovered(null)}
          >
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: `${a.color}20`, border: `1px solid ${a.color}99`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px', color: a.color }}>
              {a.letter}
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: '14px', color: S.white, marginTop: '10px', marginBottom: '3px' }}>{a.name}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', color: S.accent, marginBottom: '3px' }}>{a.handle}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#555', marginBottom: '12px' }}>{a.cluster}</div>
            <button
              onClick={() => onSelect(a)}
              style={{ width: '100%', background: 'transparent', border: `1px solid ${(a as typeof a & { amber?: boolean }).amber ? `${S.amber}66` : `${S.accent}66`}`, color: (a as typeof a & { amber?: boolean }).amber ? S.amber : S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', padding: '7px 0', borderRadius: '8px', cursor: 'pointer' }}
            >ANALYSE →</button>
          </div>
        ))}
      </div>

      {/* URL paste option */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
        <div style={{ flex: 1, height: '1px', background: '#1a1a1a' }} />
        <span style={{ fontSize: '12px', color: '#333', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap' }}>or paste a profile URL</span>
        <div style={{ flex: 1, height: '1px', background: '#1a1a1a' }} />
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="url"
          value={url}
          onChange={e => setUrl(e.target.value)}
          onFocus={() => setUrlFocused(true)}
          onBlur={() => setUrlFocused(false)}
          placeholder="https://instagram.com/artisthandle"
          style={{ flex: 1, background: S.card2, border: `1px solid ${urlFocused ? S.accent : S.border}`, borderRadius: '10px', padding: '11px 14px', color: S.white, fontFamily: "'DM Sans', sans-serif", fontSize: '13px', outline: 'none', transition: 'border-color 0.15s' }}
        />
        <button
          onClick={() => { if (url.trim()) onSelect(MAVIN_ARTISTS[0]) }}
          style={{ background: url.trim() ? S.accent : '#1a1a1a', border: 'none', borderRadius: '10px', padding: '11px 20px', color: url.trim() ? '#080808' : '#444', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: url.trim() ? 'pointer' : 'default', whiteSpace: 'nowrap' as const, transition: 'background 0.15s' }}
        >ANALYSE →</button>
      </div>
    </div>
  )
}

// ── Analyzing screen ──────────────────────────────────────────────────────────
const ANALYZE_STEPS = [
  'Scanning artist content identity...',
  'Mapping neighborhood clusters...',
  'Running gap analysis...',
  'Calculating DEO score...',
  'Generating strategy brief...',
]

function AnalyzingScreen({ artist, onComplete }: { artist: ArtistEntry; onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (step < ANALYZE_STEPS.length - 1) {
      const t = setTimeout(() => setStep(s => s + 1), 900)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => { setDone(true); onComplete() }, 1200)
      return () => clearTimeout(t)
    }
  }, [step, onComplete])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 60px)', padding: '48px 24px' }}>
      <style>{`@keyframes analyzeRadar { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      {/* Radar */}
      <div style={{ position: 'relative', width: '180px', height: '180px', marginBottom: '40px' }}>
        {[1, 0.7, 0.4].map((s, i) => (
          <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: `${s * 180}px`, height: `${s * 180}px`, borderRadius: '50%', border: `1px solid ${S.accent}18` }} />
        ))}
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: '50%', height: '2px', transformOrigin: '0 50%', background: `linear-gradient(to right, transparent, ${S.accent}60)`, animation: 'analyzeRadar 2s linear infinite' }} />
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: '44px', height: '44px', borderRadius: '50%', background: `${artist.color}20`, border: `2px solid ${artist.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '16px', color: artist.color, boxShadow: `0 0 20px ${artist.color}40` }}>{artist.letter}</div>
      </div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '6px' }}>Analysing {artist.name}</div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: S.muted, marginBottom: '36px' }}>{artist.handle} · {artist.cluster}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '380px' }}>
        {ANALYZE_STEPS.map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: i <= step ? 1 : 0.2, transition: 'opacity 0.4s' }}>
            <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: i < step ? `${S.accent}20` : i === step ? `${S.accent}15` : '#111', border: `1px solid ${i <= step ? S.accent : '#333'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {i < step && <span style={{ fontSize: '10px', color: S.accent }}>✓</span>}
              {i === step && !done && <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: S.accent, display: 'block' }} />}
            </div>
            <span style={{ fontSize: '13px', color: i <= step ? S.white : '#444', fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Roster page ───────────────────────────────────────────────────────────────
const ROSTER_FILTERS = ['ALL', 'BY CLUSTER', 'DEO ABOVE 85', 'OVERLAPPING', 'OPPORTUNITIES']

function RosterPage({ onBack, onDropTest, onOpenHoodScan }: { onBack: () => void; onDropTest: () => void; onOpenHoodScan: () => void }) {
  const [rosterFilter, setRosterFilter] = useState('ALL')
  const [showCompare, setShowCompare] = useState(false)
  const [compareLeft, setCompareLeft] = useState(0)
  const [compareRight, setCompareRight] = useState(1)

  const POSTS_BY_INDEX = [4, 9, 7, 5, 8, 6, 4, 9, 5]
  const ENG_BY_INDEX = [92, 88, 85, 82, 79, 78, 76, 90, 75]

  return (
    <div style={{ padding: '32px 32px 80px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Compare modal */}
      {showCompare && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(4,4,4,0.95)', backdropFilter: 'blur(20px)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 32px', borderBottom: '1px solid #1a1a1a', flexShrink: 0 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white }}>Compare Artists</div>
            <button onClick={() => setShowCompare(false)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px', padding: '6px 14px', color: '#666', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', cursor: 'pointer' }}>✕ CLOSE</button>
          </div>
          <div style={{ flex: 1, overflow: 'auto', padding: '32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', maxWidth: '800px', margin: '0 auto' }}>
              {[{ idx: compareLeft, setIdx: setCompareLeft }, { idx: compareRight, setIdx: setCompareRight }].map(({ idx, setIdx }, col) => {
                const a = MAVIN_ARTISTS[idx]
                return (
                  <div key={col}>
                    <select value={idx} onChange={e => setIdx(Number(e.target.value))} style={{ width: '100%', background: S.card2, border: `1px solid ${S.border}`, borderRadius: '8px', padding: '10px 12px', color: S.white, fontSize: '13px', fontFamily: "'DM Sans', sans-serif", outline: 'none', cursor: 'pointer', marginBottom: '20px' }}>
                      {MAVIN_ARTISTS.map((ma, i) => <option key={ma.handle} value={i}>{ma.name}</option>)}
                    </select>
                    <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: `${a.color}20`, border: `2px solid ${a.color}80`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '16px', color: a.color }}>{a.letter}</div>
                        <div>
                          <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: S.white }}>{a.name}</div>
                          <div style={{ fontSize: '11px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{a.handle}</div>
                          <div style={{ fontSize: '11px', color: '#555' }}>{a.cluster}</div>
                        </div>
                      </div>
                      {[
                        { label: 'DEO Score', value: a.deo, max: 100 },
                        { label: 'Posts / mo', value: POSTS_BY_INDEX[idx] * 10, max: 100 },
                        { label: 'Engagement', value: ENG_BY_INDEX[idx], max: 100 },
                      ].map(m => (
                        <div key={m.label} style={{ marginBottom: '14px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span style={{ fontSize: '11px', color: '#555' }}>{m.label}</span>
                            <span style={{ fontSize: '11px', fontFamily: "'Syne', sans-serif", fontWeight: 800, color: col === 0 ? S.accent : S.blue }}>{m.value}{m.label === 'Engagement' ? '%' : m.label === 'Posts / mo' ? '/mo' : ''}</span>
                          </div>
                          <div style={{ height: '6px', background: '#1a1a1a', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${(m.value / m.max) * 100}%`, background: col === 0 ? S.accent : S.blue, borderRadius: '3px' }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Back + page header */}
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', cursor: 'pointer', padding: 0, marginBottom: '24px' }}>← Back to First Screen</button>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: S.white, marginBottom: '4px' }}>Mavin Records Roster</h1>
          <div style={{ fontSize: '13px', color: S.muted }}>9 artists · 5 active clusters</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <DropTestBtn onClick={onDropTest} />
          <button style={{ background: 'transparent', border: `1px solid ${S.border}`, borderRadius: '8px', padding: '8px 16px', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', cursor: 'pointer' }}>+ New Campaign</button>
        </div>
      </div>

      {/* Section 1: Collective hood map */}
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>COLLECTIVE HOOD MAP</div>
        <div style={{ fontSize: '12px', color: '#555', marginBottom: '16px' }}>9 artists · cluster connections visible</div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {ROSTER_FILTERS.map(f => (
            <button key={f} onClick={() => setRosterFilter(f)} style={{ padding: '4px 12px', borderRadius: '999px', border: `1px solid ${rosterFilter === f ? S.accent : '#2a2a2a'}`, background: rosterFilter === f ? `${S.accent}12` : 'transparent', color: rosterFilter === f ? S.accent : '#555', fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em' }}>{f}</button>
          ))}
        </div>

        {/* Map */}
        <div style={{ position: 'relative', height: '440px', background: '#0A0A0A', borderRadius: '12px', overflow: 'hidden', marginBottom: '16px' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 45%, ${S.accent}04 0%, transparent 60%)` }} />
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }}>
            {MAVIN_CONNECTIONS.map(([a, b], i) => (
              <line key={i} x1={MAVIN_POSITIONS[a].x} y1={MAVIN_POSITIONS[a].y} x2={MAVIN_POSITIONS[b].x} y2={MAVIN_POSITIONS[b].y} stroke={`${MAVIN_ARTISTS[a].color}30`} strokeWidth="1" strokeDasharray="4 4" />
            ))}
          </svg>
          {MAVIN_POSITIONS.map(({ x, y, a, main }) => (
            <div key={a.handle} style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', zIndex: main ? 3 : 2 }}>
              <div style={{ width: main ? '52px' : '38px', height: main ? '52px' : '38px', borderRadius: '50%', background: `${a.color}20`, border: `${main ? 2 : 1}px solid ${(a as typeof a & { amber?: boolean }).amber ? S.amber : a.color}80`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: main ? '15px' : '12px', color: (a as typeof a & { amber?: boolean }).amber ? S.amber : a.color, boxShadow: main ? `0 0 20px ${a.color}30` : 'none' }}>{a.letter}</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '9px', color: '#888', whiteSpace: 'nowrap', fontFamily: "'Syne', sans-serif" }}>{a.handle}</div>
                <div style={{ fontSize: '9px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>DEO {a.deo}</div>
              </div>
            </div>
          ))}
          {/* Cluster legend */}
          <div style={{ position: 'absolute', bottom: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 4 }}>
            {MAVIN_CLUSTERS.map(cl => (
              <div key={cl.label} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: cl.color, flexShrink: 0 }} />
                <span style={{ fontSize: '9px', color: '#444', fontFamily: "'Syne', sans-serif" }}>{cl.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => setShowCompare(true)} style={{ background: 'transparent', border: `1px solid ${S.border}`, borderRadius: '8px', padding: '9px 18px', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', cursor: 'pointer' }}>⚡ Compare Artists</button>
          <button onClick={onOpenHoodScan} style={{ background: 'transparent', border: `1px solid ${S.accent}`, borderRadius: '8px', padding: '9px 18px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', cursor: 'pointer' }}>🔍 Live Scan</button>
        </div>
      </div>

      {/* Section 2: DEO rankings */}
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>ARTIST DEO RANKINGS</div>
        <div style={{ fontSize: '12px', color: '#555', marginBottom: '20px' }}>Ranked by optimization score · Roster average: 84 DEO</div>
        {MAVIN_ARTISTS.map((a, i) => (
          <div key={a.handle} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 0', borderBottom: i < MAVIN_ARTISTS.length - 1 ? '1px solid #111' : 'none' }}>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: '#333', width: '20px', flexShrink: 0 }}>{i + 1}</span>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: `${a.color}20`, border: `1px solid ${a.color}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', color: a.color, flexShrink: 0 }}>{a.letter}</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', color: i === 0 ? S.white : S.accent, flex: 1 }}>{a.handle}</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: '#555', flex: 1 }}>{a.cluster}</span>
            <div style={{ width: '80px', height: '4px', background: '#1C1C1C', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${a.deo}%`, background: (a as typeof a & { amber?: boolean }).amber ? S.amber : S.accent, borderRadius: '2px' }} />
            </div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', color: (a as typeof a & { amber?: boolean }).amber ? S.amber : S.accent, width: '28px', textAlign: 'right', flexShrink: 0 }}>{a.deo}</span>
          </div>
        ))}
      </div>

      {/* Section 3: Campaign activity */}
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>CAMPAIGN ACTIVITY</div>
          <button style={{ background: 'transparent', border: `1px solid ${S.border}`, borderRadius: '8px', padding: '5px 12px', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', cursor: 'pointer' }}>New Campaign</button>
        </div>
        <div style={{ fontSize: '12px', color: '#555', marginBottom: '20px' }}>Creator partnerships and release campaigns</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {MAVIN_CAMPAIGNS.map((c, i) => (
            <div key={i} style={{ background: S.card2, border: '1px solid #222', borderRadius: '12px', padding: '18px' }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', color: S.accent, marginBottom: '6px' }}>{c.artists}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: S.white, marginBottom: '10px' }}>{c.title}</div>
              <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${c.statusColor}15`, color: c.statusColor, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800, border: `1px solid ${c.statusColor}40`, display: 'inline-block', marginBottom: '8px' }}>{c.status}</span>
              {c.progress !== undefined && (
                <>
                  <div style={{ background: '#1a1a1a', borderRadius: '4px', height: '4px', marginBottom: '6px' }}>
                    <div style={{ height: '100%', width: `${c.progress}%`, background: c.statusColor, borderRadius: '4px' }} />
                  </div>
                  <div style={{ fontSize: '11px', color: '#555', marginBottom: '4px' }}>{c.week}</div>
                </>
              )}
              {c.starts && <div style={{ fontSize: '11px', color: '#555', marginBottom: '4px' }}>Timeline: {c.starts}</div>}
              <button style={{ background: 'none', border: 'none', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', cursor: 'pointer', padding: 0, marginTop: '8px' }}>VIEW →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


// ── Main export ───────────────────────────────────────────────────────────────
export default function LabelDashboard({ session, onLogout, onDropTest }: Props) {
  const [tab, setTab] = useState<Tab>('first')
  const [labelView, setLabelView] = useState<'first' | 'selectArtist' | 'analyzing' | 'results'>('first')
  const [selectedArtist, setSelectedArtist] = useState<ArtistEntry>(MAVIN_ARTISTS[0])
  const [hoodModalOpen, setHoodModalOpen] = useState(false)
  const [hoodArtistHandle, setHoodArtistHandle] = useState<string | null>(null)
  const [hoodInitialTab, setHoodInitialTab] = useState<'map' | 'scan' | 'brief' | undefined>(undefined)

  const showMainApp = tab === 'first' && labelView === 'results'

  useEffect(() => {
    const w = window as any
    if (tab === 'first' && labelView === 'results') {
      const key = selectedArtist.handle.replace('@', '').toLowerCase()
      const profile = artistProfiles[key]
      if (!profile) return

      // Override "See Hood Visuals" to open artist-specific RosterHoodModal
      w.openVisualMap = () => {
        setHoodArtistHandle(selectedArtist.handle)
        setHoodModalOpen(true)
      }

      setTimeout(() => {
        if (w.__setAppView) w.__setAppView('results')

        // Inject artist-specific data into MainApp's results DOM
        setTimeout(() => {
          try {
            const avatar = document.querySelector('.avatar')
            if (avatar) avatar.textContent = profile.name.charAt(0).toUpperCase()

            const handleName = document.querySelector('.handle-name')
            if (handleName) handleName.textContent = profile.handle

            const identitySub = document.querySelector('.identity-sub')
            if (identitySub) identitySub.textContent = profile.contentIdentity

            const statVals = document.querySelectorAll('#identity-card .stat-val')
            if (statVals[0]) statVals[0].textContent = profile.followers
            if (statVals[1]) statVals[1].textContent = profile.engagement
            if (statVals[2]) statVals[2].textContent = String(profile.postsAnalysed)

            const clusterName = document.querySelector('.cluster-assign-name')
            if (clusterName) clusterName.textContent = `"${profile.clusterName}"`

            const clusterSub = document.querySelector('.cluster-assign-sub')
            if (clusterSub) clusterSub.textContent = profile.clusterTrend

            const deoScore = document.querySelector('.deo-score-num')
            if (deoScore) deoScore.textContent = String(profile.deoScore)

            const dnaVals = document.querySelectorAll('#dna-grid .dna-card .dna-value')
            const dnaKeys = ['hookSpeed', 'visualDensity', 'audioCharacter', 'captionStyle', 'emotionalPull', 'formatMix'] as const
            dnaKeys.forEach((k, i) => {
              if (dnaVals[i]) dnaVals[i].textContent = profile.contentDna[k]
            })

            const gapItems = document.querySelectorAll('#gaps-grid .gap-dash-item')
            profile.contentGaps.forEach((gap, i) => {
              if (!gapItems[i]) return
              const titleEl = gapItems[i].querySelector('span') as HTMLElement | null
              const descEl = gapItems[i].children[2] as HTMLElement | null
              if (titleEl) titleEl.textContent = gap.title
              if (descEl) descEl.textContent = gap.desc
            })
          } catch (e) {
            console.warn('Artist data injection error', e)
          }
        }, 500)
      }, 100)
    }
  }, [tab, labelView, selectedArtist])

  const handleTabChange = (t: Tab) => {
    setTab(t)
    if (t === 'first' && labelView !== 'results') setLabelView('first')
  }

  return (
    <div style={{ background: S.bg, minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      {/* Modals */}
      <RosterHoodModal open={hoodModalOpen} onClose={() => { setHoodModalOpen(false); setHoodInitialTab(undefined) }} artistHandle={hoodArtistHandle} initialTab={hoodInitialTab} />

      {/* Nav */}
      <LabelNav tab={tab} setTab={handleTabChange} onLogout={onLogout} onDropTest={onDropTest} />

      {/* HOOD TAB */}
      {tab === 'hood' && (
        <div style={{ padding: '32px 32px 80px', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: S.white, marginBottom: '6px' }}>Mavin Records Hood</h1>
            <p style={{ color: S.muted, fontSize: '14px' }}>9 artists · 5 active clusters · 3 shared opportunities</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <RosterHoodMapCard onOpen={() => { setHoodArtistHandle(null); setHoodModalOpen(true) }} />
              <DeoOverview />
              <LiveScan />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <ArtistProfiles />
              <SharedOpportunities />
            </div>
          </div>
        </div>
      )}

      {/* CAMPAIGNS TAB */}
      {tab === 'campaigns' && <CampaignsTab />}

      {/* ROSTER TAB */}
      {tab === 'roster' && (
        <RosterPage
          onBack={() => handleTabChange('first')}
          onDropTest={onDropTest}
          onOpenHoodScan={() => { setHoodArtistHandle(null); setHoodInitialTab('scan'); setHoodModalOpen(true) }}
        />
      )}

      {/* FIRST TAB — different views */}
      {tab === 'first' && labelView === 'first' && (
        <FirstScreen
          onSelectArtist={() => setLabelView('selectArtist')}
          onOpenRoster={() => handleTabChange('roster')}
        />
      )}
      {tab === 'first' && labelView === 'selectArtist' && (
        <ArtistSelectionScreen
          onBack={() => setLabelView('first')}
          onSelect={(a) => { setSelectedArtist(a); setLabelView('analyzing') }}
        />
      )}
      {tab === 'first' && labelView === 'analyzing' && (
        <AnalyzingScreen artist={selectedArtist} onComplete={() => setLabelView('results')} />
      )}
      {/* MainApp for explore and results */}
      <div style={{ display: showMainApp ? 'block' : 'none' }}>
        {showMainApp && <MainApp />}
      </div>

      {showMainApp && <DropTestEmbed />}

      {/* Back to dashboard button */}
      {showMainApp && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 200 }}>
          <button
            onClick={() => { handleTabChange('first'); setLabelView('first') }}
            style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '999px', padding: '10px 18px', color: S.muted, fontSize: '12px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 20px rgba(0,0,0,0.4)', transition: 'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.color = S.white; e.currentTarget.style.borderColor = '#444' }}
            onMouseLeave={e => { e.currentTarget.style.color = S.muted; e.currentTarget.style.borderColor = S.border }}
          >
            ← Dashboard
          </button>
        </div>
      )}
    </div>
  )
}
