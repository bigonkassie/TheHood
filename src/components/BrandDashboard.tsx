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

const S = {
  bg: '#0A0A0A', card: '#141414', card2: '#1C1C1C',
  accent: '#AAFF45', amber: '#FFB830', blue: '#4A9EFF',
  green: '#44CC77', white: '#F5F5F5', muted: '#AAAAAA', border: '#2A2A2A',
}

// ─── Brand hood data ───────────────────────────────────────────────────────────
const BRAND_HOOD_NODES: HoodNode[] = [
  { handle: 'NYX', letter: 'NYX', color: '#cc0066', x: '26%', y: '24%', deo: 79, cluster: 'Drugstore Beauty', followers: '6.2M', engagement: '72%' },
  { handle: 'MAC', letter: 'MAC', color: '#7b2fbe', x: '74%', y: '22%', deo: 84, cluster: 'Professional Makeup', followers: '11M', engagement: '68%' },
  { handle: 'Topicals', letter: 'TP', color: '#0066cc', x: '18%', y: '68%', deo: 88, cluster: 'Inclusive Skincare', followers: '890K', engagement: '91%' },
  { handle: 'Rare Beauty', letter: 'RB', color: '#cc4400', x: '78%', y: '66%', deo: 92, cluster: 'Inclusive Luxury', followers: '4.8M', engagement: '88%' },
  { handle: '@glowwithfunmi', letter: 'GF', color: '#ff6b00', x: '36%', y: '78%', deo: 89, cluster: 'Beauty Creator', followers: '312K', engagement: '91%' },
  { handle: '@beautybychisom', letter: 'BC', color: '#00aa44', x: '62%', y: '80%', deo: 84, cluster: 'Beauty Creator', followers: '198K', engagement: '85%' },
]

const BRAND_CLUSTER_ZONES: ClusterZone[] = [
  { label: 'Inclusive Beauty', color: '#AAFF45', cx: '50%', cy: '45%', rx: '28%', ry: '22%' },
  { label: 'Luxury', color: '#cc4400', cx: '76%', cy: '58%', rx: '15%', ry: '18%' },
  { label: 'Creators', color: '#ff6b00', cx: '50%', cy: '78%', rx: '18%', ry: '10%' },
]

const BRAND_SCAN_EVENTS: ScanEvent[] = [
  { badge: 'NEW ENTRY', color: '#4A9EFF', text: 'Topicals entered Educational Skincare cluster — overlap with Fentyskin detected', time: 'just now' },
  { badge: 'RISING', color: '#44CC77', text: 'Educational ingredient content up +312% — Fentyskin cluster gap confirmed', time: '3h ago' },
  { badge: 'OPPORTUNITY', color: '#AAFF45', text: '"Founder-led skincare routine" format unclaimed across all competitor clusters', time: '5h ago' },
  { badge: 'NEW ENTRY', color: '#4A9EFF', text: 'Rare Beauty launching tutorial series — adjacent cluster movement', time: '8h ago' },
  { badge: 'RISING', color: '#44CC77', text: '@glowwithfunmi engagement rate up 28% — strongest creator signal this week', time: '1d ago' },
]

const BRAND_BRIEF_DATA: BriefData = {
  deo: 86,
  cluster: 'Inclusive Beauty',
  trend: '+198% 🔥',
  contentGaps: [
    { pct: '+312%', label: 'Educational ingredient breakdowns' },
    { pct: '+220%', label: 'Founder-led skincare routine' },
    { pct: '+175%', label: 'Skin prep tutorial series' },
  ],
  recommendedFormats: [
    { format: 'Ingredient education series', badge: 'RISING 🔥', badgeColor: '#44CC77' },
    { format: 'Community skin story', badge: 'TRENDING', badgeColor: '#4A9EFF' },
    { format: 'Product launch reveal', badge: 'STABLE', badgeColor: '#AAAAAA' },
  ],
}

