'use client'

import { useState, useEffect, useRef } from 'react'
import { Session } from './AppWrapper'
import HoodModal from './HoodModal'
import DropTestEmbed from './DropTestEmbed'
import MainApp from './MainApp'
import type { HoodNode, ClusterZone, ScanEvent, BriefData } from './HoodModal'

interface Props {
  session: Session
  onLogout: () => void
  onDropTest: () => void
}

const S = {
  bg: '#0A0A0A', card: '#141414', card2: '#1C1C1C',
  accent: '#AAFF45', amber: '#FFB830', blue: '#4A9EFF',
  green: '#44CC77', white: '#F5F5F5', muted: '#AAAAAA', border: '#2A2A2A',
}

// ─── Artist-specific hood data ─────────────────────────────────────────────────
const ARTIST_NODES: HoodNode[] = [
  { handle: '@soulfulbeats_', letter: 'SB', color: '#7b2fbe', x: '28%', y: '28%', deo: 91, cluster: 'Soft Bedroom Performance', followers: '412K', engagement: '89%' },
  { handle: '@nairobi.wav', letter: 'NW', color: '#0066cc', x: '72%', y: '25%', deo: 88, cluster: 'Artist Origin Narrative', followers: '287K', engagement: '82%' },
  { handle: '@kobitheartist', letter: 'KA', color: '#cc4400', x: '20%', y: '65%', deo: 84, cluster: 'Live Street Performance', followers: '198K', engagement: '79%' },
  { handle: '@quietroom.music', letter: 'QR', color: '#009999', x: '76%', y: '68%', deo: 79, cluster: 'Live Street Performance', followers: '156K', engagement: '76%' },
]

const ARTIST_CLUSTER_ZONES: ClusterZone[] = [
  { label: 'Soft Bedroom', color: '#7b2fbe', cx: '35%', cy: '40%', rx: '22%', ry: '18%' },
  { label: 'Narrative', color: '#0066cc', cx: '72%', cy: '30%', rx: '16%', ry: '14%' },
  { label: 'Live', color: '#cc4400', cx: '48%', cy: '68%', rx: '20%', ry: '14%' },
]

const ARTIST_SCAN_EVENTS: ScanEvent[] = [
  { badge: 'NEW ENTRY', color: '#4A9EFF', text: '@soulfulbeats_ entered Soft Bedroom cluster — 89% DEO match with your content', time: 'just now' },
  { badge: 'RISING', color: '#44CC77', text: 'Bedroom Acoustic format up +312% — you own this cluster. Post now.', time: '2h ago' },
  { badge: 'OPPORTUNITY', color: '#AAFF45', text: '"Bedroom Acoustic Versions" format — 0 creators own it (+240%)', time: '4h ago' },
  { badge: 'NEW ENTRY', color: '#4A9EFF', text: '@nairobi.wav posted Origin Narrative content — cluster overlap detected', time: '6h ago' },
  { badge: 'RISING', color: '#44CC77', text: '@kobitheartist Live Street Performance DEO jumped to 84', time: '12h ago' },
]

const ARTIST_BRIEF_DATA: BriefData = {
  deo: 82,
  cluster: 'Soft Bedroom',
  trend: '+312% 🔥',
  contentGaps: [
    { pct: '+240%', label: 'Bedroom Acoustic Versions' },
    { pct: '+180%', label: 'Fan Reaction Compilations' },
    { pct: '+155%', label: 'Day-in-the-Life Tour Content' },
  ],
  recommendedFormats: [
    { format: 'Bedroom acoustic session', badge: 'RISING 🔥', badgeColor: '#44CC77' },
    { format: 'Day in the life', badge: 'TRENDING', badgeColor: '#4A9EFF' },
    { format: 'Song breakdown', badge: 'STABLE', badgeColor: '#AAAAAA' },
  ],
}

