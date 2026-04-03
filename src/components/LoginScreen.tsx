'use client'

import { useState, useRef } from 'react'
import { Session } from './AppWrapper'

const DEMO_ACCOUNTS = {
  'creator@demo.com': { accountType: 'creator' as const, name: 'Wavy Chronicles', password: 'demo1234' },
  'label@demo.com': { accountType: 'label' as const, name: 'Mavin Records', password: 'demo1234' },
  'agency@demo.com': { accountType: 'agency' as const, name: 'Spaceship Agency', password: 'demo1234' },
}

const S = {
  bg: '#0A0A0A',
  card: '#141414',
  card2: '#1C1C1C',
  accent: '#AAFF45',
  border: '#2A2A2A',
  white: '#F5F5F5',
  muted: '#AAAAAA',
  font: "'DM Sans', system-ui, sans-serif",
  display: "'Syne', system-ui, sans-serif",
}

interface Props {
  onLogin: (session: Session) => void
}

// ── Shared field style ──────────────────────────────────────────────────────
function Field({
  label, type = 'text', placeholder, value, onChange, children,
}: {
  label: string
  type?: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  children?: React.ReactNode
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ marginBottom: '14px' }}>
      <label style={{ display: 'block', fontSize: '10px', color: S.muted, marginBottom: '6px', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: S.display, fontWeight: 700 }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: '100%', background: S.card2,
            border: `1px solid ${focused ? S.accent : S.border}`,
            borderRadius: '10px', padding: '12px 16px',
            color: S.white, fontSize: '13px', outline: 'none',
            boxSizing: 'border-box', fontFamily: S.font,
            transition: 'border-color 0.15s',
          }}
        />
        {children}
      </div>
    </div>
  )
}

