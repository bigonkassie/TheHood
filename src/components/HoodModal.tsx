'use client'

import { useState, useEffect, useRef } from 'react'

const S = {
  bg: '#0A0A0A', card: '#141414', card2: '#1C1C1C',
  accent: '#AAFF45', amber: '#FFB830', blue: '#4A9EFF',
  green: '#44CC77', white: '#F5F5F5', muted: '#AAAAAA', border: '#2A2A2A',
}

export interface HoodNode {
  handle: string
  letter: string
  color: string
  x: string
  y: string
  deo?: number
  cluster?: string
  followers?: string
  engagement?: string
}

export interface ClusterZone {
  label: string
  color: string
  cx: string
  cy: string
  rx: string
  ry: string
}

export interface ScanEvent {
  badge: string
  color: string
  text: string
  time: string
}

export interface BriefData {
  deo: number
  cluster: string
  trend: string
  contentGaps: Array<{ pct: string; label: string }>
  recommendedFormats: Array<{ format: string; badge: string; badgeColor: string }>
}

export interface HoodModalProps {
  open: boolean
  onClose: () => void
  initialTab?: 'map' | 'scan' | 'brief'
  title: string
  centerNode: { letter: string; label: string; color: string }
  nodes: HoodNode[]
  clusterZones?: ClusterZone[]
  unclaimedZone?: { text: string; x: string; y: string }
  scanEvents?: ScanEvent[]
  briefData?: BriefData
}

const SCAN_STATUSES = [
  '● LIVE SCAN · Neighborhood active',
  '● DETECTING NEW ENTRIES...',
  '● MONITORING CLUSTER ACTIVITY...',
  '● ANALYZING FORMAT VELOCITY...',
]

const FILTER_PILLS = ['ALL', 'SAME CLUSTER', 'ADJACENT', 'WHITE SPACE', 'OPPORTUNITIES'] as const

