'use client'

import { useState, useEffect, useRef } from 'react'
import { Session } from './AppWrapper'
import HoodModal from './HoodModal'
import DropTestEmbed from './DropTestEmbed'
import type { HoodNode, ClusterZone, ScanEvent, BriefData } from './HoodModal'

interface Props {
  session: Session
  onLogout: () => void
  onDropTest: () => void
}

type Tab = 'hood' | 'brands' | 'campaigns'

const S = {
  bg: '#0A0A0A',
  card: '#141414',
  card2: '#1C1C1C',
  accent: '#AAFF45',
  amber: '#FFB830',
  blue: '#4A9EFF',
  green: '#44CC77',
  white: '#F5F5F5',
  muted: '#AAAAAA',
  border: '#2A2A2A',
}

const AGENCY_CREATORS = [
  { handle: '@glowwithfunmi', deo: 89, cluster: 'Beauty cluster', color: '#ff6b00', letter: 'F', fit: { fenty: 96, nike: 43, spotify: 71 } },
  { handle: '@beautybychisom', deo: 84, cluster: 'Beauty cluster', color: '#ffaa00', letter: 'C', fit: { fenty: 88, nike: 31, spotify: 62 } },
  { handle: '@skincarewithtemi', deo: 91, cluster: 'Skincare Education', color: '#7b2fbe', letter: 'T', fit: { fenty: 94, nike: 28, spotify: 55 } },
  { handle: '@naturalglowng', deo: 78, cluster: 'Beauty cluster', color: '#0066cc', letter: 'N', fit: { fenty: 79, nike: 44, spotify: 60 } },
  { handle: '@streetstyle.ng', deo: 82, cluster: 'Street Fashion', color: '#009999', letter: 'S', fit: { fenty: 41, nike: 87, spotify: 73 } },
  { handle: '@fitnesswithtunde', deo: 86, cluster: 'Fitness Lifestyle', color: '#cc0066', letter: 'T', fit: { fenty: 38, nike: 92, spotify: 68 } },
  { handle: '@foodwithngozi', deo: 79, cluster: 'Food Creator', color: '#cc7700', letter: 'N', fit: { fenty: 22, nike: 35, spotify: 80 } },
  { handle: '@techwithleke', deo: 88, cluster: 'Tech Education', color: '#cc2200', letter: 'L', fit: { fenty: 18, nike: 47, spotify: 85 } },
]

function DropTestBtn({ onClick }: { onClick: () => void }) {
  return (
    <>
      <style>{`@keyframes agDtGlow{0%,100%{box-shadow:0 0 8px rgba(170,255,69,0.4);}50%{box-shadow:0 0 20px rgba(170,255,69,0.8);}}`}</style>
      <button onClick={onClick} style={{
        background: 'rgba(170,255,69,0.08)', border: '1px solid rgba(170,255,69,0.4)',
        borderRadius: '8px', padding: '6px 14px', color: S.accent,
        fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px',
        letterSpacing: '0.06em', cursor: 'pointer',
        animation: 'agDtGlow 2s ease-in-out infinite',
      }}>↓ Drop Test</button>
    </>
  )
}

