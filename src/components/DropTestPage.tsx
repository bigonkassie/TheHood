'use client'
import { useState, useRef, useEffect } from 'react'
import { Session } from './AppWrapper'

const S = {
  bg: '#0A0A0A', card: '#141414', card2: '#1C1C1C',
  accent: '#AAFF45', amber: '#FFB830', blue: '#4A9EFF',
  green: '#44CC77', white: '#F5F5F5', muted: '#AAAAAA', border: '#2A2A2A',
}

interface Props { onBack: () => void; session: Session | null }

type DTState = 'upload' | 'fileSelected' | 'analyzing' | 'results'

const STEPS = [
  'Reading your visual style...',
  'Identifying format and pacing...',
  'Matching to neighborhood clusters...',
  'Finding your closest reference...',
  'Building your pre-post brief...',
]

const GREEN_CHECKS = [
  { name: 'Warm visual tone', desc: 'Color temperature matches top performers in your cluster' },
  { name: 'Intimate framing', desc: 'Close-up face framing detected — high save rate correlation in your cluster' },
  { name: 'Strong hook timing', desc: 'Hook lands within first 3 seconds — matches cluster benchmark' },
  { name: 'Format match', desc: 'Bedroom Acoustic format confirmed — currently +312% in your cluster' },
]

const AMBER_CHECKS = [
  { name: 'Audio layer', desc: 'Ambient audio layer missing', expand: 'Creators in your cluster are seeing higher retention with subtle room tone or soft instrumental underneath voiceover. Even at 10% volume this increases average watch time by approximately 8 seconds in your cluster.' },
  { name: 'Caption structure', desc: 'Caption opens with statement', expand: "Your cluster's highest performing captions open with an incomplete thought or question that drives comments. Consider rewriting your first line as a question or leaving it deliberately unfinished." },
  { name: 'Posting window', desc: 'Upload timing not optimized', expand: "Your cluster's peak engagement window is 7–9pm. Scheduling your post for this window could increase initial velocity significantly." },
]

const PERF_POINTS = [
  { label: '4 Hrs', range: '8K — 15K views', desc: 'Initial velocity window. Hook strength drives this.' },
  { label: '24 Hrs', range: '25K — 45K views', desc: 'Algorithm decision point. Save rate determines push.' },
  { label: '72 Hrs', range: '40K — 70K views', desc: 'Share cycle peaks here. Format resonance shows.' },
  { label: 'Peak', range: '45K — 80K views', desc: 'Cluster average peak for this format and score.' },
]

const FORMAT_SIGNALS = [
  { icon: '🎵', stat: '+312%', label: 'Raw single-instrument takes', desc: 'Unpolished one-shot recordings are outperforming produced versions 3:1 in your cluster this week. No overdubs, no click track.' },
  { icon: '🕯', stat: '2.8× saves', label: 'Single-source warm lighting', desc: 'Candlelit or single-lamp setups are generating 2.8× more saves than bright studio lighting in this neighborhood right now.' },
  { icon: '💬', stat: '+58% comments', label: 'Open-ended caption openers', desc: "Captions starting with an incomplete thought or question are driving 58% more comment velocity vs. statement openings in your cluster." },
]

const PULSE_ITEMS = [
  { dot: S.accent, dotGlow: 'rgba(170,255,0,0.5)', event: 'Loop station content is spiking', detail: '3 creators in your cluster posted loop station sessions this week. Average 1.2M views each. Format is crossing from niche into mainstream — early-mover window is now.', time: '2 days ago · 3 posts', badge: '↑ Rising', badgeBg: 'rgba(170,255,0,0.1)', badgeColor: '#AAFF45' },
  { dot: '#ff9900', dotGlow: 'none', event: 'Voice memo reveal format at peak', detail: 'This format has been in your cluster for 6 weeks and is showing peak metrics. High performer now — watch for saturation in the next 2–3 weeks.', time: 'Peaking now', badge: '⬤ Peak', badgeBg: 'rgba(255,153,0,0.1)', badgeColor: '#ff9900' },
  { dot: '#444', dotGlow: 'none', event: 'Heavy filter / preset aesthetic cooling', detail: 'The high-contrast VSCO aesthetic dominant 4 weeks ago is declining sharply. Raw and unfiltered is winning handily over presets in this neighborhood.', time: '3 weeks trending down', badge: '↓ Cooling', badgeBg: 'rgba(80,80,80,0.12)', badgeColor: '#666' },
  { dot: '#7a44ff', dotGlow: 'rgba(122,68,255,0.4)', event: 'New creator entered your cluster', detail: '@midnightstrings_ posted their first bedroom acoustic video — 890K views in 48 hours. Their framing and audio setup closely mirror your style. Worth watching.', time: 'Yesterday', badge: 'New', badgeBg: 'rgba(122,68,255,0.12)', badgeColor: '#9a74ff' },
]