export default function HoodModal({
  open,
  onClose,
  initialTab = 'map',
  title,
  centerNode,
  nodes,
  clusterZones = [],
  unclaimedZone,
  scanEvents = [],
  briefData,
}: HoodModalProps) {
  const [modalTab, setModalTab] = useState<'map' | 'scan' | 'brief'>(initialTab)
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [scanTick, setScanTick] = useState(0)
  const [scanStatus, setScanStatus] = useState(0)
  const [filterPill, setFilterPill] = useState<string>('ALL')
  const [zoomScale, setZoomScale] = useState(1)
  // Alerts panel state
  const [alertToggles, setAlertToggles] = useState({ a: true, b: true, c: false })
  const [alertFreqs, setAlertFreqs] = useState<{ a: string; b: string; c: string }>({ a: 'DAILY', b: 'INSTANT', c: 'WEEKLY' })
  const [showNewAlertForm, setShowNewAlertForm] = useState(false)
  const [newAlertPills, setNewAlertPills] = useState<string[]>([])
  const [scanSchedule, setScanSchedule] = useState<'DAILY' | 'WEEKLY' | 'REAL-TIME'>('REAL-TIME')
  // Stats that increment
  const [stats, setStats] = useState({ detected: 0, rising: 0, signals: 0, gaps: 0 })
  const alertsPanelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setModalTab(initialTab)
      setSelectedNode(null)
      setZoomScale(1)
      setFilterPill('ALL')
      setStats({ detected: 0, rising: 0, signals: 0, gaps: 0 })
    }
  }, [open, initialTab])

  // Scan tick
  useEffect(() => {
    if (!open) return
    const id = setInterval(() => setScanTick(t => t + 1), 2800)
    return () => clearInterval(id)
  }, [open])

  // Cycling status label
  useEffect(() => {
    if (!open) return
    const id = setInterval(() => setScanStatus(s => (s + 1) % SCAN_STATUSES.length), 3000)
    return () => clearInterval(id)
  }, [open])

  // Stats increment
  useEffect(() => {
    if (!open) return
    const id = setInterval(() => {
      setStats(prev => ({
        detected: prev.detected < (nodes.length + 3) ? prev.detected + 1 : prev.detected,
        rising: prev.rising < 4 ? prev.rising + 1 : prev.rising,
        signals: prev.signals < 7 ? prev.signals + 1 : prev.signals,
        gaps: prev.gaps < 3 ? prev.gaps + 1 : prev.gaps,
      }))
    }, 400)
    return () => clearInterval(id)
  }, [open, nodes.length])

  // Scroll isolation for alerts panel
  useEffect(() => {
    const el = alertsPanelRef.current
    if (!el) return
    const handler = (e: WheelEvent) => e.stopPropagation()
    el.addEventListener('wheel', handler, { passive: false })
    return () => el.removeEventListener('wheel', handler)
  }, [])

  if (!open) return null

  const visibleEvents = scanEvents.length > 0
    ? scanEvents.slice(0, Math.min(3 + (scanTick % 3), scanEvents.length))
    : []

  const selectedNodeData = nodes.find(n => n.handle === selectedNode)

  const ALERT_CARDS = [
    { key: 'a' as const, label: 'New entrants in your cluster', desc: 'Alert when new creators enter your content neighborhood' },
    { key: 'b' as const, label: 'DEO changes in neighborhood', desc: 'Notify when nearby creators DEO shifts significantly' },
    { key: 'c' as const, label: 'Content gap opportunities', desc: 'Alert when unclaimed formats appear in your cluster' },
  ]

  const ATTR_PILLS = ['DEO', 'Format', 'Cluster', 'Competitors']

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(4,4,4,0.97)', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        @keyframes hmSweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes hmFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hmPulse {
          0%, 100% { opacity: 1; transform: translate(-50%,-50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%,-50%) scale(1.5); }
        }
        @keyframes hmSlideIn {
          from { opacity: 0; transform: translateX(12px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 28px', borderBottom: `1px solid ${S.border}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px', color: S.accent, letterSpacing: '0.1em' }}>{title}</div>
          <div style={{ display: 'flex', gap: '4px', background: '#0D0D0D', border: `1px solid #222`, borderRadius: '16px', padding: '3px' }}>
            {([['map', 'HOOD MAP'], ['scan', 'HOOD SCAN'], ['brief', 'STRATEGY BRIEF']] as const).map(([id, label]) => (
              <button key={id} onClick={() => setModalTab(id)} style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.08em',
                padding: '5px 14px', borderRadius: '12px', border: 'none',
                background: modalTab === id ? 'rgba(170,255,69,0.12)' : 'transparent',
                color: modalTab === id ? S.accent : '#555', cursor: 'pointer',
              }}>{label}</button>
            ))}
          </div>
        </div>
        <button onClick={onClose} style={{ background: '#1A1A1A', border: `1px solid #333`, borderRadius: '8px', color: S.muted, fontSize: '13px', padding: '6px 14px', cursor: 'pointer', fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>✕ CLOSE</button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>

        {/* ═══ HOOD MAP TAB ═══ */}
        {modalTab === 'map' && (
          <div style={{ height: '100%', display: 'flex', position: 'relative', flexDirection: 'column' }}>
            {/* Top bar: filter pills + compare */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: `1px solid #1a1a1a`, flexShrink: 0, background: '#0a0a0a' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {FILTER_PILLS.map(pill => (
                  <button key={pill} onClick={() => setFilterPill(pill)} style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '9px', letterSpacing: '0.1em',
                    padding: '4px 12px', borderRadius: '999px',
                    border: `1px solid ${filterPill === pill ? S.accent : '#333'}`,
                    background: filterPill === pill ? `${S.accent}15` : 'transparent',
                    color: filterPill === pill ? S.accent : '#555', cursor: 'pointer',
                  }}>{pill}</button>
                ))}
              </div>
              <button style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.08em', padding: '5px 14px', borderRadius: '8px', border: `1px solid ${S.accent}50`, background: 'transparent', color: S.accent, cursor: 'pointer' }}>COMPARE</button>
            </div>

            {/* Map + side panel */}
            <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
              {/* Map area */}
              <div style={{ flex: 1, position: 'relative', background: '#070707', overflow: 'hidden' }}>
                {/* Dot grid SVG */}
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.12, pointerEvents: 'none' }}>
                  <defs>
                    <pattern id="hmDotGrid" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                      <circle cx="14" cy="14" r="1" fill="#AAAAAA" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#hmDotGrid)" />
                </svg>

                {/* Cluster zone bubbles */}
                {clusterZones.length > 0 && (
                  <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                    {clusterZones.map((zone, i) => (
                      <ellipse
                        key={i}
                        cx={zone.cx}
                        cy={zone.cy}
                        rx={zone.rx}
                        ry={zone.ry}
                        fill={`${zone.color}08`}
                        stroke={`${zone.color}25`}
                        strokeWidth="1"
                        strokeDasharray="6 4"
                      />
                    ))}
                    {clusterZones.map((zone, i) => (
                      <text
                        key={`lbl-${i}`}
                        x={zone.cx}
                        y={String(Number(zone.cy.replace('%', '')) - Number(zone.ry.replace('%', '')) - 1) + '%'}
                        textAnchor="middle"
                        fill={zone.color}
                        fontSize="9"
                        fontFamily="'Syne', sans-serif"
                        fontWeight="700"
                        opacity="0.6"
                      >{zone.label}</text>
                    ))}
                  </svg>
                )}

                {/* Dashed connection lines from center to nodes */}
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                  {nodes.map(n => (
                    <line
                      key={n.handle}
                      x1="50%" y1="50%"
                      x2={n.x} y2={n.y}
                      stroke={n.color}
                      strokeWidth="1"
                      strokeOpacity="0.25"
                      strokeDasharray="4 4"
                    />
                  ))}
                </svg>

                {/* Zoom scale wrapper */}
                <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoomScale})`, transformOrigin: '50% 50%', transition: 'transform 0.2s ease' }}>
                  {/* Neighbor nodes */}
                  {nodes.map(n => (
                    <div
                      key={n.handle}
                      onClick={() => setSelectedNode(selectedNode === n.handle ? null : n.handle)}
                      style={{ position: 'absolute', left: n.x, top: n.y, transform: 'translate(-50%,-50%)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}
                    >
                      <div style={{
                        width: '44px', height: '44px', borderRadius: '50%',
                        background: `${n.color}20`,
                        border: `2px solid ${selectedNode === n.handle ? n.color : n.color + '80'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px', color: n.color,
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        transform: selectedNode === n.handle ? 'scale(1.15)' : 'scale(1)',
                        boxShadow: selectedNode === n.handle ? `0 0 16px ${n.color}50` : 'none',
                      }}>{n.letter}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '9px', color: '#888', whiteSpace: 'nowrap', background: 'rgba(7,7,7,0.9)', padding: '2px 6px', borderRadius: '4px' }}>{n.handle}</div>
                    </div>
                  ))}

                  {/* Center node */}
                  <div
                    onClick={() => setSelectedNode(selectedNode === centerNode.label ? null : centerNode.label)}
                    style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
                  >
                    <div style={{
                      width: '64px', height: '64px', borderRadius: '50%',
                      background: `${S.accent}18`,
                      border: `2px solid ${S.accent}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '20px', color: S.accent,
                      boxShadow: `0 0 24px ${S.accent}30`,
                    }}>{centerNode.letter}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: S.accent, background: 'rgba(7,7,7,0.9)', padding: '2px 8px', borderRadius: '4px', whiteSpace: 'nowrap' }}>{centerNode.label}</div>
                  </div>
                </div>

                {/* Unclaimed zone floating label */}
                {unclaimedZone && (
                  <div style={{ position: 'absolute', left: unclaimedZone.x, top: unclaimedZone.y, transform: 'translate(-50%,-50%)', zIndex: 10, padding: '6px 12px', border: '1px dashed rgba(255,184,48,0.5)', borderRadius: '8px', background: 'rgba(255,184,48,0.06)', pointerEvents: 'none' }}>
                    <div style={{ fontSize: '9px', color: S.amber, fontFamily: "'Syne', sans-serif", fontWeight: 700, lineHeight: 1.4, whiteSpace: 'nowrap' }}>{unclaimedZone.text}</div>
                  </div>
                )}

                {/* Legend bottom-right */}
                <div style={{ position: 'absolute', bottom: '56px', right: '16px', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {[
                    { dot: S.accent, label: 'Your position' },
                    { dot: S.blue, label: 'Same cluster' },
                    { dot: '#AB47BC', label: 'Adjacent' },
                    { dot: '#555', label: 'White space' },
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: item.dot, flexShrink: 0 }} />
                      <span style={{ fontSize: '9px', color: '#555', fontFamily: "'Syne', sans-serif" }}>{item.label}</span>
                    </div>
                  ))}
                </div>

                {/* Zoom controls bottom-right */}
                <div style={{ position: 'absolute', bottom: '16px', right: '16px', zIndex: 10, display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <button onClick={() => setZoomScale(s => Math.max(0.5, s - 0.15))} style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#1a1a1a', border: `1px solid #333`, color: '#aaa', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', lineHeight: 1 }}>−</button>
                  <button onClick={() => setZoomScale(s => Math.min(2, s + 0.15))} style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#1a1a1a', border: `1px solid #333`, color: '#aaa', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', lineHeight: 1 }}>+</button>
                  <button onClick={() => setZoomScale(1)} style={{ height: '28px', padding: '0 10px', borderRadius: '6px', background: '#1a1a1a', border: `1px solid #333`, color: '#666', fontSize: '9px', cursor: 'pointer', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '0.08em' }}>RESET</button>
                </div>
              </div>

              {/* Side panel */}
              {selectedNode && (
                <div style={{ width: '280px', flexShrink: 0, background: '#0F0F0F', borderLeft: `1px solid ${S.border}`, padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '14px', overflowY: 'auto', animation: 'hmSlideIn 0.25s ease' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: selectedNode === centerNode.label ? S.accent : (selectedNodeData?.color ?? S.white) }}>{selectedNode}</div>
                    <button onClick={() => setSelectedNode(null)} style={{ background: 'none', border: 'none', color: S.muted, cursor: 'pointer', fontSize: '14px', fontFamily: "'Syne', sans-serif" }}>✕</button>
                  </div>
                  {selectedNode === centerNode.label ? (
                    <>
                      <InfoRow label="STATUS" value="YOU · Center Node" color={S.accent} />
                      {briefData && <InfoRow label="DEO SCORE" value={String(briefData.deo)} color={S.accent} large />}
                      {briefData && <InfoRow label="CLUSTER" value={briefData.cluster} color={S.blue} />}
                      {briefData && <InfoRow label="TREND" value={briefData.trend} color={S.green} />}
                    </>
                  ) : selectedNodeData ? (
                    <>
                      {selectedNodeData.cluster && <InfoRow label="CLUSTER" value={selectedNodeData.cluster} color={S.white} />}
                      {selectedNodeData.deo != null && <InfoRow label="DEO SCORE" value={String(selectedNodeData.deo)} color={S.accent} large />}
                      {selectedNodeData.followers && <InfoRow label="FOLLOWERS" value={selectedNodeData.followers} color={S.white} />}
                      {selectedNodeData.engagement && <InfoRow label="ENGAGEMENT" value={selectedNodeData.engagement} color={S.green} />}
                    </>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ═══ HOOD SCAN TAB ═══ */}
        {modalTab === 'scan' && (
          <div style={{ height: '100%', display: 'flex', overflow: 'hidden' }}>
            {/* Left: Radar */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#070707', position: 'relative', padding: '24px', gap: '20px' }}>
              {/* Status label top-left */}
              <div style={{ position: 'absolute', top: '16px', left: '20px', zIndex: 10 }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.1em', color: S.accent, animation: 'hmFadeIn 0.5s ease' }} key={scanStatus}>
                  {SCAN_STATUSES[scanStatus]}
                </div>
              </div>
              {/* LIVE badge top-right */}
              <div style={{ position: 'absolute', top: '16px', right: '20px', zIndex: 10, display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,40,40,0.12)', border: '1px solid rgba(255,40,40,0.4)', borderRadius: '6px', padding: '4px 10px' }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#FF4040', boxShadow: '0 0 6px #FF404090' }} />
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '10px', letterSpacing: '0.1em', color: '#FF4040' }}>LIVE</span>
              </div>

              {/* Radar circle */}
              <div style={{ position: 'relative', width: '320px', height: '320px', flexShrink: 0 }}>
                {/* Concentric rings */}
                {[320, 235, 150, 65].map((size, i) => (
                  <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: size, height: size, borderRadius: '50%', border: `1px solid rgba(170,255,69,${0.05 + i * 0.04})` }} />
                ))}
                {/* Cross hairs */}
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'rgba(170,255,69,0.06)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'rgba(170,255,69,0.06)', pointerEvents: 'none' }} />
                {/* Sweep — conic gradient via rotating line */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '50%', background: 'conic-gradient(from 0deg, transparent 0deg, rgba(170,255,69,0.12) 40deg, transparent 40deg)', animation: 'hmSweep 8s linear infinite', transformOrigin: '50% 50%' }} />
                {/* Sweep line */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', width: '50%', height: '2px', transformOrigin: '0 50%', background: 'linear-gradient(to right, rgba(170,255,69,0.8), transparent)', animation: 'hmSweep 8s linear infinite', borderRadius: '999px' }} />
                {/* Creator blips */}
                {nodes.map((n, i) => {
                  const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
                  const r = 60 + (i * 15) % 80
                  const cx = 160 + Math.cos(angle) * r
                  const cy = 160 + Math.sin(angle) * r
                  const isPulsing = (scanTick % nodes.length) === i
                  return (
                    <div
                      key={n.handle}
                      style={{ position: 'absolute', left: cx, top: cy, transform: 'translate(-50%,-50%)', width: isPulsing ? '12px' : '8px', height: isPulsing ? '12px' : '8px', borderRadius: '50%', background: n.color, boxShadow: `0 0 ${isPulsing ? '14px' : '6px'} ${n.color}`, zIndex: 2, transition: 'all 0.3s ease', animation: isPulsing ? 'hmPulse 0.4s ease' : 'none' }}
                      title={n.handle}
                    />
                  )
                })}
                {/* Center dot */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '12px', height: '12px', borderRadius: '50%', background: S.accent, boxShadow: `0 0 16px ${S.accent}` }} />
              </div>

              {/* Stats bar below radar */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', width: '100%', maxWidth: '400px' }}>
                {[
                  { label: 'NODES DETECTED', value: stats.detected },
                  { label: 'RISING', value: stats.rising },
                  { label: 'CLUSTER SIGNALS', value: stats.signals },
                  { label: 'GAPS FOUND', value: stats.gaps },
                ].map(st => (
                  <div key={st.label} style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '20px', color: S.accent, lineHeight: 1 }}>{st.value}</div>
                    <div style={{ fontSize: '8px', color: '#555', fontFamily: "'Syne', sans-serif", letterSpacing: '0.08em', marginTop: '4px' }}>{st.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Feed + Alerts + Schedule */}
            <div style={{ width: '400px', flexShrink: 0, background: '#0D0D0D', borderLeft: `1px solid ${S.border}`, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              {/* Detection feed */}
              <div style={{ padding: '16px 18px', borderBottom: `1px solid ${S.border}`, flexShrink: 0 }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', color: S.muted, marginBottom: '10px' }}>LIVE DETECTION FEED</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {visibleEvents.map((ev, i) => (
                    <div key={i} style={{ background: S.card, border: `1px solid #222`, borderRadius: '9px', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '5px', animation: `hmSlideIn ${0.1 * i + 0.1}s ease` }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '9px', letterSpacing: '0.1em', color: ev.color, background: `${ev.color}15`, padding: '2px 8px', borderRadius: '999px', border: `1px solid ${ev.color}30` }}>{ev.badge}</span>
                        <span style={{ fontSize: '9px', color: '#444', fontFamily: "'DM Sans', sans-serif" }}>{ev.time}</span>
                      </div>
                      <div style={{ fontSize: '11px', color: S.muted, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.4 }}>{ev.text}</div>
                    </div>
                  ))}
                  {visibleEvents.length === 0 && (
                    <div style={{ fontSize: '11px', color: '#444', fontFamily: "'DM Sans', sans-serif" }}>Scanning neighborhood...</div>
                  )}
                </div>
              </div>

              {/* Alerts panel — scrollable, isolated */}
              <div
                ref={alertsPanelRef}
                style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '0', overscrollBehavior: 'contain' } as React.CSSProperties}
              >
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', color: S.muted, marginBottom: '10px' }}>ALERTS</div>

                {ALERT_CARDS.map(alert => (
                  <div key={alert.key} style={{ marginBottom: '10px', background: S.card, border: `1px solid #222`, borderRadius: '10px', padding: '12px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                      <div>
                        <div style={{ fontSize: '12px', color: S.white, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: '2px' }}>{alert.label}</div>
                        <div style={{ fontSize: '10px', color: '#555', fontFamily: "'DM Sans', sans-serif" }}>{alert.desc}</div>
                      </div>
                      <div onClick={() => setAlertToggles(prev => ({ ...prev, [alert.key]: !prev[alert.key] }))} style={{ width: '38px', height: '22px', borderRadius: '999px', background: alertToggles[alert.key] ? `${S.accent}40` : '#222', border: `1px solid ${alertToggles[alert.key] ? S.accent : '#333'}`, cursor: 'pointer', position: 'relative', flexShrink: 0, transition: 'background 0.2s' }}>
                        <div style={{ position: 'absolute', top: '3px', left: alertToggles[alert.key] ? '19px' : '3px', width: '14px', height: '14px', borderRadius: '50%', background: alertToggles[alert.key] ? S.accent : '#555', transition: 'left 0.2s' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {(['DAILY', 'WEEKLY', 'INSTANT'] as const).map(freq => (
                        <button key={freq} onClick={() => setAlertFreqs(prev => ({ ...prev, [alert.key]: freq }))} style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '8px', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: '4px', border: `1px solid ${alertFreqs[alert.key] === freq ? S.accent : '#333'}`, background: alertFreqs[alert.key] === freq ? `${S.accent}15` : 'transparent', color: alertFreqs[alert.key] === freq ? S.accent : '#444', cursor: 'pointer' }}>{freq}</button>
                      ))}
                    </div>
                  </div>
                ))}

                {/* New Alert form */}
                {showNewAlertForm ? (
                  <div style={{ background: '#111', border: `1px solid ${S.accent}30`, borderRadius: '10px', padding: '14px', marginBottom: '10px' }}>
                    <div style={{ fontSize: '11px', color: S.white, fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '10px' }}>NEW ALERT</div>
                    <div style={{ fontSize: '10px', color: '#555', fontFamily: "'Syne', sans-serif", marginBottom: '6px', letterSpacing: '0.08em' }}>SELECT ATTRIBUTES</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {ATTR_PILLS.map(pill => (
                        <button key={pill} onClick={() => setNewAlertPills(prev => prev.includes(pill) ? prev.filter(p => p !== pill) : [...prev, pill])} style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '9px', padding: '4px 10px', borderRadius: '999px', border: `1px solid ${newAlertPills.includes(pill) ? S.accent : '#333'}`, background: newAlertPills.includes(pill) ? `${S.accent}15` : 'transparent', color: newAlertPills.includes(pill) ? S.accent : '#555', cursor: 'pointer' }}>{pill}</button>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => { setShowNewAlertForm(false); setNewAlertPills([]) }} style={{ flex: 1, padding: '7px', background: 'transparent', border: `1px solid #333`, borderRadius: '6px', color: '#555', fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer' }}>CANCEL</button>
                      <button onClick={() => { setShowNewAlertForm(false); setNewAlertPills([]) }} style={{ flex: 2, padding: '7px', background: S.accent, border: 'none', borderRadius: '6px', color: '#080808', fontSize: '10px', fontFamily: "'Syne', sans-serif", fontWeight: 800, cursor: 'pointer', letterSpacing: '0.06em' }}>CREATE ALERT</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setShowNewAlertForm(true)} style={{ width: '100%', padding: '9px', background: 'transparent', border: `1px dashed #333`, borderRadius: '8px', color: '#555', fontSize: '11px', fontFamily: "'Syne', sans-serif", fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em', marginBottom: '10px' }}>+ New Alert</button>
                )}

                {/* Scan Schedule */}
                <div style={{ borderTop: `1px solid #1a1a1a`, paddingTop: '12px', marginTop: '4px' }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', color: S.muted, marginBottom: '8px' }}>SCAN SCHEDULE</div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {(['DAILY', 'WEEKLY', 'REAL-TIME'] as const).map(s => (
                      <button key={s} onClick={() => setScanSchedule(s)} style={{ flex: 1, padding: '8px 4px', borderRadius: '7px', border: `1px solid ${scanSchedule === s ? S.accent : '#333'}`, background: scanSchedule === s ? `${S.accent}15` : 'transparent', color: scanSchedule === s ? S.accent : '#555', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '9px', letterSpacing: '0.06em', cursor: 'pointer' }}>{s}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══ STRATEGY BRIEF TAB ═══ */}
        {modalTab === 'brief' && briefData && (
          <div style={{ height: '100%', overflowY: 'auto', padding: '32px 40px' }}>
            {/* Metric cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '28px' }}>
              <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '20px' }}>
                <div style={{ fontSize: '10px', color: S.muted, fontFamily: "'Syne', sans-serif", letterSpacing: '0.12em', marginBottom: '8px' }}>DEO SCORE</div>
                <div style={{ fontSize: '42px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, lineHeight: 1 }}>{briefData.deo}</div>
              </div>
              <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '20px' }}>
                <div style={{ fontSize: '10px', color: S.muted, fontFamily: "'Syne', sans-serif", letterSpacing: '0.12em', marginBottom: '8px' }}>CLUSTER</div>
                <div style={{ fontSize: '18px', color: S.blue, fontFamily: "'Syne', sans-serif", fontWeight: 800, lineHeight: 1.2 }}>{briefData.cluster}</div>
              </div>
              <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '20px' }}>
                <div style={{ fontSize: '10px', color: S.muted, fontFamily: "'Syne', sans-serif", letterSpacing: '0.12em', marginBottom: '8px' }}>TREND</div>
                <div style={{ fontSize: '22px', color: S.green, fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>{briefData.trend}</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* Content Gaps */}
              <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '24px' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: S.white, marginBottom: '16px', letterSpacing: '0.05em' }}>Content Gaps</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {briefData.contentGaps.map((g, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                      <div>
                        <span style={{ color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '12px' }}>{g.pct} · </span>
                        <span style={{ color: S.muted, fontFamily: "'DM Sans', sans-serif", fontSize: '12px' }}>{g.label}</span>
                      </div>
                      <button style={{ flexShrink: 0, background: 'none', border: `1px solid ${S.accent}40`, borderRadius: '6px', color: S.accent, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '9px', letterSpacing: '0.1em', padding: '4px 10px', cursor: 'pointer', whiteSpace: 'nowrap' }}>TEST NOW →</button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Formats */}
              <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '14px', padding: '24px' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: S.white, marginBottom: '16px', letterSpacing: '0.05em' }}>Recommended Formats</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {briefData.recommendedFormats.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: S.card2, borderRadius: '10px' }}>
                      <span style={{ fontSize: '13px', color: S.white, fontFamily: "'DM Sans', sans-serif" }}>{f.format}</span>
                      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '10px', color: f.badgeColor }}>{f.badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Brief with no data */}
        {modalTab === 'brief' && !briefData && (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: '13px', color: '#444', fontFamily: "'DM Sans', sans-serif" }}>No brief data available.</div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Helper component ──────────────────────────────────────────────────────────
function InfoRow({ label, value, color, large }: { label: string; value: string; color: string; large?: boolean }) {
  return (
    <div style={{ background: '#1a1a1a', borderRadius: '10px', padding: '12px 14px' }}>
      <div style={{ fontSize: '10px', color: S.muted, fontFamily: "'Syne', sans-serif", letterSpacing: '0.1em', marginBottom: '4px' }}>{label}</div>
      <div style={{ fontSize: large ? '28px' : '13px', color, fontFamily: large ? "'Syne', sans-serif" : "'DM Sans', sans-serif", fontWeight: large ? 800 : 500 }}>{value}</div>
    </div>
  )
}