// ─── Creator profile data (for MainApp injection) ─────────────────────────────
const CREATOR_PROFILE = {
  name: 'Wavy Chronicles',
  handle: '@wavychronicles',
  deoScore: 82,
  followers: '284K',
  engagement: '87%',
  postsAnalysed: 312,
  contentIdentity: 'Cinematic Afrobeats storytelling with intimate behind-the-scenes energy',
  clusterName: 'Soft Bedroom',
  clusterTrend: '+312% 🔥',
  contentDna: {
    hookSpeed: 'Warm-toned, shallow depth-of-field, intimate close-ups',
    visualDensity: 'Slow cuts with 3–8s holds, minimal transitions',
    audioCharacter: 'Lo-fi Afrobeats, bedroom R&B production, raw vocals',
    captionStyle: 'Short hook + open question. Drives saves and comments.',
    emotionalPull: 'Vulnerable, aspirational, parasocial intimacy',
    formatMix: 'Indie Afrobeats / Bedroom R&B — emerging sub-genre',
  },
  contentGaps: [
    { title: 'Bedroom Acoustic Versions', desc: 'Your audience responds to intimacy. This format converts.' },
    { title: 'Fan Reaction Compilations', desc: 'Social proof content is underused in your cluster.' },
    { title: 'Day-in-the-Life Tour Content', desc: 'Behind the scenes is your strongest suit. Go further.' },
  ],
}

// ─── Wordmark ─────────────────────────────────────────────────────────────────
function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <span onClick={onClick} style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.15em', color: '#fff', cursor: onClick ? 'pointer' : 'default' }}>
      NAB<span style={{ position: 'relative', display: 'inline-block' }}>
        O<span style={{ position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', background: S.accent, left: '50%', top: '52%', transform: 'translate(-50%,-50%)' }} />
      </span>RHOOD
    </span>
  )
}