const REF_CARDS = [
  { gradient: 'linear-gradient(160deg,#1a0a00,#2e1400,#1a0800)', handle: '@soulfulbeats_', format: 'Late-night voice memo reveal', eng: '91%', views: '2.8M', note: '"Ambient audio underneath raw vocal — exactly what your post is missing"', badge: '🔥 Rising', badgeBg: 'rgba(170,255,0,0.12)', badgeColor: '#AAFF45', badgeBorder: 'rgba(170,255,0,0.25)' },
  { gradient: 'linear-gradient(160deg,#0f1a00,#1a2e00,#0a1000)', handle: '@wavychronicles', format: 'Bedroom acoustic take', eng: '98%', views: '4.2M', note: '"Warm candlelit framing, no filter, single lamp"', badge: '● Your Cluster', badgeBg: 'rgba(68,204,119,0.1)', badgeColor: '#44CC77', badgeBorder: 'rgba(68,204,119,0.2)' },
  { gradient: 'linear-gradient(160deg,#0a0020,#150040,#080018)', handle: '@nairobi.wav', format: 'Loop station bedroom session', eng: '87%', views: '3.6M', note: '"Question caption drives comment velocity — study the structure"', badge: 'Loop Session', badgeBg: 'rgba(122,68,255,0.12)', badgeColor: '#9b5fff', badgeBorder: 'rgba(122,68,255,0.25)' },
]