// ─── Creator roster data ───────────────────────────────────────────────────────
const BRAND_CREATORS = [
  { handle: '@skincarewithtemi', niche: 'Skincare Education', deo: 91, posts: 8, eng: 89, status: 'ACTIVE', color: '#7b2fbe', letter: 'T' },
  { handle: '@glowwithfunmi', niche: 'Beauty', deo: 89, posts: 6, eng: 84, status: 'ACTIVE', color: '#ff6b00', letter: 'F' },
  { handle: '@fitnesswithtunde', niche: 'Fitness', deo: 86, posts: 5, eng: 81, status: 'ACTIVE', color: '#cc0066', letter: 'T' },
  { handle: '@techwithleke', niche: 'Tech Education', deo: 88, posts: 4, eng: 79, status: 'ACTIVE', color: '#cc2200', letter: 'L' },
  { handle: '@beautybychisom', niche: 'Beauty', deo: 84, posts: 7, eng: 77, status: 'ACTIVE', color: '#ffaa00', letter: 'C' },
  { handle: '@streetstyle.ng', niche: 'Fashion', deo: 82, posts: 3, eng: 74, status: 'ACTIVE', color: '#009999', letter: 'S' },
  { handle: '@naturalglowng', niche: 'Beauty', deo: 78, posts: 5, eng: 71, status: 'NEEDS ATTENTION', color: '#0066cc', letter: 'N' },
  { handle: '@foodwithngozi', niche: 'Food', deo: 79, posts: 2, eng: 68, status: 'NEEDS ATTENTION', color: '#cc7700', letter: 'N' },
]

const BRAND_CAMPAIGNS = [
  { name: 'Fentyskin Q2 Beauty', creators: 4, status: 'ACTIVE', statusColor: '#44CC77', progress: 50, week: 'Week 3 of 6', avgDeo: 84 },
  { name: 'Nike Africa Creator Push', creators: 2, status: 'BRIEFING', statusColor: '#4A9EFF', starts: 'In 5 days' },
  { name: 'Flutterwave Creator Program', creators: 2, status: 'NEGOTIATING', statusColor: '#FFB830' },
]

// ─── Components ────────────────────────────────────────────────────────────────
function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <span onClick={onClick} style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.15em', color: '#fff', cursor: onClick ? 'pointer' : 'default' }}>
      NAB<span style={{ position: 'relative', display: 'inline-block' }}>O<span style={{ position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', background: S.accent, left: '50%', top: '52%', transform: 'translate(-50%,-50%)' }} /></span>RHOOD
    </span>
  )
}

function DropTestBtn({ onClick }: { onClick: () => void }) {
  return (
    <>
      <style>{`@keyframes bdtGlow{0%,100%{box-shadow:0 0 8px rgba(170,255,69,0.4);}50%{box-shadow:0 0 20px rgba(170,255,69,0.8);}}`}</style>
      <button onClick={onClick} style={{ padding: '6px 14px', background: S.accent, border: 'none', borderRadius: '999px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.06em', cursor: 'pointer', animation: 'bdtGlow 2s ease-in-out infinite', display: 'flex', alignItems: 'center', gap: '4px' }}>↓ Drop Test</button>
    </>
  )
}

type Tab = 'first' | 'hood' | 'creators' | 'campaigns'