// ── Wordmark ─────────────────────────────────────────────────────────────────
function Wordmark({ size = 14 }: { size?: number }) {
  return (
    <span style={{ fontFamily: S.display, fontWeight: 800, fontSize: `${size}px`, letterSpacing: '0.15em', color: '#fff' }}>
      NAB
      <span style={{ position: 'relative', display: 'inline-block' }}>
        O
        <span style={{ position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', background: S.accent, left: '50%', top: '52%', transform: 'translate(-50%,-50%)' }} />
      </span>
      RHOOD
    </span>
  )
}

// ── Drop Test Signup Panel ────────────────────────────────────────────────────
function DropTestPanel({ onSignupSuccess }: { onSignupSuccess: (email: string) => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [handle, setHandle] = useState('')
  const [platform, setPlatform] = useState('TikTok')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    if (file && (file.type.startsWith('video/') || file.name.match(/\.(mp4|mov|avi|mkv)$/i))) {
      setUploadedFile(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitting(true)

    // Save to localStorage same as existing drop test flow
    const entry = {
      id: Date.now().toString(),
      name, email, handle,
      platform, filename: uploadedFile?.name || '',
      timestamp: new Date().toISOString(),
      source: 'login_page',
    }
    const existing = JSON.parse(localStorage.getItem('naborhood_submissions') || '[]')
    existing.push(entry)
    localStorage.setItem('naborhood_submissions', JSON.stringify(existing))

    // Track unique emails for counter
    const seen = JSON.parse(localStorage.getItem('naborhood_seen_emails') || '[]')
    if (!seen.includes(email)) {
      seen.push(email)
      localStorage.setItem('naborhood_seen_emails', JSON.stringify(seen))
    }

    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
      onSignupSuccess(email)
    }, 800)
  }

  if (submitted) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, padding: '40px 0', textAlign: 'center' }}>
        <div style={{ fontSize: '40px', marginBottom: '20px' }}>🔥</div>
        <div style={{ fontFamily: S.display, fontWeight: 800, fontSize: '22px', color: S.white, marginBottom: '10px' }}>
          You&apos;re in.
        </div>
        <div style={{ fontSize: '14px', color: S.muted, lineHeight: 1.6, marginBottom: '28px', maxWidth: '320px' }}>
          We&apos;ve received your drop. Your DEO score and neighborhood analysis will hit your inbox within 48 hours.
        </div>
        <div style={{
          background: `${S.accent}10`, border: `1px solid ${S.accent}30`,
          borderRadius: '12px', padding: '16px 20px', maxWidth: '320px',
        }}>
          <div style={{ fontSize: '11px', color: S.accent, fontFamily: S.display, fontWeight: 700, letterSpacing: '0.06em', marginBottom: '6px' }}>
            WANT TO SEE IT NOW?
          </div>
          <div style={{ fontSize: '12px', color: '#888', marginBottom: '10px' }}>
            Try a demo account to explore the full dashboard.
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Hero copy */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '5px 12px', borderRadius: '999px',
          background: `${S.accent}12`, border: `1px solid ${S.accent}30`,
          marginBottom: '14px',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: S.accent, display: 'inline-block', boxShadow: `0 0 8px ${S.accent}` }} />
          <span style={{ fontSize: '10px', color: S.accent, fontFamily: S.display, fontWeight: 700, letterSpacing: '0.1em' }}>
            FREE DROP TEST
          </span>
        </div>
        <h1 style={{ fontFamily: S.display, fontWeight: 800, fontSize: '28px', color: S.white, lineHeight: 1.2, marginBottom: '10px' }}>
          Test your next drop<br />before you post.
        </h1>
        <p style={{ fontSize: '14px', color: S.muted, lineHeight: 1.6 }}>
          Upload your video. Get your DEO score, neighborhood cluster, and format opportunities — based on what&apos;s winning right now.
        </p>
      </div>

      {/* Upload zone */}
      <div
        onClick={() => fileRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
        onDragLeave={() => setIsDragOver(false)}
        style={{
          border: `2px dashed ${isDragOver ? S.accent : uploadedFile ? S.accent : '#2A2A2A'}`,
          borderRadius: '12px',
          background: isDragOver ? `${S.accent}08` : uploadedFile ? `${S.accent}06` : '#0D0D0D',
          padding: '20px',
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s',
          marginBottom: '18px',
        }}
      >
        <input ref={fileRef} type="file" accept="video/*,.mp4,.mov" style={{ display: 'none' }} onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
        {uploadedFile ? (
          <div>
            <div style={{ fontSize: '24px', marginBottom: '6px' }}>🎬</div>
            <div style={{ fontSize: '13px', color: S.accent, fontFamily: S.display, fontWeight: 700 }}>{uploadedFile.name}</div>
            <div style={{ fontSize: '11px', color: '#555', marginTop: '4px' }}>Click to replace</div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '28px', marginBottom: '8px', opacity: 0.4 }}>📹</div>
            <div style={{ fontSize: '13px', color: S.white, marginBottom: '4px', fontFamily: S.display, fontWeight: 700 }}>
              Drop your video here
            </div>
            <div style={{ fontSize: '11px', color: '#555' }}>MP4 or MOV · Max 2 minutes</div>
          </div>
        )}
      </div>

      {/* Fields */}
      <Field label="Your name" placeholder="Your name" value={name} onChange={setName} />

      <Field label="Email address" type="email" placeholder="you@email.com" value={email} onChange={setEmail} />

      <div style={{ display: 'flex', gap: '10px' }}>
        <div style={{ flex: 1 }}>
          <Field label="Social handle" placeholder="@yourhandle" value={handle} onChange={setHandle} />
        </div>
        <div style={{ width: '120px', marginBottom: '14px' }}>
          <label style={{ display: 'block', fontSize: '10px', color: S.muted, marginBottom: '6px', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: S.display, fontWeight: 700 }}>
            Platform
          </label>
          <select
            value={platform}
            onChange={e => setPlatform(e.target.value)}
            style={{
              width: '100%', background: S.card2, border: `1px solid ${S.border}`,
              borderRadius: '10px', padding: '12px 10px', color: S.white,
              fontSize: '12px', outline: 'none', fontFamily: S.font,
              cursor: 'pointer',
            }}
          >
            {['TikTok', 'Instagram', 'YouTube', 'All'].map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={!email || submitting}
        style={{
          width: '100%', background: email ? S.accent : '#1C1C1C',
          border: 'none', borderRadius: '10px', padding: '14px',
          color: email ? '#080808' : '#444',
          fontFamily: S.display, fontWeight: 800, fontSize: '13px',
          letterSpacing: '0.08em', cursor: email ? 'pointer' : 'not-allowed',
          transition: 'all 0.2s', marginTop: '4px',
        }}
        onMouseEnter={e => { if (email) (e.currentTarget as HTMLButtonElement).style.filter = 'brightness(1.1)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.filter = '' }}
      >
        {submitting ? 'Submitting...' : 'Get my DEO score →'}
      </button>
    </form>
  )
}

// ── Login Panel ───────────────────────────────────────────────────────────────
function LoginPanel({ onLogin }: { onLogin: (session: Session) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      const account = DEMO_ACCOUNTS[email.toLowerCase() as keyof typeof DEMO_ACCOUNTS]
      if (account && password === account.password) {
        onLogin({ email: email.toLowerCase(), accountType: account.accountType, name: account.name, loggedInAt: Date.now() })
      } else {
        setError('Invalid credentials. Try a demo account below.')
        setLoading(false)
      }
    }, 600)
  }

  const fillDemo = (demoEmail: string) => {
    setEmail(demoEmail)
    setPassword('demo1234')
    setError('')
  }

  return (
    <div style={{
      background: S.card, border: `1px solid ${S.border}`,
      borderRadius: '20px', padding: '32px',
    }}>
      <div style={{ fontFamily: S.display, fontWeight: 800, fontSize: '18px', color: S.white, marginBottom: '4px' }}>
        Welcome back
      </div>
      <div style={{ fontSize: '13px', color: '#666', marginBottom: '24px' }}>
        Sign in to your neighborhood
      </div>

      <form onSubmit={handleSubmit}>
        <Field label="Email" type="email" placeholder="you@email.com" value={email} onChange={setEmail} />
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '10px', color: S.muted, marginBottom: '6px', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: S.display, fontWeight: 700 }}>Password</label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPw ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={{
                width: '100%', background: S.card2, border: `1px solid ${S.border}`,
                borderRadius: '10px', padding: '12px 40px 12px 16px',
                color: S.white, fontSize: '13px', outline: 'none',
                boxSizing: 'border-box', fontFamily: S.font, transition: 'border-color 0.15s',
              }}
              onFocus={e => (e.target.style.borderColor = S.accent)}
              onBlur={e => (e.target.style.borderColor = S.border)}
            />
            <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#555', fontSize: '14px', padding: 0 }}>
              {showPw ? '🙈' : '👁'}
            </button>
          </div>
        </div>

        {error && (
          <div style={{ background: 'rgba(255,80,80,0.08)', border: '1px solid rgba(255,80,80,0.2)', borderRadius: '8px', padding: '9px 12px', fontSize: '12px', color: '#ff6060', marginBottom: '14px' }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%', background: loading ? '#7acc30' : S.accent,
            border: 'none', borderRadius: '10px', padding: '13px',
            color: '#080808', fontFamily: S.display, fontWeight: 800,
            fontSize: '12px', letterSpacing: '0.08em',
            cursor: loading ? 'not-allowed' : 'pointer', transition: 'filter 0.15s',
          }}
          onMouseEnter={e => { if (!loading) (e.currentTarget.style.filter = 'brightness(1.1)') }}
          onMouseLeave={e => { (e.currentTarget.style.filter = '') }}
        >
          {loading ? 'Signing in...' : 'Sign in →'}
        </button>
      </form>

      {/* Waitlist link */}
      <p style={{ textAlign: 'center', marginTop: '14px', fontSize: '11px', color: '#444' }}>
        No account?{' '}
        <a href="https://thenaborhood.app" target="_blank" rel="noopener noreferrer" style={{ color: S.muted, textDecoration: 'none', borderBottom: '1px solid #333' }}>
          Join the waitlist →
        </a>
      </p>

      {/* Demo divider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '20px 0 14px' }}>
        <div style={{ flex: 1, height: '1px', background: '#1E1E1E' }} />
        <span style={{ fontSize: '10px', color: '#2A2A2A', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>or try a demo</span>
        <div style={{ flex: 1, height: '1px', background: '#1E1E1E' }} />
      </div>

      {/* Demo pills */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {[
          { label: '🎵  Artist Demo', email: 'creator@demo.com' },
          { label: '🏷  Label Demo', email: 'label@demo.com' },
          { label: '🚀  Agency Demo', email: 'agency@demo.com' },
        ].map(demo => (
          <button
            key={demo.email}
            type="button"
            onClick={() => fillDemo(demo.email)}
            style={{
              width: '100%',
              background: email === demo.email ? 'rgba(170,255,69,0.08)' : 'transparent',
              border: `1px solid ${email === demo.email ? S.accent : '#2A2A2A'}`,
              borderRadius: '8px', padding: '9px 14px',
              color: email === demo.email ? S.accent : '#555',
              fontSize: '12px', fontFamily: S.display, fontWeight: 700,
              letterSpacing: '0.04em', cursor: 'pointer',
              transition: 'all 0.15s', textAlign: 'left',
            }}
            onMouseEnter={e => {
              if (email !== demo.email) {
                e.currentTarget.style.borderColor = '#444'
                e.currentTarget.style.color = '#888'
              }
            }}
            onMouseLeave={e => {
              if (email !== demo.email) {
                e.currentTarget.style.borderColor = '#2A2A2A'
                e.currentTarget.style.color = '#555'
              }
            }}
          >
            {demo.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Main LoginScreen ──────────────────────────────────────────────────────────
export default function LoginScreen({ onLogin }: Props) {
  const [signupEmail, setSignupEmail] = useState('')

  return (
    <div style={{
      minHeight: '100vh',
      background: S.bg,
      fontFamily: S.font,
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Header */}
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 40px',
        borderBottom: `1px solid #111`,
      }}>
        <Wordmark size={14} />
        <span style={{ fontSize: '12px', color: S.accent, fontStyle: 'italic' }}>
          Content that knows where it lives.
        </span>
      </header>

      {/* Body */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr 400px',
        gap: '0',
        maxWidth: '1100px',
        width: '100%',
        margin: '0 auto',
        padding: '48px 40px 80px',
        alignItems: 'start',
        boxSizing: 'border-box',
      }}>
        {/* Left: Drop Test signup */}
        <div style={{ paddingRight: '60px', borderRight: `1px solid #181818` }}>
          <DropTestPanel onSignupSuccess={setSignupEmail} />
        </div>

        {/* Right: Login */}
        <div style={{ paddingLeft: '48px' }}>
          {/* If they just submitted the drop test, nudge them to try a demo */}
          {signupEmail && (
            <div style={{
              background: `${S.accent}08`, border: `1px solid ${S.accent}25`,
              borderRadius: '12px', padding: '14px 16px', marginBottom: '20px',
              fontSize: '12px', color: S.accent, fontFamily: S.display, fontWeight: 700,
            }}>
              ✓ Drop submitted — try a demo account to explore your dashboard now
            </div>
          )}
          <LoginPanel onLogin={onLogin} />
        </div>
      </div>
    </div>
  )
}