// ─── Drop Test Button ─────────────────────────────────────────────────────────
function DropTestBtn({ onClick }: { onClick: () => void }) {
  return (
    <>
      <style>{`@keyframes dtNavGlow { 0%,100%{box-shadow:0 0 8px rgba(170,255,69,0.4);} 50%{box-shadow:0 0 20px rgba(170,255,69,0.8);} }`}</style>
      <button onClick={onClick} style={{
        padding: '6px 14px', background: S.accent, border: 'none', borderRadius: '999px',
        color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px',
        letterSpacing: '0.06em', cursor: 'pointer', animation: 'dtNavGlow 2s ease-in-out infinite',
        display: 'flex', alignItems: 'center', gap: '4px',
      }}>↓ Drop Test</button>
    </>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function CreatorNav({ onLogout, onDropTest, session, onHome }: {
  onLogout: () => void; onDropTest: () => void; session: Session; onHome: () => void
}) {
  const [dropOpen, setDropOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setDropOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${S.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', height: '60px' }}>
      <Wordmark onClick={onHome} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <DropTestBtn onClick={onDropTest} />
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <span style={{ fontSize: '18px' }}>🔔</span>
          <span style={{ position: 'absolute', top: '-4px', right: '-6px', background: S.accent, color: '#080808', borderRadius: '999px', fontSize: '9px', fontWeight: 800, padding: '1px 4px', fontFamily: "'Syne', sans-serif" }}>3</span>
        </div>
        <div ref={ref} style={{ position: 'relative' }}>
          <div onClick={() => setDropOpen(!dropOpen)} style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1C1C1C', border: `2px solid ${S.accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', color: S.accent, cursor: 'pointer' }}>
            {session.name.slice(0, 2).toUpperCase()}
          </div>
          {dropOpen && (
            <div style={{ position: 'absolute', top: '44px', right: 0, background: '#141414', border: `1px solid ${S.border}`, borderRadius: '12px', padding: '8px', minWidth: '180px', zIndex: 200 }}>
              <div style={{ padding: '8px 12px 12px', borderBottom: `1px solid ${S.border}`, marginBottom: '4px' }}>
                <div style={{ fontSize: '12px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{session.name}</div>
              </div>
              {['My Profile', 'Settings'].map(item => (
                <button key={item} style={{ display: 'block', width: '100%', padding: '8px 12px', background: 'none', border: 'none', color: S.muted, fontSize: '13px', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif" }}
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

// ─── First Screen ──────────────────────────────────────────────────────────────
function CreatorFirstScreen({ onAnalyse, onPrevious }: { onAnalyse: () => void; onPrevious: () => void }) {
  const [url, setUrl] = useState('')
  const [urlFocused, setUrlFocused] = useState(false)
  return (
    <div style={{ minHeight: 'calc(100vh - 60px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
      <div style={{ width: '100%', maxWidth: '760px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: S.white, marginBottom: '8px' }}>Welcome back.</div>
          <div style={{ fontSize: '15px', color: S.muted, fontFamily: "'DM Sans', sans-serif" }}>What would you like to do today?</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '36px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: `${S.accent}12`, border: `1px solid ${S.accent}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>◉</div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '10px' }}>Analyse Your Profile</div>
              <div style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>Get your full content neighborhood map, DEO score, cluster insights, and strategic brief.</div>
            </div>
            <button onClick={onAnalyse} style={{ marginTop: 'auto', padding: '12px 0', background: S.accent, border: 'none', borderRadius: '10px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.06em', cursor: 'pointer' }}>Start Analysis →</button>
          </div>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '36px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: `${S.muted}10`, border: `1px solid #333`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>◎</div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '10px' }}>See Previous Analysis</div>
              <div style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>View your last neighborhood analysis and previous Drop Test results.</div>
            </div>
            <button onClick={onPrevious} style={{ marginTop: 'auto', padding: '12px 0', background: 'transparent', border: `1px solid ${S.accent}50`, borderRadius: '10px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.06em', cursor: 'pointer' }}>View Dashboard →</button>
          </div>
        </div>
        {/* URL Paste Option */}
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
            placeholder="https://tiktok.com/@wavychronicles"
            style={{ flex: 1, background: S.card2, border: `1px solid ${urlFocused ? S.accent : S.border}`, borderRadius: '10px', padding: '12px 16px', color: S.white, fontFamily: "'DM Sans', sans-serif", fontSize: '14px', outline: 'none', transition: 'border-color 0.15s' }}
          />
          <button
            onClick={onAnalyse}
            style={{ flexShrink: 0, padding: '12px 20px', background: url.trim() ? S.accent : '#1a1a1a', border: 'none', borderRadius: '10px', color: url.trim() ? '#080808' : '#444', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', letterSpacing: '0.08em', cursor: 'pointer', transition: 'background 0.15s, color 0.15s' }}
          >ANALYSE →</button>
        </div>
      </div>
    </div>
  )
}

// ─── Analyzing Screen ─────────────────────────────────────────────────────────
function AnalyzingScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const STEPS = [
    'Scanning your content identity...',
    'Mapping your neighborhood clusters...',
    'Running gap analysis...',
    'Calculating DEO score...',
    'Generating strategy brief...',
  ]
  useEffect(() => {
    let s = 0
    const id = setInterval(() => {
      s++
      setStep(s)
      if (s >= STEPS.length) { clearInterval(id); setTimeout(onComplete, 600) }
    }, 900)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{ minHeight: 'calc(100vh - 60px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
      <style>{`@keyframes crSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}} @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{ maxWidth: '440px', width: '100%', textAlign: 'center' }}>
        <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 40px' }}>
          {[100, 72, 44].map((size, i) => (
            <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: size, height: size, borderRadius: '50%', border: `1px solid rgba(170,255,69,${0.08 + i * 0.06})` }} />
          ))}
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: '50%', height: '1px', transformOrigin: '0 50%', background: 'linear-gradient(to right, transparent, rgba(170,255,69,0.6))', animation: 'crSpin 2s linear infinite' }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '8px', height: '8px', borderRadius: '50%', background: S.accent }} />
        </div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.15em', color: S.accent, marginBottom: '32px', textTransform: 'uppercase' }}>Analyzing...</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {STEPS.map((s, i) => i < step ? (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid #111', animation: 'fadeIn 0.4s ease' }}>
              <span style={{ color: S.green, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px' }}>✓</span>
              <span style={{ fontSize: '14px', color: S.muted, fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
            </div>
          ) : null)}
        </div>
      </div>
    </div>
  )
}

// ─── Collapsible Card ─────────────────────────────────────────────────────────
function CollapsibleCard({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', overflow: 'hidden' }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', color: S.white, textTransform: 'uppercase' }}>{title}</span>
        <span style={{ fontSize: '12px', color: '#555', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', display: 'inline-block' }}>▼</span>
      </button>
      {open && <div style={{ padding: '0 20px 20px' }}>{children}</div>}
    </div>
  )
}

// ─── Results Dashboard ────────────────────────────────────────────────────────
function ResultsDashboard({ onOpenHoodModal }: { onOpenHoodModal: (tab: 'map' | 'scan' | 'brief') => void }) {
  return (
    <div style={{ padding: '40px 32px 80px', maxWidth: '1300px', margin: '0 auto' }}>
      <style>{`@keyframes cdFadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* Identity Card */}
      <div style={{ background: S.card, border: '1px solid #1a1a1a', borderRadius: '20px', padding: '28px 32px', marginBottom: '32px', display: 'flex', alignItems: 'flex-start', gap: '24px', flexWrap: 'wrap', animation: 'cdFadeIn 0.4s ease' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'linear-gradient(135deg,#aaff45,#66cc00)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '22px', color: '#080808', flexShrink: 0 }}>W</div>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: S.white }}>@wavychronicles</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['TikTok', 'Instagram'].map(p => (
                <span key={p} style={{ background: S.card2, border: '1px solid #333', borderRadius: '8px', padding: '4px 10px', fontSize: '11px', color: S.muted, fontFamily: "'DM Sans', sans-serif" }}>{p}</span>
              ))}
            </div>
          </div>
          <div style={{ fontSize: '14px', color: '#e0e0e0', lineHeight: 1.6, maxWidth: '540px', marginBottom: '16px' }}>Cinematic Afrobeats storytelling with intimate behind-the-scenes energy</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {([['284K', 'Followers'], ['87%', 'Engagement Score'], ['312', 'Posts Analysed']] as [string,string][]).map(([val, label], i, arr) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '20px', color: S.white }}>{val}</div>
                  <div style={{ fontSize: '11px', color: S.muted, letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginTop: '2px' }}>{label}</div>
                </div>
                {i < arr.length - 1 && <div style={{ width: '1px', height: '32px', background: '#1a1a1a' }} />}
              </div>
            ))}
          </div>
        </div>
        <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
          <span style={{ background: `${S.accent}20`, color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', padding: '4px 10px', borderRadius: '8px', border: `1px solid ${S.accent}40` }}>Rising 🔥</span>
          <div style={{ background: `${S.accent}12`, border: `1px solid ${S.accent}40`, borderRadius: '12px', padding: '12px 16px', textAlign: 'center' as const }}>
            <div style={{ fontSize: '9px', color: S.accent, fontFamily: "'Syne', sans-serif", letterSpacing: '0.12em', marginBottom: '4px', textTransform: 'uppercase' as const }}>DEO SCORE</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '36px', color: S.accent, lineHeight: 1 }}>82</div>
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '60% 1fr', gap: '20px', alignItems: 'start' }}>

        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Card 1: Content DNA */}
          <CollapsibleCard title="CONTENT DNA">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {[
                { label: 'VISUAL STYLE', value: 'Warm-toned, shallow depth-of-field, intimate close-ups' },
                { label: 'EDITING PATTERN', value: 'Slow cuts with 3–8s holds, minimal transitions' },
                { label: 'AUDIO PATTERN', value: 'Lo-fi Afrobeats, bedroom R&B production, raw vocals' },
                { label: 'CAPTION STRUCTURE', value: 'Short hook + open question. Drives saves and comments.' },
                { label: 'EMOTIONAL TONE', value: 'Vulnerable, aspirational, parasocial intimacy' },
                { label: 'NICHE CLASSIFICATION', value: 'Indie Afrobeats / Bedroom R&B — emerging sub-genre' },
              ].map((attr, i) => (
                <div key={i} style={{ background: S.card2, border: '1px solid #252525', borderRadius: '10px', padding: '14px 16px' }}>
                  <div style={{ fontSize: '9px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' as const, marginBottom: '6px' }}>{attr.label}</div>
                  <div style={{ fontSize: '13px', color: S.white, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.4 }}>{attr.value}</div>
                </div>
              ))}
            </div>
          </CollapsibleCard>

          {/* Card 2: Trend Cluster Map */}
          <CollapsibleCard title="TREND CLUSTER MAP">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { name: 'Soft Bedroom Performance', growth: '+312%', growthColor: S.accent, isMain: true, creators: ['@wavychronicles', '@soulfulbeats_', '@nairobi.wav'], variations: ['Candlelit versions', 'Acoustic guitar layer', 'Phone mic (intentional)'] },
                { name: 'Artist Origin Narrative', growth: '+180%', growthColor: S.accent, isMain: false, creators: ['@wavytales_', '@afro.diary', '@therawpath'], variations: ['Childhood photo montage', '"First recording" reveal', 'Voice memo throwback'] },
                { name: 'Studio Behind-the-Scenes', growth: '+155%', growthColor: S.accent, isMain: false, creators: ['@studiorat.wav', '@beatmake.ng', '@producerlife_'], variations: ['Screen-recording the DAW', 'Producer + artist collab', 'Session musician feature'] },
                { name: 'Live Street Performance', growth: 'Peak +12%', growthColor: S.blue, isMain: false, creators: ['@sidewalk.sessions', '@streetsouls_', '@openmic.daily'], variations: ['One-take challenge', 'Crowd reaction cut', 'Location tagging series'] },
              ].map((cl, i) => (
                <div key={i} style={{ borderRadius: '16px', padding: '18px', background: cl.isMain ? 'linear-gradient(135deg,#0f1a00,#0d1300)' : S.card2, border: cl.isMain ? `1px solid ${S.accent}55` : '1px solid #1e1e1e', boxShadow: cl.isMain ? `0 0 36px rgba(170,255,69,0.07)` : 'none', position: 'relative' as const, overflow: 'hidden' }}>
                  {cl.isMain && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 10px', borderRadius: '999px', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase' as const, background: `${S.accent}20`, color: S.accent, border: `1px solid ${S.accent}40`, marginBottom: '10px' }}>● Your Cluster</span>}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '0' }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px', color: cl.isMain ? S.accent : S.white, lineHeight: 1.25, flex: 1 }}>{cl.name}</div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px', color: cl.growthColor, flexShrink: 0 }}>{cl.growth}</div>
                  </div>
                  <div style={{ height: '1px', background: '#1a1a1a', margin: '12px 0' }} />
                  <div style={{ fontSize: '10px', color: '#555', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' as const, marginBottom: '7px' }}>Creators Driving Trend</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '10px' }}>
                    {cl.creators.map((c, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#e0e0e0', fontFamily: "'DM Sans', sans-serif" }}>
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#333', flexShrink: 0, display: 'inline-block' }} />{c}
                      </div>
                    ))}
                  </div>
                  <div style={{ height: '1px', background: '#1a1a1a', margin: '8px 0' }} />
                  <div style={{ fontSize: '10px', color: '#555', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' as const, marginBottom: '7px' }}>Emerging Variations</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {cl.variations.map((v, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', fontSize: '12px', color: '#e0e0e0', fontFamily: "'DM Sans', sans-serif", lineHeight: 1.35 }}>
                        <span style={{ color: S.accent, flexShrink: 0, fontSize: '9px', marginTop: '3px' }}>▸</span>{v}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleCard>

          {/* Card 3: Content Gap Analysis */}
          <CollapsibleCard title="CONTENT GAP ANALYSIS">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { pct: '+240%', format: 'Bedroom Acoustic Versions', why: 'Your audience responds to intimacy. This format converts.', opp: 98 },
                { pct: '+180%', format: 'Fan Reaction Compilations', why: 'Social proof content is underused in your cluster.', opp: 74 },
                { pct: '+155%', format: 'Day-in-the-Life Tour Content', why: 'Behind the scenes is your strongest suit. Go further.', opp: 64 },
              ].map((gap, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', background: S.card2, border: '1px solid #252525', borderRadius: '12px', padding: '16px 18px', borderLeft: `3px solid ${S.accent}` }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '26px', color: S.accent, flexShrink: 0, minWidth: '72px', lineHeight: 1 }}>{gap.pct}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '13px', color: S.white, marginBottom: '5px' }}>{gap.format}</div>
                    <div style={{ fontSize: '12px', color: '#aaa', lineHeight: 1.5, marginBottom: '10px' }}>{gap.why}</div>
                    <div style={{ height: '3px', background: '#1a1a1a', borderRadius: '2px', overflow: 'hidden', marginBottom: '4px' }}>
                      <div style={{ height: '100%', width: `${gap.opp}%`, background: `linear-gradient(90deg, ${S.accent}, transparent)`, borderRadius: '2px' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#444', marginBottom: '10px' }}>
                      <span>Opportunity Score</span>
                      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: S.accent }}>{gap.opp}%</span>
                    </div>
                    <button style={{ padding: '5px 12px', borderRadius: '8px', border: `1px solid ${S.accent}50`, background: `${S.accent}10`, color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', cursor: 'pointer' }}>EXPLORE →</button>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleCard>

          {/* Card 4: Content In Your Neighborhood */}
          <CollapsibleCard title="CONTENT IN YOUR NEIGHBORHOOD">
            <div style={{ fontSize: '12px', color: '#555', marginBottom: '12px', fontFamily: "'DM Sans', sans-serif" }}>Top performing formats from creators in your cluster — scroll to browse</div>
            <div style={{ display: 'flex', gap: '14px', overflowX: 'auto', paddingBottom: '8px', scrollbarWidth: 'none' as const }}>
              {[
                { bg: 'linear-gradient(160deg,#0f1a00,#1a3300,#0a1200)', letter: 'W', lGrad: 'linear-gradient(135deg,#aaff45,#66cc00)', handle: '@wavychronicles', title: 'Bedroom Acoustic Take', views: '4.2M', eng: '98%', badge: 'Your Cluster', badgeColor: 'rgba(170,255,69,0.12)', badgeText: S.accent, isGap: false },
                { bg: 'linear-gradient(160deg,#1a0a00,#2e1400,#1a0800)', letter: 'S', lGrad: 'linear-gradient(135deg,#ff6b00,#ffaa00)', handle: '@soulfulbeats_', title: 'Late-Night Voice Memo', views: '2.8M', eng: '91%', badge: '🔥 Rising', badgeColor: 'rgba(255,100,50,0.15)', badgeText: '#ff6432', isGap: false },
                { bg: 'linear-gradient(160deg,#0a0020,#150040,#080018)', letter: 'N', lGrad: 'linear-gradient(135deg,#7b2fbe,#aa44ff)', handle: '@nairobi.wav', title: 'Loop Station Freestyle', views: '3.6M', eng: '87%', badge: 'Loop Session', badgeColor: 'rgba(122,68,255,0.15)', badgeText: '#9b5fff', isGap: false },
                { bg: 'linear-gradient(160deg,#001520,#002a40,#000f18)', letter: 'K', lGrad: 'linear-gradient(135deg,#1a5f8a,#2b8fcc)', handle: '@kobitheartist', title: 'Verse Preview Drop', views: '1.9M', eng: '83%', badge: 'Peak', badgeColor: 'rgba(74,158,255,0.15)', badgeText: S.blue, isGap: false },
                { bg: 'linear-gradient(160deg,#001500,#002800,#000e00)', letter: 'Q', lGrad: 'linear-gradient(135deg,#006633,#009944)', handle: '@quietroom.music', title: 'Mirror Selfie Performance', views: '1.1M', eng: '79%', badge: '↑ Emerging', badgeColor: `${S.accent}20`, badgeText: S.accent, isGap: false },
                { bg: '#0d0d0d', letter: '?', lGrad: `rgba(170,255,69,0.12)`, handle: 'Gap Opportunity', title: 'Candlelit Acoustic Version', views: '+240%', eng: 'growth signal', badge: 'Gap Opportunity', badgeColor: `${S.accent}20`, badgeText: S.accent, isGap: true },
              ].map((card, i) => (
                <div key={i} style={{ flexShrink: 0, width: '180px', borderRadius: '16px', overflow: 'hidden', background: S.card2, border: card.isGap ? `1px dashed ${S.accent}40` : '1px solid #1e1e1e', cursor: 'pointer' }}>
                  <div style={{ width: '100%', aspectRatio: '9/14', position: 'relative' as const, overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 0, background: card.bg }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)' }} />
                    {card.isGap && (
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px dashed #333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#444', fontSize: '18px' }}>+</div>
                        <div style={{ fontSize: '9px', color: '#2a2a2a', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' as const, textAlign: 'center' as const, padding: '0 12px' }}>Gap · No one owns this</div>
                      </div>
                    )}
                    <div style={{ position: 'absolute', bottom: '10px', left: '10px' }}>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '16px', color: '#fff', lineHeight: 1 }}>{card.views}</div>
                      <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>{card.isGap ? 'growth signal' : 'avg views'}</div>
                    </div>
                  </div>
                  <div style={{ padding: '10px 12px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '7px' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: card.lGrad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#080808', flexShrink: 0 }}>{card.letter}</div>
                      <span style={{ fontSize: '11px', color: card.isGap ? S.accent : '#ccc', fontFamily: "'DM Sans', sans-serif" }}>{card.handle}</span>
                    </div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', color: S.white, lineHeight: 1.3, marginBottom: '6px' }}>{card.title}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '6px' }}>
                      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', color: S.accent }}>{card.eng}</span>
                      {!card.isGap && <span style={{ fontSize: '9px', color: '#555' }}>engagement</span>}
                    </div>
                    <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: '999px', fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' as const, background: card.badgeColor, color: card.badgeText, border: `1px solid ${card.badgeText}60` }}>{card.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleCard>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky' as const, top: '80px' }}>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: `1px solid ${S.border}` }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase' as const, color: S.white }}>Your Neighborhood</div>
            </div>
            <div style={{ padding: '16px 20px' }}>

              {/* Similar Creators */}
              <div style={{ marginBottom: '4px' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', color: '#555', marginBottom: '10px', textTransform: 'uppercase' as const }}>Similar Creators</div>
                {[
                  { letter: 'S', grad: 'linear-gradient(135deg,#ff6b00,#ffaa00)', handle: '@soulfulbeats_', count: '198K' },
                  { letter: 'N', grad: 'linear-gradient(135deg,#7b2fbe,#aa44ff)', handle: '@nairobi.wav', count: '341K' },
                  { letter: 'K', grad: 'linear-gradient(135deg,#0066cc,#44aaff)', handle: '@kobitheartist', count: '127K' },
                  { letter: 'Q', grad: 'linear-gradient(135deg,#00aa44,#44ff88)', handle: '@quietroom.music', count: '89K' },
                ].map((c, i, arr) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', borderBottom: i < arr.length - 1 ? '1px solid #1e1e1e' : 'none' }}>
                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: c.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#080808', flexShrink: 0 }}>{c.letter}</div>
                    <span style={{ fontSize: '13px', color: S.white, fontFamily: "'DM Sans', sans-serif", flex: 1 }}>{c.handle}</span>
                    <span style={{ fontSize: '11px', color: '#666', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap' as const }}>{c.count}</span>
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', background: '#1a1a1a', margin: '14px 0' }} />

              {/* Similar Formats */}
              <div style={{ marginBottom: '4px' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', color: '#555', marginBottom: '10px', textTransform: 'uppercase' as const }}>Similar Formats</div>
                <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '6px' }}>
                  {['Phone-recorded studio takes', 'Mirror selfie performances', 'Unboxed raw vocals', 'Verse preview drops', 'Loop station sessions', 'Voice memo reveals'].map((f, i) => (
                    <span key={i} style={{ padding: '5px 10px', borderRadius: '999px', fontSize: '11px', color: '#e0e0e0', background: '#1a1a1a', border: '1px solid #252525', fontFamily: "'DM Sans', sans-serif" }}>{f}</span>
                  ))}
                </div>
              </div>

              <div style={{ height: '1px', background: '#1a1a1a', margin: '14px 0' }} />

              {/* Similar Storytelling Styles */}
              <div style={{ marginBottom: '4px' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', color: '#555', marginBottom: '10px', textTransform: 'uppercase' as const }}>Similar Storytelling Styles</div>
                {[
                  'The come-up arc — documenting the grind before the breakthrough',
                  'Late-night creative session — imperfect, present-tense, real',
                  'Unfinished song preview — creates urgency and anticipation',
                  'Reaction to own music — mirrors audience emotion',
                ].map((s, i, arr) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '6px 0', borderBottom: i < arr.length - 1 ? '1px solid #1a1a1a' : 'none', fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#e0e0e0', lineHeight: 1.4 }}>
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: S.accent, flexShrink: 0, marginTop: '6px', display: 'inline-block' }} />{s}
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', background: '#1a1a1a', margin: '14px 0' }} />

              {/* Rising Variations */}
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', color: '#555', marginBottom: '10px', textTransform: 'uppercase' as const }}>Rising Variations</div>
                {[
                  'Candlelit acoustic versions — lo-fi, intimate, high save rate',
                  'LoFi camera aesthetic — grain filter, VHS look, intentional imperfection',
                  'Verse-only short cuts — 15s format, hooks audience into full track',
                  'Freestyle over sample — shows range, drives comments',
                ].map((v, i, arr) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', padding: '6px 0', borderBottom: i < arr.length - 1 ? '1px solid #1a1a1a' : 'none', fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#e0e0e0', lineHeight: 1.4 }}>
                    <span style={{ color: S.accent, flexShrink: 0, fontSize: '9px', marginTop: '3px' }}>▸</span>{v}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA buttons */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
        <button onClick={() => onOpenHoodModal('map')} style={{ flex: 1, padding: '14px 0', background: 'transparent', border: `1.5px solid ${S.accent}`, borderRadius: '12px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>See Hood Map →</button>
        <button onClick={() => onOpenHoodModal('brief')} style={{ flex: 1, padding: '14px 0', background: S.accent, border: 'none', borderRadius: '12px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>See Strategy Brief →</button>
      </div>

      <DropTestEmbed />
    </div>
  )
}

// ─── Main Dashboard ────────────────────────────────────────────────────────────
export default function CreatorDashboard({ session, onLogout, onDropTest }: Props) {
  const [creatorView, setCreatorView] = useState<'first' | 'analyzing' | 'results'>('first')
  const [hoodModalOpen, setHoodModalOpen] = useState(false)
  const [hoodModalInitialTab, setHoodModalInitialTab] = useState<'map' | 'scan' | 'brief'>('map')

  const handleAnalyse = () => setCreatorView('analyzing')
  const handlePrevious = () => setCreatorView('results')
  const handleAnalyzeComplete = () => setCreatorView('results')

  const openHoodModal = (tab: 'map' | 'scan' | 'brief') => {
    setHoodModalInitialTab(tab)
    setHoodModalOpen(true)
  }

  const showMainApp = creatorView === 'results'

  useEffect(() => {
    if (creatorView === 'results') {
      const w = window as any

      w.openVisualMap = () => openHoodModal('map')

      setTimeout(() => {
        if (w.__setAppView) w.__setAppView('results')

        setTimeout(() => {
          try {
            const p = CREATOR_PROFILE

            const avatar = document.querySelector('.avatar')
            if (avatar) avatar.textContent = 'W'

            const handleName = document.querySelector('.handle-name')
            if (handleName) handleName.textContent = p.handle

            const identitySub = document.querySelector('.identity-sub')
            if (identitySub) identitySub.textContent = p.contentIdentity

            const statVals = document.querySelectorAll('#identity-card .stat-val')
            if (statVals[0]) statVals[0].textContent = p.followers
            if (statVals[1]) statVals[1].textContent = p.engagement
            if (statVals[2]) statVals[2].textContent = String(p.postsAnalysed)

            const clusterName = document.querySelector('.cluster-assign-name')
            if (clusterName) clusterName.textContent = `"${p.clusterName}"`

            const clusterSub = document.querySelector('.cluster-assign-sub')
            if (clusterSub) clusterSub.textContent = p.clusterTrend

            const deoScore = document.querySelector('.deo-score-num')
            if (deoScore) deoScore.textContent = String(p.deoScore)

            const dnaVals = document.querySelectorAll('#dna-grid .dna-card .dna-value')
            const dnaKeys = ['hookSpeed', 'visualDensity', 'audioCharacter', 'captionStyle', 'emotionalPull', 'formatMix'] as const
            dnaKeys.forEach((k, i) => {
              if (dnaVals[i]) dnaVals[i].textContent = p.contentDna[k]
            })

            const gapItems = document.querySelectorAll('#gaps-grid .gap-dash-item')
            p.contentGaps.forEach((gap, i) => {
              if (!gapItems[i]) return
              const titleEl = gapItems[i].querySelector('span') as HTMLElement | null
              const descEl = gapItems[i].children[2] as HTMLElement | null
              if (titleEl) titleEl.textContent = gap.title
              if (descEl) descEl.textContent = gap.desc
            })
          } catch (e) {
            console.warn('Creator data injection error', e)
          }
        }, 500)
      }, 100)
    }
  }, [creatorView])

  return (
    <div style={{ background: S.bg, minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <HoodModal
        open={hoodModalOpen}
        onClose={() => setHoodModalOpen(false)}
        initialTab={hoodModalInitialTab}
        title="@wavychronicles · HOOD"
        centerNode={{ letter: 'W', label: '@wavychronicles', color: S.accent }}
        nodes={ARTIST_NODES}
        clusterZones={ARTIST_CLUSTER_ZONES}
        unclaimedZone={{ text: '+240% · Acoustic Versions · unclaimed', x: '82%', y: '46%' }}
        scanEvents={ARTIST_SCAN_EVENTS}
        briefData={ARTIST_BRIEF_DATA}
      />

      <CreatorNav onLogout={onLogout} onDropTest={onDropTest} session={session} onHome={() => setCreatorView('first')} />

      {creatorView === 'first' && (
        <CreatorFirstScreen onAnalyse={handleAnalyse} onPrevious={handlePrevious} />
      )}

      {creatorView === 'analyzing' && (
        <AnalyzingScreen onComplete={handleAnalyzeComplete} />
      )}

      <div style={{ display: showMainApp ? 'block' : 'none' }}>
        {showMainApp && <MainApp />}
      </div>

      {showMainApp && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 200 }}>
          <button
            onClick={() => setCreatorView('first')}
            style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '999px', padding: '10px 18px', color: S.muted, fontSize: '12px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 20px rgba(0,0,0,0.4)', transition: 'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.color = S.white; e.currentTarget.style.borderColor = '#444' }}
            onMouseLeave={e => { e.currentTarget.style.color = S.muted; e.currentTarget.style.borderColor = S.border }}
          >← Dashboard</button>
        </div>
      )}
    </div>
  )
}