function BrandNav({ tab, setTab, onLogout, onDropTest, session }: {
  tab: Tab; setTab: (t: Tab) => void; onLogout: () => void; onDropTest: () => void; session: Session
}) {
  const [dropOpen, setDropOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setDropOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const navTabs: [Tab, string][] = [['hood', 'HOOD'], ['creators', 'CREATORS'], ['campaigns', 'CAMPAIGNS']]

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${S.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', height: '60px' }}>
      <Wordmark onClick={() => setTab('first')} />
      <div style={{ display: 'flex', gap: '4px', background: '#080808', border: `1px solid #181818`, borderRadius: '20px', padding: '3px' }}>
        {navTabs.map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.08em', padding: '5px 14px', borderRadius: '16px', border: 'none', background: tab === id ? 'rgba(170,255,69,0.1)' : 'transparent', color: tab === id ? S.accent : '#444', cursor: 'pointer' }}>{label}</button>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <DropTestBtn onClick={onDropTest} />
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <span style={{ fontSize: '18px' }}>🔔</span>
          <span style={{ position: 'absolute', top: '-4px', right: '-6px', background: S.accent, color: '#080808', borderRadius: '999px', fontSize: '9px', fontWeight: 800, padding: '1px 4px', fontFamily: "'Syne', sans-serif" }}>5</span>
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
              <button onClick={onLogout} style={{ display: 'block', width: '100%', padding: '8px 12px', background: 'none', border: 'none', color: '#ff6060', fontSize: '13px', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif" }}>Sign out</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

function BrandFirstScreen({ onAnalyse, onRoster }: { onAnalyse: () => void; onRoster: () => void }) {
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
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '10px' }}>Analyse Brand</div>
              <div style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>Get your brand&apos;s content neighborhood map, narrative clusters, competitive positioning, and creators driving your category.</div>
            </div>
            <button onClick={onAnalyse} style={{ marginTop: 'auto', padding: '12px 0', background: S.accent, border: 'none', borderRadius: '10px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.06em', cursor: 'pointer' }}>Start Analysis →</button>
          </div>
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '36px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: `${S.muted}10`, border: `1px solid #333`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>▦</div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '10px' }}>See Creator Roster</div>
              <div style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>View your creator partnerships, campaign performance, DEO rankings, and creator intelligence across your campaigns.</div>
            </div>
            <button onClick={onRoster} style={{ marginTop: 'auto', padding: '12px 0', background: 'transparent', border: `1px solid ${S.accent}50`, borderRadius: '10px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.06em', cursor: 'pointer' }}>Open Roster →</button>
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
            placeholder="https://instagram.com/brandhandle"
            style={{ flex: 1, background: S.card2, border: `1px solid ${urlFocused ? S.accent : S.border}`, borderRadius: '10px', padding: '11px 14px', color: S.white, fontFamily: "'DM Sans', sans-serif", fontSize: '13px', outline: 'none', transition: 'border-color 0.15s' }}
          />
          <button
            onClick={() => { if (url.trim()) onAnalyse() }}
            style={{ background: url.trim() ? S.accent : '#1a1a1a', border: 'none', borderRadius: '10px', padding: '11px 20px', color: url.trim() ? '#080808' : '#444', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: url.trim() ? 'pointer' : 'default', whiteSpace: 'nowrap' as const, transition: 'background 0.15s' }}
          >ANALYSE →</button>
        </div>
      </div>
    </div>
  )
}

function AnalyzingScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const STEPS = ['Scanning brand content identity...', 'Mapping narrative clusters...', 'Identifying creator overlap...', 'Calculating competitive positioning...', 'Generating brand brief...']
  useEffect(() => {
    let s = 0
    const id = setInterval(() => { s++; setStep(s); if (s >= STEPS.length) { clearInterval(id); setTimeout(onComplete, 600) } }, 900)
    return () => clearInterval(id)
  }, [])
  return (
    <div style={{ minHeight: 'calc(100vh - 60px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
      <style>{`@keyframes baSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}} @keyframes baFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{ maxWidth: '440px', width: '100%', textAlign: 'center' }}>
        <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 40px' }}>
          {[100, 72, 44].map((size, i) => <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: size, height: size, borderRadius: '50%', border: `1px solid rgba(170,255,69,${0.08 + i * 0.06})` }} />)}
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: '50%', height: '1px', transformOrigin: '0 50%', background: 'linear-gradient(to right, transparent, rgba(170,255,69,0.6))', animation: 'baSpin 2s linear infinite' }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '8px', height: '8px', borderRadius: '50%', background: S.accent }} />
        </div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.15em', color: S.accent, marginBottom: '32px' }}>ANALYZING...</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {STEPS.map((s, i) => i < step ? (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid #111', animation: 'baFade 0.4s ease' }}>
              <span style={{ color: S.green, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px' }}>✓</span>
              <span style={{ fontSize: '14px', color: S.muted, fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
            </div>
          ) : null)}
        </div>
      </div>
    </div>
  )
}

// ─── Collapsible Card ──────────────────────────────────────────────────────────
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

// ─── Brand Results View ────────────────────────────────────────────────────────
function BrandResultsView({ onOpenHoodModal }: { onOpenHoodModal: (tab: 'map' | 'scan' | 'brief') => void }) {
  return (
    <div style={{ padding: '40px 32px 80px', maxWidth: '1300px', margin: '0 auto' }}>
      <style>{`@keyframes brFadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* Top Identity Card */}
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '28px 32px', marginBottom: '28px', display: 'flex', alignItems: 'flex-start', gap: '24px', flexWrap: 'wrap', animation: 'brFadeIn 0.4s ease' }}>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: S.white }}>@fentyskin</div>
            <span style={{ background: `${S.accent}20`, color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', padding: '4px 12px', borderRadius: '999px', border: `1px solid ${S.accent}40` }}>Rising 🔥</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
            {['Instagram', 'TikTok'].map(p => (
              <span key={p} style={{ background: '#1C1C1C', border: `1px solid #333`, borderRadius: '999px', padding: '3px 10px', fontSize: '11px', color: S.muted, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{p}</span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '24px', marginBottom: '14px', flexWrap: 'wrap' }}>
            {[['FOLLOWERS', '2.8M'], ['ENGAGEMENT', '76%'], ['POSTS ANALYSED', '312']].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: '9px', color: '#555', fontFamily: "'Syne', sans-serif", letterSpacing: '0.1em', marginBottom: '2px' }}>{label}</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: S.white }}>{val}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: '13px', color: S.muted, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5 }}>
            Content Identity: <span style={{ color: S.white }}>"Luxury inclusive beauty with high-contrast visual storytelling and community-first campaigns"</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
          <div style={{ background: `${S.accent}12`, border: `1px solid ${S.accent}40`, borderRadius: '12px', padding: '12px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: '9px', color: S.accent, fontFamily: "'Syne', sans-serif", letterSpacing: '0.12em', marginBottom: '4px' }}>CATEGORY DEO</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '36px', color: S.accent, lineHeight: 1 }}>86</div>
          </div>
          <div style={{ background: '#141414', border: '1px solid #222', borderRadius: '10px', padding: '8px 14px', textAlign: 'center' }}>
            <div style={{ fontSize: '9px', color: '#555', fontFamily: "'Syne', sans-serif", letterSpacing: '0.1em', marginBottom: '2px' }}>CLUSTER</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', color: S.blue }}>Inclusive Beauty Campaign</div>
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: '20px', alignItems: 'start' }}>

        {/* LEFT 60% */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Card 1: Content DNA */}
          <CollapsibleCard title="CONTENT DNA">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {[
                { label: 'VISUAL STYLE', value: 'High contrast, diverse skin tones, studio lighting' },
                { label: 'CAMPAIGN FORMAT', value: 'Community feature + product reveal' },
                { label: 'CAPTION STRUCTURE', value: 'Statement + community question' },
                { label: 'CONVERSION SIGNAL', value: 'High saves + link clicks' },
                { label: 'EMOTIONAL TONE', value: 'Empowering, inclusive, aspirational' },
                { label: 'CATEGORY POSITION', value: 'Inclusive luxury — owned space' },
              ].map((attr, i) => (
                <div key={i} style={{ background: S.card2, borderRadius: '10px', padding: '14px' }}>
                  <div style={{ fontSize: '9px', color: '#555', fontFamily: "'Syne', sans-serif", letterSpacing: '0.1em', marginBottom: '4px' }}>{attr.label}</div>
                  <div style={{ fontSize: '12px', color: S.white, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.4 }}>{attr.value}</div>
                </div>
              ))}
            </div>
          </CollapsibleCard>

          {/* Card 2: Category Cluster Map */}
          <CollapsibleCard title="CATEGORY CLUSTER MAP">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {[
                { name: 'Inclusive Beauty Campaigns', growth: '+198%', badge: 'YOUR CLUSTER', isMain: true },
                { name: 'Educational Skincare Content', growth: '+312%', badge: 'NOT IN YOUR MIX', isMain: false, badgeColor: S.amber },
                { name: 'Aspirational Luxury Beauty', growth: '+145%', badge: null, isMain: false },
                { name: 'UGC-Style Product Reviews', growth: 'Peak +8%', badge: null, isMain: false },
              ].map((cl, i) => (
                <div key={i} style={{ background: S.card2, borderRadius: '10px', padding: '14px', border: cl.isMain ? `1px solid ${S.accent}50` : '1px solid #222' }}>
                  <div style={{ fontSize: '12px', color: S.white, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: '6px', lineHeight: 1.3 }}>{cl.name}</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '16px', color: cl.isMain ? S.accent : S.muted, marginBottom: cl.badge ? '6px' : 0 }}>{cl.growth}</div>
                  {cl.badge && <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '9px', color: (cl as any).badgeColor ?? S.accent, background: `${(cl as any).badgeColor ?? S.accent}15`, padding: '2px 8px', borderRadius: '4px' }}>{cl.badge}</span>}
                </div>
              ))}
            </div>
          </CollapsibleCard>

          {/* Card 3: Content Gap Analysis */}
          <CollapsibleCard title="CONTENT GAP ANALYSIS">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { pct: '+312%', label: 'Educational ingredient breakdowns', color: S.accent },
                { pct: '+220%', label: 'Founder-led skincare routine', color: S.green },
                { pct: '+175%', label: 'Skin prep tutorial series', color: S.blue },
              ].map((gap, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: S.card2, borderRadius: '10px', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px', color: gap.color, flexShrink: 0 }}>{gap.pct}</span>
                    <span style={{ fontSize: '13px', color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{gap.label}</span>
                  </div>
                  <button style={{ flexShrink: 0, background: 'none', border: `1px solid ${gap.color}40`, borderRadius: '6px', color: gap.color, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '9px', letterSpacing: '0.1em', padding: '4px 10px', cursor: 'pointer', whiteSpace: 'nowrap' }}>TEST NOW →</button>
                </div>
              ))}
            </div>
          </CollapsibleCard>

          {/* Card 4: Content In Your Category */}
          <CollapsibleCard title="CONTENT IN YOUR CATEGORY">
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
              {[
                { platform: 'Instagram', type: 'Shade Range Reveal', growth: '+198%', desc: 'Inclusive reveal with diverse models' },
                { platform: 'TikTok', type: 'Ingredient Story', growth: '+312%', desc: 'Breaking down product ingredients in video' },
                { platform: 'Instagram', type: 'Community Feature', growth: '+180%', desc: 'Customer skin story as hero content' },
                { platform: 'TikTok', type: 'Founder Routine', growth: '+220%', desc: 'Rihanna-led skincare routine walkthrough' },
                { platform: 'Instagram', type: 'Before & After', growth: '+155%', desc: 'Real customer transformation with consent' },
              ].map((card, i) => (
                <div key={i} style={{ flexShrink: 0, width: '160px', background: S.card2, borderRadius: '12px', padding: '14px', border: '1px solid #222' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '9px', color: card.platform === 'TikTok' ? '#FF0050' : '#E1306C', background: card.platform === 'TikTok' ? 'rgba(255,0,80,0.12)' : 'rgba(225,48,108,0.12)', padding: '2px 7px', borderRadius: '4px' }}>{card.platform}</span>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', color: S.accent }}>{card.growth}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: S.white, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: '4px' }}>{card.type}</div>
                  <div style={{ fontSize: '10px', color: '#666', fontFamily: "'DM Sans', sans-serif", lineHeight: 1.4 }}>{card.desc}</div>
                </div>
              ))}
            </div>
          </CollapsibleCard>
        </div>

        {/* RIGHT 40% */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Brand Narrative Intelligence */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.08em', color: S.accent, marginBottom: '16px' }}>BRAND NARRATIVE INTELLIGENCE</div>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', color: '#555', marginBottom: '8px', textTransform: 'uppercase' }}>Similar Brands in Cluster</div>
              {['Topicals', 'Rare Beauty', 'Charlotte Tilbury'].map((b, i) => (
                <div key={i} style={{ fontSize: '13px', color: S.white, fontFamily: "'DM Sans', sans-serif", padding: '6px 0', borderBottom: i < 2 ? '1px solid #111' : 'none' }}>{b}</div>
              ))}
            </div>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', color: '#555', marginBottom: '8px', textTransform: 'uppercase' }}>Campaign Formats Working</div>
              {['Community feature → product reveal', 'Educational ingredient + demo', 'Founder-led + aspirational lifestyle'].map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0', borderBottom: i < 2 ? '1px solid #111' : 'none' }}>
                  <span style={{ color: S.accent, fontSize: '10px', flexShrink: 0 }}>→</span>
                  <span style={{ fontSize: '12px', color: S.muted, fontFamily: "'DM Sans', sans-serif" }}>{f}</span>
                </div>
              ))}
            </div>

            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', color: '#555', marginBottom: '8px', textTransform: 'uppercase' }}>Narrative Gaps</div>
              {[
                { gap: 'Ingredient science education', growth: '+312%' },
                { gap: 'Founder story series', growth: '+220%' },
                { gap: 'Skin type specific tutorials', growth: '+175%' },
              ].map((g, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0', borderBottom: i < 2 ? '1px solid #111' : 'none' }}>
                  <span style={{ fontSize: '12px', color: S.muted, fontFamily: "'DM Sans', sans-serif" }}>{g.gap}</span>
                  <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', color: S.green }}>{g.growth}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Creators Driving This Conversation */}
          <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.08em', color: S.white, marginBottom: '16px' }}>CREATORS DRIVING THIS CONVERSATION</div>
            {[
              { handle: '@glowwithfunmi', match: '96%', color: '#ff6b00' },
              { handle: '@beautybychisom', match: '91%', color: '#ffaa00' },
              { handle: '@skincarewithtemi', match: '87%', color: '#7b2fbe' },
              { handle: '@naturalglowng', match: '83%', color: '#0066cc' },
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 3 ? '1px solid #111' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: `${c.color}20`, border: `1px solid ${c.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '10px', color: c.color, flexShrink: 0 }}>{c.handle[1].toUpperCase()}</div>
                  <span style={{ fontSize: '13px', color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{c.handle}</span>
                </div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', color: S.green }}>{c.match} cluster match</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA buttons */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
        <button
          onClick={() => onOpenHoodModal('map')}
          style={{ flex: 1, padding: '14px 0', background: 'transparent', border: `1px solid ${S.accent}`, borderRadius: '10px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.06em', cursor: 'pointer' }}
          onMouseEnter={e => (e.currentTarget.style.background = `${S.accent}08`)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >See Hood Map →</button>
        <button
          onClick={() => onOpenHoodModal('brief')}
          style={{ flex: 1, padding: '14px 0', background: S.accent, border: 'none', borderRadius: '10px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.06em', cursor: 'pointer' }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >See Strategy Brief →</button>
      </div>
    </div>
  )
}

// ─── Brand Hood Content (for HOOD tab) ────────────────────────────────────────
function BrandHoodContent({ onOpenHoodModal }: { onOpenHoodModal: (tab: 'map' | 'scan' | 'brief') => void }) {
  return (
    <div style={{ padding: '40px 32px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '26px', color: S.white, margin: '0 0 6px' }}>Fentyskin Brand Hood</h1>
        <p style={{ fontSize: '14px', color: S.muted, fontFamily: "'DM Sans', sans-serif", margin: 0 }}>Your content neighborhood — competitor brands + creator partners</p>
      </div>

      {/* Mini map preview */}
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px', marginBottom: '20px' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: S.white, marginBottom: '14px' }}>Brand Neighborhood Map</div>
        <div style={{ height: '220px', background: '#0D0D0D', borderRadius: '10px', position: 'relative', overflow: 'hidden', marginBottom: '14px' }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.1 }}>
            <defs><pattern id="bdMiniGrid" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1" fill="#AAAAAA" /></pattern></defs>
            <rect width="100%" height="100%" fill="url(#bdMiniGrid)" />
          </svg>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            {BRAND_HOOD_NODES.map(n => (
              <line key={n.handle} x1="50%" y1="50%" x2={n.x} y2={n.y} stroke={n.color} strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 3" />
            ))}
          </svg>
          {BRAND_HOOD_NODES.map(n => (
            <div key={n.handle} style={{ position: 'absolute', left: n.x, top: n.y, transform: 'translate(-50%,-50%)' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: `${n.color}20`, border: `1.5px solid ${n.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '8px', color: n.color }}>{n.letter}</div>
            </div>
          ))}
          <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: `${S.accent}18`, border: `2px solid ${S.accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', color: S.accent, boxShadow: `0 0 12px ${S.accent}30` }}>FS</div>
          </div>
        </div>
        <button onClick={() => onOpenHoodModal('map')} style={{ width: '100%', padding: '10px', background: 'transparent', border: `1px solid ${S.accent}40`, borderRadius: '8px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: 'pointer' }}>OPEN FULL HOOD MAP →</button>
      </div>

      {/* Scan preview */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', color: S.white }}>Latest Hood Scan</div>
            <span style={{ padding: '2px 8px', borderRadius: '999px', background: `${S.green}15`, border: `1px solid ${S.green}40`, color: S.green, fontSize: '9px', fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>● LIVE</span>
          </div>
          {BRAND_SCAN_EVENTS.slice(0, 3).map((ev, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', borderBottom: i < 2 ? '1px solid #111' : 'none' }}>
              <span style={{ flexShrink: 0, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '8px', color: ev.color, background: `${ev.color}15`, padding: '2px 6px', borderRadius: '4px' }}>{ev.badge}</span>
              <span style={{ fontSize: '11px', color: S.muted, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.3 }}>{ev.text}</span>
            </div>
          ))}
          <button onClick={() => onOpenHoodModal('scan')} style={{ background: 'none', border: 'none', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: 'pointer', padding: '8px 0 0' }}>SEE FULL SCAN →</button>
        </div>
        <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '20px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', color: S.white, marginBottom: '12px' }}>Top Content Gaps</div>
          {['+312% · Educational ingredient content', '+220% · Founder-led routine', '+175% · Skin prep tutorial'].map((g, i) => (
            <div key={i} style={{ fontSize: '12px', color: S.muted, fontFamily: "'DM Sans', sans-serif", padding: '7px 0', borderBottom: i < 2 ? '1px solid #111' : 'none' }}>
              <span style={{ color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>{g.split('·')[0]}</span>
              <span>·{g.split('·')[1]}</span>
            </div>
          ))}
          <button onClick={() => onOpenHoodModal('brief')} style={{ background: 'none', border: 'none', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: 'pointer', padding: '8px 0 0' }}>SEE STRATEGY BRIEF →</button>
        </div>
      </div>

      <DropTestEmbed />
    </div>
  )
}

function CreatorRosterTab({ onDropTest }: { onDropTest: () => void }) {
  return (
    <div style={{ padding: '32px 32px 80px', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: S.white, marginBottom: '6px' }}>Creator Partnerships</h1>
          <p style={{ color: S.muted, fontSize: '14px' }}>8 active creators · 3 campaigns</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button onClick={onDropTest} style={{ padding: '7px 16px', background: S.accent, border: 'none', borderRadius: '999px', color: '#080808', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', cursor: 'pointer' }}>↓ Drop Test</button>
          <button style={{ padding: '8px 16px', background: 'transparent', border: `1px solid ${S.accent}50`, borderRadius: '8px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', cursor: 'pointer' }}>+ Add Creator</button>
        </div>
      </div>
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', marginBottom: '24px', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px 0', marginBottom: '16px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white, marginBottom: '4px' }}>Creator Performance</div>
          <div style={{ fontSize: '12px', color: '#555' }}>Ranked by DEO score and campaign performance</div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid #1a1a1a` }}>
                {['#', 'Creator', 'Niche', 'DEO', 'Posts/mo', 'Avg Eng', 'Status'].map(h => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em', color: '#444', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BRAND_CREATORS.map((c, i) => (
                <tr key={c.handle} style={{ borderBottom: '1px solid #0f0f0f' }}>
                  <td style={{ padding: '14px 16px', fontSize: '12px', color: '#444', fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{i + 1}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: `${c.color}20`, border: `1px solid ${c.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '10px', color: c.color, flexShrink: 0 }}>{c.letter}</div>
                      <span style={{ fontSize: '13px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{c.handle}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '12px', color: '#666' }}>{c.niche}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '60px', height: '4px', background: '#1a1a1a', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${c.deo}%`, background: c.status === 'NEEDS ATTENTION' ? S.amber : S.accent, borderRadius: '2px' }} />
                      </div>
                      <span style={{ fontSize: '11px', fontFamily: "'Syne', sans-serif", fontWeight: 800, color: c.status === 'NEEDS ATTENTION' ? S.amber : S.accent }}>{c.deo}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '12px', color: '#666' }}>{c.posts}</td>
                  <td style={{ padding: '14px 16px', fontSize: '12px', color: '#666' }}>{c.eng}%</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ padding: '3px 8px', borderRadius: '999px', fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, background: c.status === 'ACTIVE' ? `${S.green}15` : `${S.amber}15`, color: c.status === 'ACTIVE' ? S.green : S.amber, border: `1px solid ${c.status === 'ACTIVE' ? S.green : S.amber}30` }}>{c.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: S.white }}>Active Campaigns</div>
          <button style={{ padding: '6px 14px', background: 'transparent', border: `1px solid ${S.accent}40`, borderRadius: '8px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', cursor: 'pointer' }}>+ New Campaign</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {BRAND_CAMPAIGNS.map((c, i) => (
            <div key={i} style={{ background: S.card2, border: `1px solid #222`, borderRadius: '12px', padding: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{c.name}</div>
                <span style={{ flexShrink: 0, marginLeft: '8px', padding: '2px 8px', borderRadius: '999px', background: `${c.statusColor}15`, color: c.statusColor, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, border: `1px solid ${c.statusColor}30` }}>{c.status}</span>
              </div>
              <div style={{ fontSize: '11px', color: '#555', marginBottom: '8px' }}>{c.creators} creator{c.creators > 1 ? 's' : ''} assigned</div>
              {c.progress != null && (
                <>
                  <div style={{ background: '#1a1a1a', borderRadius: '4px', height: '3px', marginBottom: '6px' }}>
                    <div style={{ height: '100%', width: `${c.progress}%`, background: S.accent, borderRadius: '4px' }} />
                  </div>
                  <div style={{ fontSize: '11px', color: '#555' }}>Avg DEO: <span style={{ color: S.accent }}>{c.avgDeo}</span></div>
                </>
              )}
              {(c as any).starts && <div style={{ fontSize: '11px', color: '#555' }}>Starts: {(c as any).starts}</div>}
              <button style={{ marginTop: '12px', background: 'none', border: 'none', color: S.accent, fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer', padding: 0 }}>VIEW →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main Dashboard ────────────────────────────────────────────────────────────
export default function BrandDashboard({ session, onLogout, onDropTest }: Props) {
  const [tab, setTab] = useState<Tab>('first')
  const [brandView, setBrandView] = useState<'first' | 'analyzing' | 'results'>('first')
  const [hoodModalOpen, setHoodModalOpen] = useState(false)
  const [hoodModalInitialTab, setHoodModalInitialTab] = useState<'map' | 'scan' | 'brief'>('map')

  const openHoodModal = (t: 'map' | 'scan' | 'brief') => {
    setHoodModalInitialTab(t)
    setHoodModalOpen(true)
  }

  const handleTabChange = (t: Tab) => {
    setTab(t)
    if (t === 'first') setBrandView('first')
  }

  return (
    <div style={{ background: S.bg, minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <HoodModal
        open={hoodModalOpen}
        onClose={() => setHoodModalOpen(false)}
        initialTab={hoodModalInitialTab}
        title="FENTYSKIN · BRAND HOOD"
        centerNode={{ letter: 'FS', label: '@fentyskin', color: S.accent }}
        nodes={BRAND_HOOD_NODES}
        clusterZones={BRAND_CLUSTER_ZONES}
        unclaimedZone={{ text: '+312% · Educational Content · unclaimed', x: '80%', y: '42%' }}
        scanEvents={BRAND_SCAN_EVENTS}
        briefData={BRAND_BRIEF_DATA}
      />

      <BrandNav tab={tab} setTab={handleTabChange} onLogout={onLogout} onDropTest={onDropTest} session={session} />

      {tab === 'first' && brandView === 'first' && (
        <BrandFirstScreen onAnalyse={() => setBrandView('analyzing')} onRoster={() => setTab('creators')} />
      )}

      {tab === 'first' && brandView === 'analyzing' && (
        <AnalyzingScreen onComplete={() => setBrandView('results')} />
      )}

      {tab === 'first' && brandView === 'results' && (
        <BrandResultsView onOpenHoodModal={openHoodModal} />
      )}

      {tab === 'hood' && (
        <BrandHoodContent onOpenHoodModal={openHoodModal} />
      )}

      {tab === 'creators' && (
        <CreatorRosterTab onDropTest={onDropTest} />
      )}

      {tab === 'campaigns' && (
        <div style={{ padding: '32px', maxWidth: '1100px', margin: '0 auto' }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: S.white, marginBottom: '32px' }}>Campaigns</h1>
          <CreatorRosterTab onDropTest={onDropTest} />
        </div>
      )}

      {brandView !== 'first' && tab === 'first' && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 200 }}>
          <button onClick={() => { setBrandView('first'); setTab('first') }} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '999px', padding: '10px 18px', color: S.muted, fontSize: '12px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>← Dashboard</button>
        </div>
      )}
    </div>
  )
}