export default function DropTestPage({ onBack, session: _session }: Props) {
  const [dtState, setDtState] = useState<DTState>('upload')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [analysisStep, setAnalysisStep] = useState(0)
  const [openAmber, setOpenAmber] = useState<Set<number>>(new Set())
  const [fitBarWidth, setFitBarWidth] = useState('0%')
  const [ppLineAnim, setPpLineAnim] = useState(false)
  const [ppMarkersAnim, setPpMarkersAnim] = useState(false)
  const [ppCardsAnim, setPpCardsAnim] = useState(false)
  const [ppBarsAnim, setPpBarsAnim] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadFile = (file: File) => {
    const url = URL.createObjectURL(file)
    setVideoUrl(url)
    setSelectedFile(file)
    setDtState('fileSelected')
  }

  const startAnalysis = () => {
    setDtState('analyzing')
    setAnalysisStep(1)
    let step = 1
    const run = () => {
      step++
      if (step <= 5) {
        setAnalysisStep(step)
        setTimeout(run, 1200)
      } else {
        setTimeout(() => setDtState('results'), 600)
      }
    }
    setTimeout(run, 1200)
  }

  useEffect(() => {
    if (dtState !== 'results') return
    const t1 = setTimeout(() => setFitBarWidth('78%'), 300)
    const t2 = setTimeout(() => setPpLineAnim(true), 300)
    const t3 = setTimeout(() => setPpMarkersAnim(true), 900)
    const t4 = setTimeout(() => setPpCardsAnim(true), 1050)
    const t5 = setTimeout(() => setPpBarsAnim(true), 1850)
    return () => { [t1, t2, t3, t4, t5].forEach(clearTimeout) }
  }, [dtState])

  const resetToUpload = () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl)
    setDtState('upload')
    setSelectedFile(null)
    setVideoUrl(null)
    setAnalysisStep(0)
    setOpenAmber(new Set())
    setFitBarWidth('0%')
    setPpLineAnim(false)
    setPpMarkersAnim(false)
    setPpCardsAnim(false)
    setPpBarsAnim(false)
  }

  const toggleAmber = (i: number) => {
    setOpenAmber(prev => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  const fmtSize = (b: number) => b < 1048576 ? `${(b / 1024).toFixed(0)} KB` : `${(b / 1048576).toFixed(1)} MB`

  return (
    <>
      <style>{`
        @keyframes ppcScan { 0% { top: 8%; } 50% { top: 88%; } 100% { top: 8%; } }
        @keyframes ppFade { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes ppDotPulse { 0%, 100% { box-shadow: 0 0 6px rgba(170,255,0,0.5); } 50% { box-shadow: 0 0 14px rgba(170,255,0,0.9); } }
        @keyframes dtGlow { 0%, 100% { box-shadow: 0 0 12px rgba(170,255,69,0.4); } 50% { box-shadow: 0 0 28px rgba(170,255,69,0.7); } }
        @keyframes deoGaugeFill { from { stroke-dashoffset: 289; } to { stroke-dashoffset: 52; } }
        @keyframes ppLineGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      `}</style>

      <div style={{ position: 'fixed', inset: 0, zIndex: 500, background: S.bg, overflowY: 'auto', fontFamily: "'DM Sans', system-ui, sans-serif" }}>

        {/* Top bar */}
        <div style={{ position: 'sticky', top: 0, height: '60px', borderBottom: '1px solid #1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', background: S.bg, zIndex: 10 }}>
          <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.15em', color: S.white, display: 'flex', alignItems: 'center' }}>
            NABORH
            <span style={{ position: 'relative', display: 'inline-block' }}>O<span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '3px', height: '3px', borderRadius: '50%', background: S.accent, pointerEvents: 'none' }} /></span>
            OD
          </div>
          <button onClick={onBack} style={{ background: 'transparent', border: `1px solid ${S.border}`, borderRadius: '999px', padding: '6px 16px', color: S.muted, fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '11px', cursor: 'pointer' }}>← Back</button>
        </div>

        {/* ── UPLOAD STATE ── */}
        {dtState === 'upload' && (
          <div style={{ maxWidth: '600px', margin: '0 auto', padding: '48px 24px' }}>
            <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.2em', color: S.accent, textAlign: 'center', marginBottom: '20px' }}>DROP TEST</div>
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files?.[0]; if (f) loadFile(f) }}
              onClick={() => fileInputRef.current?.click()}
              style={{ border: `1.5px dashed rgba(170,255,0,${dragOver ? 0.8 : 0.35})`, background: dragOver ? 'rgba(170,255,0,0.06)' : 'rgba(170,255,0,0.02)', borderRadius: '20px', padding: '56px 32px', textAlign: 'center', cursor: 'pointer', transition: 'border-color 0.2s, background 0.2s' }}
            >
              <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(170,255,0,0.08)', border: '1px solid rgba(170,255,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '22px', color: S.accent }}>↑</div>
              <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '16px', color: S.white, lineHeight: 1.4, marginBottom: '8px' }}>
                Drop your video here before you post it.<br />NABORHOOD will tell you where it lands.
              </div>
              <div style={{ fontSize: '12px', color: '#444', marginTop: '12px' }}>Supports MP4, MOV &nbsp;·&nbsp; Max 2 minutes &nbsp;·&nbsp; Analysis takes about 15 seconds</div>
              <div onClick={e => { e.stopPropagation(); fileInputRef.current?.click() }} style={{ display: 'inline-block', marginTop: '24px', padding: '10px 24px', background: 'transparent', border: '1px solid rgba(170,255,0,0.3)', borderRadius: '999px', color: S.accent, fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', cursor: 'pointer' }}>Browse files</div>
            </div>
            <input ref={fileInputRef} type="file" accept="video/mp4,video/quicktime,.mp4,.mov" style={{ display: 'none' }} onChange={e => { const f = e.target.files?.[0]; if (f) loadFile(f) }} />
          </div>
        )}

        {/* ── FILE SELECTED STATE ── */}
        {dtState === 'fileSelected' && selectedFile && (
          <div style={{ maxWidth: '600px', margin: '0 auto', padding: '48px 24px' }}>
            <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.2em', color: S.accent, textAlign: 'center', marginBottom: '20px' }}>DROP TEST</div>
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ width: '96px', height: '72px', borderRadius: '10px', flexShrink: 0, overflow: 'hidden', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '24px', color: '#333' }}>▶</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '13px', color: S.white, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{selectedFile.name}</div>
                <div style={{ fontSize: '11px', color: '#555', marginTop: '4px' }}>{fmtSize(selectedFile.size)}</div>
              </div>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(170,255,0,0.12)', border: '1px solid rgba(170,255,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: S.accent, fontSize: '14px', flexShrink: 0 }}>✓</div>
              <button onClick={startAnalysis} style={{ flexShrink: 0, padding: '10px 20px', background: S.accent, color: '#080808', border: 'none', borderRadius: '999px', fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', cursor: 'pointer', animation: 'dtGlow 2s ease-in-out infinite' }}>ANALYZE THIS →</button>
            </div>
          </div>
        )}

        {/* ── ANALYZING STATE ── */}
        {dtState === 'analyzing' && (
          <div style={{ maxWidth: '640px', margin: '0 auto', padding: '48px 24px' }}>
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '40px 32px' }}>
              <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase' as const, color: '#555', marginBottom: '28px' }}>Analyzing your video</div>
              <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '32px', alignItems: 'start' }}>
                {/* Scan wrap */}
                <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', aspectRatio: '9/16', background: '#0a0a0a', border: '1px solid #1a1a1a' }}>
                  {videoUrl && <video src={videoUrl} muted playsInline autoPlay loop style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#0f0f0f,#181818,#0a0a0a)', opacity: 0.4 }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 100%)' }} />
                  {/* Scan line */}
                  <div style={{ position: 'absolute', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent 0%, #AAFF45 30%, rgba(170,255,0,0.8) 50%, #AAFF45 70%, transparent 100%)', boxShadow: '0 0 12px rgba(170,255,0,0.7)', animation: 'ppcScan 2s ease-in-out infinite' }} />
                  {/* Corners */}
                  <div style={{ position: 'absolute', top: '12px', left: '12px', width: '14px', height: '14px', borderTop: '2px solid #AAFF45', borderLeft: '2px solid #AAFF45', opacity: 0.6 }} />
                  <div style={{ position: 'absolute', top: '12px', right: '12px', width: '14px', height: '14px', borderTop: '2px solid #AAFF45', borderRight: '2px solid #AAFF45', opacity: 0.6 }} />
                  <div style={{ position: 'absolute', bottom: '12px', left: '12px', width: '14px', height: '14px', borderBottom: '2px solid #AAFF45', borderLeft: '2px solid #AAFF45', opacity: 0.6 }} />
                  <div style={{ position: 'absolute', bottom: '12px', right: '12px', width: '14px', height: '14px', borderBottom: '2px solid #AAFF45', borderRight: '2px solid #AAFF45', opacity: 0.6 }} />
                  <div style={{ position: 'absolute', bottom: '10px', left: 0, right: 0, textAlign: 'center', fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '9px', letterSpacing: '0.15em', color: S.accent, textTransform: 'uppercase' as const, animation: 'ppFade 1.2s ease-in-out infinite' }}>Scanning</div>
                </div>
                {/* Steps */}
                <div>
                  {STEPS.map((text, i) => {
                    const num = i + 1
                    const revealed = num <= analysisStep
                    const active = num === analysisStep
                    const done = num < analysisStep
                    return (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '10px 0', opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(8px)', transition: 'opacity 0.4s, transform 0.4s' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0, background: (active || done) ? S.accent : '#222', border: `1px solid ${(active || done) ? S.accent : '#333'}`, boxShadow: active ? '0 0 8px rgba(170,255,0,0.5)' : 'none', animation: active ? 'ppDotPulse 0.8s ease-in-out infinite' : 'none', transition: 'background 0.3s, border-color 0.3s' }} />
                        <span style={{ fontSize: '13px', color: active ? S.white : done ? '#555' : '#555' }}>{text}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── RESULTS STATE ── */}
        {dtState === 'results' && (
          <div style={{ maxWidth: '780px', margin: '0 auto', padding: '48px 24px 80px' }}>

            {/* DEO SCORE HERO */}
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '40px 32px', marginBottom: '24px', textAlign: 'center' as const }}>
              <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.18em', color: S.accent, textTransform: 'uppercase' as const, marginBottom: '6px' }}>Drop Test Result</div>
              <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '16px', color: S.white, marginBottom: '24px', lineHeight: 1.3 }}>Discovery Engine<br />Optimization Score</div>
              <div style={{ position: 'relative', width: '140px', height: '140px', margin: '0 auto 20px' }}>
                <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="70" cy="70" r="46" fill="none" stroke="#1a1a1a" strokeWidth="8" />
                  <circle cx="70" cy="70" r="46" fill="none" stroke={S.accent} strokeWidth="8"
                    strokeDasharray="289" strokeDashoffset="52" strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(170,255,0,0.4))', animation: 'deoGaugeFill 1.2s cubic-bezier(0.22,1,0.36,1) 0.3s both' }}
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '42px', color: S.white, lineHeight: 1 }}>82</div>
                  <div style={{ fontSize: '12px', color: '#555' }}>/ 100</div>
                </div>
              </div>
              <div style={{ fontSize: '12px', color: '#555', marginBottom: '20px', maxWidth: '360px', margin: '0 auto 20px', lineHeight: 1.6 }}>Based on what&rsquo;s performing in your neighborhood right now. Not a viral guarantee.</div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' as const }}>
                {[
                  { label: 'Format Match: Strong', green: true },
                  { label: 'Hook Strength: Good', green: true },
                  { label: 'Visual Alignment: Review', green: false },
                ].map(p => (
                  <span key={p.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 12px', borderRadius: '999px', fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase' as const, background: p.green ? 'rgba(68,204,119,0.12)' : 'rgba(255,184,48,0.12)', color: p.green ? S.green : S.amber, border: `1px solid ${p.green ? 'rgba(68,204,119,0.25)' : 'rgba(255,184,48,0.25)'}` }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: p.green ? S.green : S.amber, flexShrink: 0 }} />
                    {p.label}
                  </span>
                ))}
              </div>
            </div>

            {/* PERFORMANCE PROJECTION */}
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '20px', padding: '28px 24px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px', gap: '16px', flexWrap: 'wrap' as const }}>
                <div>
                  <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '14px', color: S.white, marginBottom: '6px' }}>Performance Projection</div>
                  <div style={{ fontSize: '12px', color: '#666', lineHeight: 1.5, maxWidth: '480px' }}>Based on Bedroom Acoustic format performance in your cluster for accounts your size. This is a cluster projection — not a guarantee.</div>
                </div>
                <span style={{ background: '#111', border: '1px solid #2a2a2a', color: S.accent, fontSize: '11px', fontWeight: 700, padding: '5px 10px', borderRadius: '6px', whiteSpace: 'nowrap' as const, letterSpacing: '0.04em', flexShrink: 0, fontFamily: "'Syne', system-ui, sans-serif" }}>DEO 82 · Mid-high range</span>
              </div>

              {/* Timeline */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ height: '2px', background: '#2a2a2a', borderRadius: '1px', transformOrigin: 'left center', animation: ppLineAnim ? 'ppLineGrow 600ms cubic-bezier(0.22,1,0.36,1) forwards' : 'none', transform: ppLineAnim ? 'scaleX(1)' : 'scaleX(0)', marginBottom: '0' }} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                  {PERF_POINTS.map((pt, i) => (
                    <div key={i} style={{ display: 'flex', flexDirection: 'column' as const, alignItems: 'center', opacity: ppMarkersAnim ? 1 : 0, transform: ppMarkersAnim ? 'translateY(0)' : 'translateY(-8px)', transition: `opacity 0.3s ${i * 0.2}s, transform 0.3s ${i * 0.2}s` }}>
                      <div style={{ width: '2px', height: '20px', background: '#2a2a2a' }} />
                      <div style={{ width: '100%', background: S.card2, border: '1px solid #2a2a2a', borderTop: `3px solid ${S.accent}`, borderRadius: '8px', padding: '12px', opacity: ppCardsAnim ? 1 : 0, transform: ppCardsAnim ? 'translateY(0)' : 'translateY(6px)', transition: `opacity 0.3s ${0.15 + i * 0.15}s, transform 0.3s ${0.15 + i * 0.15}s` }}>
                        <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase' as const, color: S.accent, marginBottom: '6px' }}>{pt.label}</div>
                        <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '15px', color: S.white, marginBottom: '5px', lineHeight: 1.2 }}>{pt.range}</div>
                        <div style={{ fontSize: '11px', color: '#666', lineHeight: 1.4 }}>{pt.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current vs Optimized bars */}
              <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: '10px', padding: '16px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: S.amber, flexShrink: 0 }} />
                  <div style={{ fontSize: '11px', color: '#666', flexShrink: 0, width: '210px' }}>Current projection (DEO 82)</div>
                  <div style={{ flex: 1, height: '6px', background: '#222', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: S.amber, borderRadius: '3px', width: ppBarsAnim ? '55%' : '0', transition: 'width 800ms cubic-bezier(0.22,1,0.36,1)' }} />
                  </div>
                  <div style={{ fontSize: '11px', color: '#666', flexShrink: 0, marginLeft: '8px', whiteSpace: 'nowrap' as const }}>8K — 15K at 4hrs</div>
                </div>
                <div style={{ height: '1px', background: '#1e1e1e', margin: '10px 0' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: S.accent, flexShrink: 0 }} />
                  <div style={{ fontSize: '11px', color: '#666', flexShrink: 0, width: '210px' }}>After fixing 2 amber items (projected DEO 91)</div>
                  <div style={{ flex: 1, height: '6px', background: '#222', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: S.accent, borderRadius: '3px', width: ppBarsAnim ? '80%' : '0', transition: 'width 800ms cubic-bezier(0.22,1,0.36,1) 150ms' }} />
                  </div>
                  <div style={{ fontSize: '11px', color: '#666', flexShrink: 0, marginLeft: '8px', whiteSpace: 'nowrap' as const }}>12K — 15K at 4hrs</div>
                </div>
                <div style={{ textAlign: 'center' as const, fontSize: '11px', color: '#666', marginTop: '10px', lineHeight: 1.4 }}>Fixing your amber items could move you toward the upper end of your cluster range.</div>
              </div>
              <div style={{ textAlign: 'center' as const, fontSize: '12px', color: '#666', lineHeight: 1.5, paddingTop: '12px', borderTop: '1px solid #1a1a1a' }}>Projections are based on cluster performance data from similar content formats and account sizes. Individual results vary. This is strategic context — not a performance guarantee.</div>
            </div>

            {/* OPTIMIZATION CHECKLIST + REF CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
                <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginBottom: '16px' }}>Optimization Checklist</div>
                {GREEN_CHECKS.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '12px 0', borderBottom: '1px solid #141414' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#44CC77', boxShadow: '0 0 6px rgba(68,204,119,0.4)', flexShrink: 0, marginTop: '4px', display: 'inline-block' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: S.white, marginBottom: '2px' }}>{item.name}</div>
                      <div style={{ fontSize: '12px', color: '#888', lineHeight: 1.4 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
                {AMBER_CHECKS.map((item, i) => (
                  <div key={i} onClick={() => toggleAmber(i)} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '12px 0', borderBottom: i < AMBER_CHECKS.length - 1 ? '1px solid #141414' : 'none', cursor: 'pointer' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: S.amber, boxShadow: '0 0 6px rgba(255,184,48,0.4)', flexShrink: 0, marginTop: '4px', display: 'inline-block' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: S.white, marginBottom: '2px' }}>{item.name}</div>
                      <div style={{ fontSize: '12px', color: '#888', lineHeight: 1.4 }}>{item.desc}</div>
                      {openAmber.has(i) && (
                        <div style={{ marginTop: '10px', padding: '10px 12px', background: 'rgba(255,184,48,0.05)', border: '1px solid rgba(255,184,48,0.15)', borderRadius: '8px' }}>
                          <div style={{ fontSize: '12px', color: '#ccc', lineHeight: 1.6 }}>{item.expand}</div>
                        </div>
                      )}
                    </div>
                    <span style={{ color: '#333', fontSize: '10px', flexShrink: 0, marginTop: '4px', display: 'inline-block', transform: openAmber.has(i) ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
                  </div>
                ))}
              </div>

              <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '24px' }}>
                <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '10px', color: S.muted, letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginBottom: '16px' }}>Neighborhood Reference</div>
                <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '10px' }}>
                  {REF_CARDS.map((c, i) => (
                    <div key={i} style={{ background: S.card2, border: '1px solid #252525', borderRadius: '14px', overflow: 'hidden', display: 'flex' }}>
                      <div style={{ width: '64px', minHeight: '90px', flexShrink: 0, background: c.gradient }} />
                      <div style={{ padding: '12px 14px', flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: S.white, marginBottom: '2px' }}>{c.handle}</div>
                        <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase' as const, color: S.accent, marginBottom: '4px' }}>{c.format}</div>
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '4px' }}>
                          <span style={{ fontSize: '11px', color: '#aaa' }}><strong style={{ color: S.white }}>{c.eng}</strong> eng</span>
                          <span style={{ fontSize: '11px', color: '#aaa' }}><strong style={{ color: S.white }}>{c.views}</strong> views</span>
                        </div>
                        <div style={{ fontSize: '11px', color: '#666', lineHeight: 1.4, marginBottom: '6px' }}>{c.note}</div>
                        <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: '999px', fontSize: '9px', fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, background: c.badgeBg, color: c.badgeColor, border: `1px solid ${c.badgeBorder}` }}>{c.badge}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FORMAT SIGNALS */}
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '28px 24px', marginBottom: '24px' }}>
              <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '14px', color: S.white, marginBottom: '4px' }}>What&rsquo;s winning this format right now</div>
              <div style={{ fontSize: '12px', color: '#555', marginBottom: '20px' }}>Bedroom Acoustic &middot; Lo-fi Raw &nbsp;·&nbsp; updated 2h ago</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                {FORMAT_SIGNALS.map((fs, i) => (
                  <div key={i} style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: '12px', padding: '16px' }}>
                    <div style={{ fontSize: '18px', marginBottom: '8px' }}>{fs.icon}</div>
                    <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '18px', color: S.accent, marginBottom: '4px' }}>{fs.stat}</div>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: S.white, marginBottom: '6px' }}>{fs.label}</div>
                    <div style={{ fontSize: '11px', color: '#555', lineHeight: 1.6 }}>{fs.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CLUSTER PULSE */}
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: '16px', padding: '28px 24px', marginBottom: '24px' }}>
              <div style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 700, fontSize: '14px', color: S.white, marginBottom: '4px' }}>Cluster pulse</div>
              <div style={{ fontSize: '12px', color: '#555', marginBottom: '20px' }}>What&rsquo;s shifting in your neighborhood this week</div>
              {PULSE_ITEMS.map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '16px 0', borderBottom: i < PULSE_ITEMS.length - 1 ? '1px solid #0d0d0d' : 'none' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: p.dot, flexShrink: 0, marginTop: '5px', boxShadow: p.dotGlow !== 'none' ? `0 0 6px ${p.dotGlow}` : 'none' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: S.white, marginBottom: '4px' }}>{p.event}</div>
                    <div style={{ fontSize: '11px', color: '#555', lineHeight: 1.6, marginBottom: '5px' }}>{p.detail}</div>
                    <div style={{ fontSize: '10px', color: '#2e2e2e', letterSpacing: '0.05em' }}>{p.time}</div>
                  </div>
                  <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' as const, padding: '3px 8px', borderRadius: '4px', flexShrink: 0, marginTop: '2px', background: p.badgeBg, color: p.badgeColor, fontFamily: "'Syne', system-ui, sans-serif" }}>{p.badge}</span>
                </div>
              ))}
            </div>

            {/* ACTION BAR */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <button onClick={resetToUpload} style={{ flex: 1, padding: '13px', background: 'transparent', border: `1.5px solid ${S.accent}`, borderRadius: '12px', color: S.accent, fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: 'pointer', textTransform: 'uppercase' as const }}>Analyze another video ←</button>
              <button onClick={onBack} style={{ flex: 1, padding: '13px', background: S.accent, border: 'none', borderRadius: '12px', color: '#080808', fontFamily: "'Syne', system-ui, sans-serif", fontWeight: 800, fontSize: '11px', letterSpacing: '0.08em', cursor: 'pointer', textTransform: 'uppercase' as const }}>Back to home →</button>
            </div>
            <div style={{ textAlign: 'center' as const, fontSize: '12px', color: '#555', lineHeight: 1.5 }}>DEO score is based on cluster performance data updated continuously. Scores reflect optimization for discovery — not a guarantee of performance.</div>
          </div>
        )}
      </div>
    </>
  )
}