function AgencyNav({ tab, setTab, onLogout, onDropTest }: { tab: Tab; setTab: (t: Tab) => void; onLogout: () => void; onDropTest: () => void }) {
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
      <span style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.15em', color: '#fff', cursor: 'pointer' }} onClick={() => setTab('hood')}>
        NAB<span style={{ position: 'relative', display: 'inline-block' }}>O<span style={{ position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', background: S.accent, left: '50%', top: '52%', transform: 'translate(-50%,-50%)' }} /></span>RHOOD
      </span>

      <div style={{ display: 'flex', gap: '4px', background: '#080808', border: `1px solid #181818`, borderRadius: '20px', padding: '3px' }}>
        {[
          { id: 'hood' as Tab, label: 'HOOD' },
          { id: 'brands' as Tab, label: 'BRANDS' },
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
          <span style={{ position: 'absolute', top: '-4px', right: '-6px', background: S.accent, color: '#080808', borderRadius: '999px', fontSize: '9px', fontWeight: 800, padding: '1px 4px', fontFamily: "'Syne', sans-serif" }}>7</span>
        </div>

        <div ref={ref} style={{ position: 'relative' }}>
          <div onClick={() => setDropdownOpen(!dropdownOpen)} style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: '#1C1C1C', border: `2px solid ${S.accent}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px',
            color: S.accent, cursor: 'pointer',
          }}>SA</div>

          {dropdownOpen && (
            <div style={{
              position: 'absolute', top: '44px', right: 0,
              background: '#141414', border: `1px solid ${S.border}`,
              borderRadius: '12px', padding: '8px', minWidth: '180px', zIndex: 200,
            }}>
              <div style={{ padding: '8px 12px 12px', borderBottom: `1px solid ${S.border}`, marginBottom: '4px' }}>
                <div style={{ fontSize: '12px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>Spaceship Agency</div>
              </div>
              {['Account Settings', 'Billing', 'Team Members'].map(item => (
                <button key={item} style={{ display: 'block', width: '100%', padding: '8px 12px', background: 'none', border: 'none', color: S.muted, fontSize: '13px', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif", transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#1C1C1C')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                >{item}</button>
              ))}
              <div style={{ height: '1px', background: S.border, margin: '4px 0' }} />
              <button onClick={onLogout} style={{ display: 'block', width: '100%', padding: '8px 12px', background: 'none', border: 'none', color: '#ff6060', fontSize: '13px', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif" }}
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

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px', ...style }}>{children}</div>
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '16px' }}>{children}</div>
}

const AGENCY_POSITIONS = [
  { x: '50%', y: '42%', c: AGENCY_CREATORS[0] },
  { x: '24%', y: '27%', c: AGENCY_CREATORS[1] },
  { x: '74%', y: '24%', c: AGENCY_CREATORS[2] },
  { x: '16%', y: '60%', c: AGENCY_CREATORS[3] },
  { x: '78%', y: '59%', c: AGENCY_CREATORS[4] },
  { x: '36%', y: '73%', c: AGENCY_CREATORS[5] },
  { x: '61%', y: '75%', c: AGENCY_CREATORS[6] },
  { x: '85%', y: '41%', c: AGENCY_CREATORS[7] },
]

const CLUSTERS_AGENCY = [
  { label: 'Beauty', color: '#ff6b00', members: [0, 1, 3] },
  { label: 'Skincare', color: '#7b2fbe', members: [2] },
  { label: 'Fashion', color: '#009999', members: [4] },
  { label: 'Fitness', color: '#cc0066', members: [5] },
  { label: 'Food', color: '#cc7700', members: [6] },
  { label: 'Tech', color: '#cc2200', members: [7] },
]

const AGENCY_HOOD_NODES: HoodNode[] = AGENCY_CREATORS.map((c, i) => ({
  handle: c.handle,
  letter: c.letter,
  color: c.color,
  x: AGENCY_POSITIONS[i]?.x ?? '50%',
  y: AGENCY_POSITIONS[i]?.y ?? '50%',
  deo: c.deo,
  cluster: c.cluster,
}))

const AGENCY_CLUSTER_ZONES: ClusterZone[] = [
  { label: 'Beauty', color: '#ff6b00', cx: '32%', cy: '38%', rx: '22%', ry: '18%' },
  { label: 'Skincare', color: '#7b2fbe', cx: '72%', cy: '28%', rx: '12%', ry: '10%' },
  { label: 'Fashion', color: '#009999', cx: '78%', cy: '58%', rx: '10%', ry: '10%' },
  { label: 'Fitness', color: '#cc0066', cx: '36%', cy: '72%', rx: '10%', ry: '9%' },
  { label: 'Food & Tech', color: '#cc7700', cx: '62%', cy: '74%', rx: '14%', ry: '10%' },
]

const AGENCY_SCAN_EVENTS: ScanEvent[] = [
  { badge: 'RISING', color: '#44CC77', text: '@skincarewithtemi DEO reached 91 — Fentyskin fit 94%', time: 'just now' },
  { badge: 'ALERT', color: '#FFB830', text: '@beautybychisom 5 days without campaign content', time: '5h ago' },
  { badge: 'MATCH', color: '#4A9EFF', text: 'New brand RFP match for @streetstyle.ng (Nike Africa)', time: '8h ago' },
  { badge: 'CLUSTER', color: '#7b2fbe', text: 'Skincare Education cluster growing +188% this week', time: '12h ago' },
  { badge: 'GAP', color: '#AAFF45', text: 'Wellness x Fitness format unclaimed — 0 agency creators own it', time: '1d ago' },
  { badge: 'RISING', color: '#44CC77', text: '@fitnesswithtunde engagement rate up 34% past 7 days', time: '1d ago' },
]

const AGENCY_BRIEF_DATA: BriefData = {
  deo: 85,
  cluster: 'Multi-Category Agency',
  trend: '+3 new brand matches',
  contentGaps: [
    { pct: '+188%', label: 'Skincare Education cluster' },
    { pct: '+145%', label: 'Wellness x Fitness format' },
    { pct: '+120%', label: 'Tech creator crossover' },
  ],
  recommendedFormats: [
    { format: 'Fentyskin renewal (@skincarewithtemi)', badge: 'TOP MATCH', badgeColor: '#AAFF45' },
    { format: 'Nike Africa fit gap — expand Fitness roster', badge: 'OPPORTUNITY', badgeColor: '#4A9EFF' },
    { format: '@beautybychisom re-engagement brief', badge: 'URGENT', badgeColor: '#ff4040' },
  ],
}

function AgencyHoodModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <HoodModal
      open={open}
      onClose={onClose}
      title="Spaceship Agency — Full Hood"
      centerNode={{ letter: 'SA', label: 'Spaceship Agency', color: '#AAFF45' }}
      nodes={AGENCY_HOOD_NODES}
      clusterZones={AGENCY_CLUSTER_ZONES}
      unclaimedZone={{ text: '+145% · Wellness x Fitness · unclaimed', x: '84%', y: '18%' }}
      scanEvents={AGENCY_SCAN_EVENTS}
      briefData={AGENCY_BRIEF_DATA}
    />
  )
}

function AgencyHoodMap({ onOpen }: { onOpen: () => void }) {
  return (
    <Card>
      <CardTitle>Agency Hood Map</CardTitle>
      <div style={{ position: 'relative', height: '220px', background: '#0D0D0D', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 40%, ${S.blue}06 0%, transparent 60%)` }} />
        {AGENCY_POSITIONS.map(({ x, y, c }) => (
          <div key={c.handle} style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', zIndex: 1 }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: `${c.color}22`, border: `1px solid ${c.color}66`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', color: c.color,
            }}>{c.letter}</div>
            <span style={{ fontSize: '8px', color: '#555', whiteSpace: 'nowrap', fontFamily: "'Syne', sans-serif" }}>{c.handle.split('.')[0]}</span>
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

function CampaignPerformance() {
  return (
    <Card>
      <CardTitle>Campaign Performance</CardTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[
          { name: 'Fentyskin Q2', detail: 'Week 3 of 6 · Avg DEO 84', status: 'On track ✓', color: S.green, progress: 50 },
          { name: 'Nike Africa', detail: 'Briefing · Starts in 5 days', status: 'BRIEFING', color: S.blue, progress: 0 },
          { name: 'Flutterwave Creator', detail: 'Negotiating · 2 creators shortlisted', status: 'NEGOTIATING', color: S.amber, progress: 0 },
        ].map((c, i) => (
          <div key={i} style={{ padding: '12px', background: S.card2, borderRadius: '10px', border: `1px solid #222` }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{c.name}</span>
              <span style={{ fontSize: '10px', color: c.color, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{c.status}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#555', marginBottom: c.progress > 0 ? '8px' : 0 }}>{c.detail}</div>
            {c.progress > 0 && (
              <div style={{ background: '#1a1a1a', borderRadius: '4px', height: '3px' }}>
                <div style={{ height: '100%', width: `${c.progress}%`, background: c.color, borderRadius: '4px' }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}

function HoodScanMini() {
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white }}>Live Hood Scan</div>
        <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${S.green}15`, border: `1px solid ${S.green}40`, color: S.green, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>● LIVE</span>
      </div>
      {[
        { badge: 'RISING', color: S.green, text: '@skincarewithtemi DEO jumped to 91 — Fentyskin fit: 94%', time: '1h ago' },
        { badge: 'ALERT', color: S.amber, text: '@beautybychisom 5 days without campaign post', time: '5h ago' },
        { badge: 'MATCH', color: S.blue, text: 'New brand RFP match for @streetstyle.ng', time: '8h ago' },
      ].map((s, i) => (
        <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', paddingBottom: '12px', borderBottom: i < 2 ? `1px solid #111` : 'none', marginBottom: i < 2 ? '12px' : 0 }}>
          <span style={{ flexShrink: 0, display: 'inline-block', padding: '2px 6px', borderRadius: '4px', background: `${s.color}15`, border: `1px solid ${s.color}40`, color: s.color, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800, marginTop: '2px' }}>{s.badge}</span>
          <div>
            <div style={{ fontSize: '12px', color: '#ccc', lineHeight: 1.45, marginBottom: '2px' }}>{s.text}</div>
            <div style={{ fontSize: '10px', color: '#444' }}>{s.time}</div>
          </div>
        </div>
      ))}
    </Card>
  )
}

function ActiveCampaigns() {
  return (
    <Card>
      <CardTitle>Active Campaigns</CardTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[
          { brand: 'Fentyskin', detail: 'Week 3 of 6', creators: 4, status: S.green },
          { brand: 'Nike Africa', detail: 'Briefing phase', creators: 2, status: S.blue },
          { brand: 'Flutterwave', detail: 'In negotiation', creators: 2, status: S.amber },
        ].map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: S.card2, borderRadius: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: c.status, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{c.brand}</div>
              <div style={{ fontSize: '11px', color: '#555' }}>{c.detail} · {c.creators} creators</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function BrandPartnerships() {
  return (
    <Card>
      <CardTitle>Brand Partnerships</CardTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {[
          { brand: 'Fentyskin', status: 'Active campaign', color: S.green },
          { brand: 'Nike Africa', status: 'Active campaign', color: S.green },
          { brand: 'Flutterwave', status: 'In negotiation', color: S.amber },
          { brand: 'MTN Nigeria', status: 'Past partnership', color: '#444' },
          { brand: 'Spotify Africa', status: 'Past partnership', color: '#444' },
        ].map((b, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0', borderBottom: i < 4 ? '1px solid #111' : 'none' }}>
            <span style={{ flex: 1, fontSize: '13px', color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{b.brand}</span>
            <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${b.color}15`, color: b.color, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, border: `1px solid ${b.color}30` }}>{b.status}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

function PerformanceAlerts() {
  return (
    <Card>
      <CardTitle>Creator Performance Alerts</CardTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[
          { creator: '@beautybychisom', text: '5 days without campaign post', color: S.amber },
          { creator: '@skincarewithtemi', text: 'DEO jumped to 91', color: S.green },
          { creator: '@streetstyle.ng', text: 'New brand RFP match', color: S.blue },
        ].map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '10px', background: `${a.color}08`, borderRadius: '8px', border: `1px solid ${a.color}20` }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: a.color, flexShrink: 0, marginTop: '5px' }} />
            <div>
              <div style={{ fontSize: '12px', color: a.color, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '2px' }}>{a.creator}</div>
              <div style={{ fontSize: '12px', color: '#ccc' }}>{a.text}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function CreatorsTab() {
  return (
    <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: S.white, marginBottom: '6px' }}>Creators</h1>
      <p style={{ color: S.muted, fontSize: '14px', marginBottom: '32px' }}>Agency talent roster with brand fit scores</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {AGENCY_CREATORS.map(c => (
          <div key={c.handle} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: `${c.color}22`, border: `2px solid ${c.color}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '16px', color: c.color, flexShrink: 0 }}>{c.letter}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '15px', fontWeight: 700, color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{c.handle}</div>
                <div style={{ fontSize: '12px', color: '#555', marginTop: '2px' }}>{c.cluster}</div>
              </div>
              <span style={{ padding: '3px 10px', borderRadius: '999px', background: `${S.accent}12`, color: S.accent, fontSize: '11px', fontFamily: "'Syne', sans-serif", fontWeight: 800, border: `1px solid ${S.accent}30` }}>DEO {c.deo}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { brand: 'Fentyskin', value: c.fit.fenty },
                { brand: 'Nike Africa', value: c.fit.nike },
                { brand: 'Spotify', value: c.fit.spotify },
              ].map(fit => (
                <div key={fit.brand} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '11px', color: '#555', width: '100px', flexShrink: 0 }}>{fit.brand} fit</span>
                  <div style={{ flex: 1, height: '6px', background: '#1a1a1a', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${fit.value}%`, background: fit.value >= 70 ? S.accent : fit.value >= 50 ? S.amber : '#333', borderRadius: '3px', transition: 'width 0.6s ease' }} />
                  </div>
                  <span style={{ fontSize: '11px', fontFamily: "'Syne', sans-serif", fontWeight: 800, color: fit.value >= 70 ? S.accent : fit.value >= 50 ? S.amber : '#444', width: '32px', textAlign: 'right', flexShrink: 0 }}>{fit.value}%</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AgencyCampaignsTab() {
  return (
    <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: S.white, marginBottom: '6px' }}>Campaigns</h1>
      <p style={{ color: S.muted, fontSize: '14px', marginBottom: '32px' }}>Active brand partnerships and campaign management</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.12em', color: S.green, marginBottom: '16px', textTransform: 'uppercase' }}>● ACTIVE</div>
          {[
            { title: 'Fentyskin Q2 Campaign', partner: 'Fentyskin', creators: '@glowwithfunmi · @beautybychisom · @skincarewithtemi', week: 'WEEK 3 OF 6', progress: 50, deo: 84 },
          ].map((c, i) => (
            <div key={i} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '18px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: S.white, fontFamily: "'DM Sans', sans-serif", marginBottom: '4px' }}>{c.title}</div>
              <div style={{ fontSize: '11px', color: '#555', marginBottom: '8px' }}>Partner: {c.partner}</div>
              <div style={{ fontSize: '11px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '10px' }}>{c.creators}</div>
              <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${S.amber}15`, color: S.amber, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, border: `1px solid ${S.amber}40`, display: 'inline-block', marginBottom: '8px' }}>{c.week}</span>
              <div style={{ background: '#1a1a1a', borderRadius: '4px', height: '4px', marginBottom: '8px' }}>
                <div style={{ height: '100%', width: `${c.progress}%`, background: S.amber, borderRadius: '4px' }} />
              </div>
              <div style={{ fontSize: '11px', color: '#555', marginBottom: '8px' }}>Avg DEO: <span style={{ color: S.accent }}>{c.deo}</span></div>
              <button style={{ background: 'none', border: 'none', color: S.accent, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em', cursor: 'pointer', padding: 0 }}>VIEW CAMPAIGN →</button>
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.12em', color: S.blue, marginBottom: '16px', textTransform: 'uppercase' }}>● BRIEFING</div>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '18px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: S.white, fontFamily: "'DM Sans', sans-serif", marginBottom: '4px' }}>Nike Africa Push</div>
            <div style={{ fontSize: '11px', color: '#555', marginBottom: '8px' }}>Partner: Nike Africa</div>
            <div style={{ fontSize: '11px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '10px' }}>@streetstyle.ng · @fitnesswithtunde</div>
            <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${S.blue}15`, color: S.blue, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, border: `1px solid ${S.blue}40`, display: 'inline-block', marginBottom: '8px' }}>BRIEFING</span>
            <div style={{ fontSize: '11px', color: '#555' }}>Starts in 5 days</div>
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.12em', color: S.amber, marginBottom: '16px', textTransform: 'uppercase' }}>⟳ NEGOTIATING</div>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '18px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: S.white, fontFamily: "'DM Sans', sans-serif", marginBottom: '4px' }}>Flutterwave Creator Series</div>
            <div style={{ fontSize: '11px', color: '#555', marginBottom: '8px' }}>Partner: Flutterwave</div>
            <div style={{ fontSize: '11px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '10px' }}>2 creators shortlisted</div>
            <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${S.amber}15`, color: S.amber, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, border: `1px solid ${S.amber}40`, display: 'inline-block' }}>NEGOTIATING</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── CAMPAIGN DATA ────────────────────────────────────────────────────────────

const CAMPAIGN_DATA = [
  {
    brand: 'Fentyskin', brandColor: '#ff6b00', brandLetter: 'F',
    campaign: 'Fentyskin Q2 Beauty',
    status: 'ACTIVE', statusColor: '#44CC77',
    stats: { creators: 4, avgDeo: 84, postsThisWeek: 12, avgEng: '87%' },
    dna: {
      visualStyle: 'High contrast, diverse skin tones, studio lighting',
      format: 'Community feature + product reveal',
      conversionSignal: 'High saves + link clicks',
      captionStructure: 'Statement + community question',
      emotionalTone: 'Empowering, inclusive, aspirational',
      categoryPosition: 'Inclusive luxury — owned space',
    },
    clusters: [
      { name: 'Inclusive Beauty Campaigns', trend: '+198%', badge: 'ACTIVE CLUSTER', badgeColor: '#44CC77' },
      { name: 'Educational Skincare', trend: '+312%', badge: 'GAP', badgeColor: '#AAFF45' },
      { name: 'Founder Story Content', trend: '+220%', badge: 'UNDERUSED', badgeColor: '#FFB830' },
      { name: 'UGC Product Reviews', trend: 'Peak +8%', badge: '', badgeColor: '' },
    ],
    gaps: [
      { trend: '+312%', title: 'Educational ingredient breakdowns' },
      { trend: '+220%', title: 'Founder-led routine content' },
      { trend: '+175%', title: 'Skin prep tutorial series' },
    ],
    creators: [
      { handle: '@skincarewithtemi', deo: 91, posts: 4, eng: '89%', color: '#7b2fbe', letter: 'T' },
      { handle: '@glowwithfunmi', deo: 89, posts: 3, eng: '84%', color: '#ff6b00', letter: 'F' },
      { handle: '@beautybychisom', deo: 84, posts: 3, eng: '77%', color: '#ffaa00', letter: 'C' },
      { handle: '@naturalglowng', deo: 78, posts: 2, eng: '71%', color: '#0066cc', letter: 'N' },
    ],
    narrative: 'Fentyskin leads in inclusive beauty with authentic diverse representation. Competitors using studio aesthetic but missing community-first approach.',
    competitors: ['Charlotte Tilbury', 'Rare Beauty', 'NARS Africa'],
  },
  {
    brand: 'Nike Africa', brandColor: '#4A9EFF', brandLetter: 'N',
    campaign: 'Nike Africa Creator Push',
    status: 'BRIEFING', statusColor: '#4A9EFF',
    stats: { creators: 2, avgDeo: 87, postsThisWeek: 0, avgEng: '—' },
    dna: {
      visualStyle: 'High energy, outdoor/street, motion-forward',
      format: 'Challenge + community participation',
      conversionSignal: 'Shares + profile visits',
      captionStructure: 'Motivational hook + CTA',
      emotionalTone: 'Energetic, ambitious, community-driven',
      categoryPosition: 'Aspirational sport — competitive space',
    },
    clusters: [
      { name: 'Street Sport Culture', trend: '+245%', badge: 'ACTIVE CLUSTER', badgeColor: '#44CC77' },
      { name: 'Fitness Lifestyle', trend: '+189%', badge: 'OPPORTUNITY', badgeColor: '#4A9EFF' },
      { name: 'Creator Challenges', trend: '+312%', badge: 'GAP', badgeColor: '#AAFF45' },
      { name: 'Brand Ambassador', trend: 'Saturated', badge: '', badgeColor: '' },
    ],
    gaps: [
      { trend: '+312%', title: 'Creator challenge formats' },
      { trend: '+245%', title: 'Street culture content' },
      { trend: '+189%', title: 'Fitness + lifestyle crossover' },
    ],
    creators: [
      { handle: '@streetstyle.ng', deo: 82, posts: 0, eng: '—', color: '#009999', letter: 'S' },
      { handle: '@fitnesswithtunde', deo: 86, posts: 0, eng: '—', color: '#cc0066', letter: 'T' },
    ],
    narrative: 'Nike Africa entering competitive sport/lifestyle space. Early mover advantage in creator challenges still available.',
    competitors: ['Adidas Africa', 'Puma Nigeria', 'Under Armour'],
  },
  {
    brand: 'Flutterwave', brandColor: '#FFB830', brandLetter: 'F',
    campaign: 'Flutterwave Creator Program',
    status: 'NEGOTIATING', statusColor: '#FFB830',
    stats: { creators: 2, avgDeo: 84, postsThisWeek: 0, avgEng: '—' },
    dna: {
      visualStyle: 'Clean, modern, trust-building',
      format: 'Educational fintech explainer',
      conversionSignal: 'Sign-ups + app downloads',
      captionStructure: 'Problem + solution + CTA',
      emotionalTone: 'Trustworthy, empowering, practical',
      categoryPosition: 'Fintech education — growing space',
    },
    clusters: [
      { name: 'Fintech Education', trend: '+198%', badge: 'ACTIVE CLUSTER', badgeColor: '#44CC77' },
      { name: 'Business Creator Content', trend: '+267%', badge: 'GAP', badgeColor: '#AAFF45' },
      { name: 'African Tech Stories', trend: '+312%', badge: 'OPPORTUNITY', badgeColor: '#4A9EFF' },
      { name: 'App Tutorials', trend: '+89%', badge: '', badgeColor: '' },
    ],
    gaps: [
      { trend: '+312%', title: 'African tech success stories' },
      { trend: '+267%', title: 'Business creator content' },
      { trend: '+198%', title: 'Fintech education series' },
    ],
    creators: [
      { handle: '@techwithleke', deo: 88, posts: 0, eng: '—', color: '#cc2200', letter: 'L' },
      { handle: '@foodwithngozi', deo: 79, posts: 0, eng: '—', color: '#cc7700', letter: 'N' },
    ],
    narrative: 'Flutterwave entering crowded fintech space but African tech stories angle is largely unclaimed by competitors.',
    competitors: ['Paystack', 'Chipper Cash', 'OPay'],
  },
]

// ─── AGENCY ENTRY SCREEN ─────────────────────────────────────────────────────

function AgencyEntryScreen({ onCampaignAnalysis, onPortfolio }: {
  onCampaignAnalysis: () => void
  onPortfolio: () => void
}) {
  const [url, setUrl] = useState('')
  const [urlFocused, setUrlFocused] = useState(false)
  return (
    <div style={{ minHeight: 'calc(100vh - 60px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
      <div style={{ width: '100%', maxWidth: '760px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: S.white, marginBottom: '8px' }}>Welcome back, Spaceship Agency.</div>
          <div style={{ fontSize: '15px', color: S.muted, fontFamily: "'DM Sans', sans-serif" }}>What would you like to do today?</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
          {/* Campaign Analysis card */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '36px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: `${S.accent}12`, border: `1px solid ${S.accent}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>◉</div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '10px' }}>Analyse Recent Campaigns</div>
              <div style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>Get intelligence on your most recent brand campaigns — performance metrics, creator rankings, content gaps, and strategic recommendations for each active partnership.</div>
            </div>
            <button onClick={onCampaignAnalysis} style={{ marginTop: 'auto', padding: '12px 0', background: S.accent, border: 'none', borderRadius: '10px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.06em', cursor: 'pointer' }}>
              View Campaign Analysis →
            </button>
          </div>
          {/* Portfolio card */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '36px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: `${S.muted}10`, border: `1px solid #333`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>▦</div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '10px' }}>See Portfolio</div>
              <div style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>View your full client portfolio — all brand partners, their hood maps, active campaigns, and creator rosters across all your agency accounts.</div>
            </div>
            <button onClick={onPortfolio} style={{ marginTop: 'auto', padding: '12px 0', background: 'transparent', border: `1px solid ${S.accent}50`, borderRadius: '10px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.06em', cursor: 'pointer' }}>
              Open Portfolio →
            </button>
          </div>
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
            placeholder="https://instagram.com/creatorhandle"
            style={{ flex: 1, background: S.card2, border: `1px solid ${urlFocused ? S.accent : S.border}`, borderRadius: '10px', padding: '11px 14px', color: S.white, fontFamily: "'DM Sans', sans-serif", fontSize: '13px', outline: 'none', transition: 'border-color 0.15s' }}
          />
          <button
            onClick={() => { if (url.trim()) onCampaignAnalysis() }}
            style={{ background: url.trim() ? S.accent : '#1a1a1a', border: 'none', borderRadius: '10px', padding: '11px 20px', color: url.trim() ? '#080808' : '#444', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: url.trim() ? 'pointer' : 'default', whiteSpace: 'nowrap' as const, transition: 'background 0.15s' }}
          >ANALYSE →</button>
        </div>
      </div>
    </div>
  )
}

// ─── CAMPAIGN SELECTION SCREEN ────────────────────────────────────────────────

function CampaignSelectionScreen({ onSelect, onBack }: {
  onSelect: (index: number) => void
  onBack: () => void
}) {
  const campaigns = [
    { brand: 'Fentyskin', title: 'Fentyskin Q2 Beauty', status: 'ACTIVE', statusColor: '#44CC77', detail: 'Week 3 of 6' },
    { brand: 'Nike Africa', title: 'Nike Africa Creator Push', status: 'BRIEFING', statusColor: '#4A9EFF', detail: 'Starts in 5 days' },
    { brand: 'Flutterwave', title: 'Flutterwave Creator Program', status: 'NEGOTIATING', statusColor: '#FFB830', detail: 'In negotiation' },
  ]
  return (
    <div style={{ padding: '40px 32px', maxWidth: '900px', margin: '0 auto' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', cursor: 'pointer', marginBottom: '32px', padding: 0 }}>← Back</button>
      <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: S.white, marginBottom: '8px' }}>Which campaign would you like to analyse?</h1>
      <p style={{ color: S.muted, fontSize: '14px', marginBottom: '40px' }}>Select a campaign to view full analysis</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {campaigns.map((c, i) => (
          <div key={i} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', color: '#555', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{c.brand}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '16px', color: S.white }}>{c.title}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${c.statusColor}15`, color: c.statusColor, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 800, border: `1px solid ${c.statusColor}30` }}>{c.status}</span>
            </div>
            <div style={{ fontSize: '12px', color: '#555' }}>{c.detail}</div>
            <button onClick={() => onSelect(i)} style={{ marginTop: 'auto', padding: '10px', background: S.accent, border: 'none', borderRadius: '8px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', letterSpacing: '0.06em', cursor: 'pointer' }}>ANALYSE →</button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── CAMPAIGN ANALYZING SCREEN ────────────────────────────────────────────────

function CampaignAnalyzingScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const STEPS = ['Scanning campaign content...', 'Mapping creator performance...', 'Identifying content gaps...', 'Calculating DEO scores...', 'Generating recommendations...']
  useEffect(() => {
    let s = 0
    const id = setInterval(() => { s++; setStep(s); if (s >= STEPS.length) { clearInterval(id); setTimeout(onComplete, 600) } }, 900)
    return () => clearInterval(id)
  }, [])
  return (
    <div style={{ minHeight: 'calc(100vh - 60px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
      <style>{`@keyframes agCampSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}} @keyframes agCampFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{ maxWidth: '440px', width: '100%', textAlign: 'center' }}>
        <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 40px' }}>
          {[100, 72, 44].map((size, i) => <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: size, height: size, borderRadius: '50%', border: `1px solid rgba(170,255,69,${0.08 + i * 0.06})` }} />)}
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: '50%', height: '1px', transformOrigin: '0 50%', background: 'linear-gradient(to right, transparent, rgba(170,255,69,0.6))', animation: 'agCampSpin 2s linear infinite' }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '8px', height: '8px', borderRadius: '50%', background: S.accent }} />
        </div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.15em', color: S.accent, marginBottom: '32px' }}>ANALYZING CAMPAIGN...</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {STEPS.map((s, i) => i < step ? (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid #111', animation: 'agCampFade 0.4s ease' }}>
              <span style={{ color: S.green, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px' }}>✓</span>
              <span style={{ fontSize: '14px', color: S.muted, fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
            </div>
          ) : null)}
        </div>
      </div>
    </div>
  )
}

// ─── CAMPAIGN RESULTS DASHBOARD ───────────────────────────────────────────────

function CampaignResultsDashboard({ campaignIndex, onBack, onOpenHood }: {
  campaignIndex: number
  onBack: () => void
  onOpenHood: () => void
}) {
  const camp = CAMPAIGN_DATA[campaignIndex]
  return (
    <div style={{ padding: '32px 32px 80px', maxWidth: '1200px', margin: '0 auto' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', cursor: 'pointer', marginBottom: '24px', padding: 0 }}>← Back to campaigns</button>

      {/* Top identity card */}
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: `${camp.brandColor}20`, border: `2px solid ${camp.brandColor}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: camp.brandColor, flexShrink: 0 }}>{camp.brandLetter}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', color: '#555', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>{camp.brand}</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '20px', color: S.white }}>{camp.campaign}</div>
        </div>
        <span style={{ padding: '4px 12px', borderRadius: '999px', background: `${camp.statusColor}15`, color: camp.statusColor, fontSize: '11px', fontFamily: "'Syne', sans-serif", fontWeight: 800, border: `1px solid ${camp.statusColor}30` }}>{camp.status}</span>
        <div style={{ display: 'flex', gap: '24px', marginLeft: 'auto' }}>
          {[
            { label: 'Creators', value: String(camp.stats.creators) },
            { label: 'Avg DEO', value: String(camp.stats.avgDeo) },
            { label: 'Posts this week', value: String(camp.stats.postsThisWeek) },
            { label: 'Avg Engagement', value: camp.stats.avgEng },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '20px', color: S.accent }}>{s.value}</div>
              <div style={{ fontSize: '10px', color: '#555', fontFamily: "'Syne', sans-serif", letterSpacing: '0.06em' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: '20px' }}>
        {/* LEFT 60% */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Content DNA */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '16px' }}>Campaign Content DNA</div>
            {Object.entries(camp.dna).map(([key, val]) => (
              <div key={key} style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                <div style={{ fontSize: '11px', color: '#555', width: '140px', flexShrink: 0, paddingTop: '2px' }}>{key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}:</div>
                <div style={{ fontSize: '13px', color: S.white, lineHeight: 1.4 }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Cluster Map */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '16px' }}>Campaign Cluster Map</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {camp.clusters.map((cl, i) => (
                <div key={i} style={{ background: S.card2, borderRadius: '10px', padding: '14px', border: `1px solid #222` }}>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: S.white, fontFamily: "'DM Sans', sans-serif", marginBottom: '4px' }}>{cl.name}</div>
                  <div style={{ fontSize: '13px', fontFamily: "'Syne', sans-serif", fontWeight: 800, color: cl.badgeColor || S.muted, marginBottom: '4px' }}>{cl.trend}</div>
                  {cl.badge && <span style={{ padding: '2px 6px', borderRadius: '4px', background: `${cl.badgeColor}15`, color: cl.badgeColor, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800, border: `1px solid ${cl.badgeColor}30` }}>{cl.badge}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Gap Analysis */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '16px' }}>Campaign Gap Analysis</div>
            {camp.gaps.map((g, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: i < camp.gaps.length - 1 ? `1px solid #111` : 'none' }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: S.accent, flexShrink: 0 }}>{g.trend}</span>
                <span style={{ flex: 1, fontSize: '13px', color: S.white }}>{g.title}</span>
                <button style={{ padding: '4px 10px', background: 'none', border: `1px solid ${S.accent}40`, borderRadius: '6px', color: S.accent, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.background = `${S.accent}10`)}
                  onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                >TEST NOW →</button>
              </div>
            ))}
          </div>

          {/* Creator Performance */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '16px' }}>Creator Performance in this Campaign</div>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
              {camp.creators.map((c, i) => (
                <div key={i} style={{ flexShrink: 0, background: S.card2, borderRadius: '12px', padding: '16px', minWidth: '140px', textAlign: 'center', border: `1px solid #222` }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: `${c.color}20`, border: `2px solid ${c.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: c.color, margin: '0 auto 10px' }}>{c.letter}</div>
                  <div style={{ fontSize: '11px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '8px' }}>{c.handle}</div>
                  <div style={{ fontSize: '10px', color: '#555', marginBottom: '4px' }}>DEO <span style={{ color: S.accent }}>{c.deo}</span></div>
                  <div style={{ fontSize: '10px', color: '#555', marginBottom: '4px' }}>{c.posts} posts</div>
                  <div style={{ fontSize: '10px', color: '#555' }}>{c.eng} eng</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT 40% */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Narrative Intelligence */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '16px' }}>Campaign Narrative Intelligence</div>
            <p style={{ fontSize: '13px', color: '#ccc', lineHeight: 1.6, marginBottom: '20px' }}>{camp.narrative}</p>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.08em', color: '#555', textTransform: 'uppercase', marginBottom: '10px' }}>Competing Brands</div>
            {camp.competitors.map((comp, i) => (
              <div key={i} style={{ fontSize: '12px', color: '#666', padding: '6px 0', borderBottom: i < camp.competitors.length - 1 ? `1px solid #111` : 'none' }}>· {comp}</div>
            ))}
          </div>

          {/* Creator Rankings */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '16px' }}>Creator Rankings</div>
            {[...camp.creators].sort((a, b) => b.deo - a.deo).map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '10px', borderBottom: i < camp.creators.length - 1 ? `1px solid #111` : 'none', marginBottom: i < camp.creators.length - 1 ? '10px' : 0 }}>
                <span style={{ fontSize: '11px', color: '#444', fontFamily: "'Syne', sans-serif", fontWeight: 700, width: '16px' }}>{i + 1}</span>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: `${c.color}20`, border: `1px solid ${c.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '9px', color: c.color, flexShrink: 0 }}>{c.letter}</div>
                <span style={{ flex: 1, fontSize: '12px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{c.handle}</span>
                <span style={{ fontSize: '12px', fontFamily: "'Syne', sans-serif", fontWeight: 800, color: S.green }}>{c.deo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom buttons */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
        <button onClick={onOpenHood} style={{ padding: '12px 24px', background: 'transparent', border: `1px solid ${S.accent}50`, borderRadius: '8px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', cursor: 'pointer', letterSpacing: '0.06em' }}
          onMouseEnter={e => (e.currentTarget.style.background = `${S.accent}08`)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >See Campaign Hood Map →</button>
        <button onClick={onOpenHood} style={{ padding: '12px 24px', background: 'transparent', border: `1px solid ${S.accent}50`, borderRadius: '8px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', cursor: 'pointer', letterSpacing: '0.06em' }}
          onMouseEnter={e => (e.currentTarget.style.background = `${S.accent}08`)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >See Campaign Strategy Brief →</button>
      </div>

      <DropTestEmbed />
    </div>
  )
}

// ─── PORTFOLIO PAGE ───────────────────────────────────────────────────────────

function PortfolioPage({ onViewBrand, onBack }: {
  onViewBrand: (index: number) => void
  onBack: () => void
}) {
  const brands = [
    { name: 'Fentyskin', category: 'Beauty', activeCampaigns: 1, creators: '4 assigned', avgDeo: 84, status: 'ACTIVE', statusColor: '#44CC77', index: 0 },
    { name: 'Nike Africa', category: 'Sports/Lifestyle', activeCampaigns: 1, creators: '2 assigned', avgDeo: 86, status: 'BRIEFING', statusColor: '#4A9EFF', index: 1 },
    { name: 'Flutterwave', category: 'Fintech', activeCampaigns: 0, creators: '2 shortlisted', avgDeo: 0, status: 'NEGOTIATING', statusColor: '#FFB830', index: 2 },
    { name: 'MTN Nigeria', category: 'Telecom', activeCampaigns: 0, creators: '—', avgDeo: 0, status: 'PAST PARTNERSHIP', statusColor: '#444', index: -1 },
    { name: 'Spotify Africa', category: 'Music/Entertainment', activeCampaigns: 0, creators: '—', avgDeo: 0, status: 'PAST PARTNERSHIP', statusColor: '#444', index: -1 },
  ]
  return (
    <div style={{ padding: '32px 32px 80px', maxWidth: '1200px', margin: '0 auto' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', cursor: 'pointer', marginBottom: '24px', padding: 0 }}>← Back</button>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: S.white, marginBottom: '8px' }}>Spaceship Agency Portfolio</h1>
        <p style={{ color: S.muted, fontSize: '14px' }}>5 brand clients · 3 active campaigns</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {brands.map((b, i) => (
          <div key={i} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px', opacity: b.status === 'PAST PARTNERSHIP' ? 0.6 : 1 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white }}>{b.name}</div>
              <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${b.statusColor}15`, color: b.statusColor, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 800, border: `1px solid ${b.statusColor}30`, flexShrink: 0 }}>{b.status}</span>
            </div>
            <div style={{ fontSize: '12px', color: '#555' }}>{b.category}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '12px', color: '#666' }}>Active campaigns: <span style={{ color: S.white }}>{b.activeCampaigns}</span></div>
              <div style={{ fontSize: '12px', color: '#666' }}>Creators: <span style={{ color: S.white }}>{b.creators}</span></div>
              {b.avgDeo > 0 && <div style={{ fontSize: '12px', color: '#666' }}>Avg DEO: <span style={{ color: S.accent }}>{b.avgDeo}</span></div>}
            </div>
            <button
              onClick={() => b.index >= 0 && onViewBrand(b.index)}
              disabled={b.index < 0}
              style={{ marginTop: 'auto', padding: '8px 0', background: 'none', border: `1px solid ${b.index >= 0 ? S.accent : '#333'}50`, borderRadius: '8px', color: b.index >= 0 ? S.accent : '#444', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.06em', cursor: b.index >= 0 ? 'pointer' : 'default' }}
            >VIEW →</button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── BRANDS PORTFOLIO TAB ─────────────────────────────────────────────────────
function BrandsPortfolioTab({ onViewBrand }: { onViewBrand: (index: number) => void }) {
  const brands = [
    { name: 'Fentyskin', category: 'Beauty', activeCampaigns: 1, creators: '4 assigned', avgDeo: 84, status: 'ACTIVE', statusColor: '#44CC77', index: 0 },
    { name: 'Nike Africa', category: 'Sports/Lifestyle', activeCampaigns: 1, creators: '2 assigned', avgDeo: 86, status: 'BRIEFING', statusColor: '#4A9EFF', index: 1 },
    { name: 'Flutterwave', category: 'Fintech', activeCampaigns: 0, creators: '2 shortlisted', avgDeo: 0, status: 'NEGOTIATING', statusColor: '#FFB830', index: 2 },
    { name: 'MTN Nigeria', category: 'Telecom', activeCampaigns: 0, creators: '—', avgDeo: 0, status: 'PAST PARTNERSHIP', statusColor: '#444', index: -1 },
    { name: 'Spotify Africa', category: 'Music/Entertainment', activeCampaigns: 0, creators: '—', avgDeo: 0, status: 'PAST PARTNERSHIP', statusColor: '#444', index: -1 },
  ]
  return (
    <div style={{ padding: '32px 32px 80px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: S.white, marginBottom: '8px' }}>Brand Portfolio</h1>
        <p style={{ color: S.muted, fontSize: '14px' }}>5 brand clients · 3 active campaigns</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {brands.map((b, i) => (
          <div key={i} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px', opacity: b.status === 'PAST PARTNERSHIP' ? 0.6 : 1 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white }}>{b.name}</div>
              <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${b.statusColor}15`, color: b.statusColor, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 800, border: `1px solid ${b.statusColor}30`, flexShrink: 0 }}>{b.status}</span>
            </div>
            <div style={{ fontSize: '12px', color: '#555' }}>{b.category}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '12px', color: '#666' }}>Active campaigns: <span style={{ color: S.white }}>{b.activeCampaigns}</span></div>
              <div style={{ fontSize: '12px', color: '#666' }}>Creators: <span style={{ color: S.white }}>{b.creators}</span></div>
              {b.avgDeo > 0 && <div style={{ fontSize: '12px', color: '#666' }}>Avg DEO: <span style={{ color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>{b.avgDeo}</span></div>}
            </div>
            {b.index >= 0 && (
              <button onClick={() => onViewBrand(b.index)} style={{ marginTop: 'auto', padding: '10px 0', background: 'transparent', border: `1px solid ${S.accent}50`, borderRadius: '10px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', letterSpacing: '0.06em', cursor: 'pointer' }}>VIEW ANALYSIS →</button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

export default function AgencyDashboard({ session, onLogout, onDropTest }: Props) {
  const [tab, setTab] = useState<Tab>('hood')
  const [hoodModalOpen, setHoodModalOpen] = useState(false)
  const [agencyView, setAgencyView] = useState<'entry' | 'campaign-select' | 'campaign-results' | 'portfolio'>('entry')
  const [selectedCampaignIndex, setSelectedCampaignIndex] = useState(0)
  const [campaignAnalyzing, setCampaignAnalyzing] = useState(false)

  const handleTabChange = (t: Tab) => {
    setTab(t)
    if (t === 'hood') { setAgencyView('entry'); setCampaignAnalyzing(false) }
  }

  return (
    <div style={{ background: S.bg, minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <AgencyHoodModal open={hoodModalOpen} onClose={() => setHoodModalOpen(false)} />
      <AgencyNav tab={tab} setTab={handleTabChange} onLogout={onLogout} onDropTest={onDropTest} />

      {/* HOOD TAB */}
      {tab === 'hood' && (
        <>
          {agencyView === 'entry' && (
            <AgencyEntryScreen
              onCampaignAnalysis={() => setAgencyView('campaign-select')}
              onPortfolio={() => setAgencyView('portfolio')}
            />
          )}

          {agencyView === 'campaign-select' && !campaignAnalyzing && (
            <CampaignSelectionScreen
              onSelect={(index) => {
                setSelectedCampaignIndex(index)
                setCampaignAnalyzing(true)
                setAgencyView('campaign-results')
              }}
              onBack={() => setAgencyView('entry')}
            />
          )}

          {campaignAnalyzing && (
            <CampaignAnalyzingScreen
              onComplete={() => setCampaignAnalyzing(false)}
            />
          )}

          {agencyView === 'campaign-results' && !campaignAnalyzing && (
            <CampaignResultsDashboard
              campaignIndex={selectedCampaignIndex}
              onBack={() => setAgencyView('campaign-select')}
              onOpenHood={() => setHoodModalOpen(true)}
            />
          )}

          {agencyView === 'portfolio' && (
            <PortfolioPage
              onViewBrand={(index) => {
                setSelectedCampaignIndex(index)
                setCampaignAnalyzing(true)
                setAgencyView('campaign-results')
              }}
              onBack={() => setAgencyView('entry')}
            />
          )}
        </>
      )}

      {/* CAMPAIGNS TAB */}
      {tab === 'campaigns' && <AgencyCampaignsTab />}

      {/* BRANDS TAB */}
      {tab === 'brands' && (
        <BrandsPortfolioTab onViewBrand={(index) => {
          setSelectedCampaignIndex(index)
          setCampaignAnalyzing(true)
          setAgencyView('campaign-results')
          setTab('hood')
        }} />
      )}

    </div>
  )
}
