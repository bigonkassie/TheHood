'use client'

import { useState } from 'react'
import { Session } from './AppWrapper'

const S = {
  bg: '#0A0A0A', card: '#141414', card2: '#1C1C1C',
  accent: '#AAFF45', amber: '#FFB830', blue: '#4A9EFF',
  green: '#44CC77', white: '#F5F5F5', muted: '#AAAAAA', border: '#2A2A2A',
}

const DEMO_ACCOUNTS = [
  { email: 'creator@demo.com', password: 'demo1234', accountType: 'creator' as const, name: 'Wavy Chronicles', label: 'Artist Demo' },
  { email: 'label@demo.com', password: 'demo1234', accountType: 'label' as const, name: 'Mavin Records', label: 'Label Demo' },
  { email: 'brand@demo.com', password: 'demo1234', accountType: 'brand' as const, name: 'Fentyskin', label: 'Brand Demo' },
  { email: 'agency@demo.com', password: 'demo1234', accountType: 'agency' as const, name: 'Spaceship Agency', label: 'Agency Demo' },
]

interface Props {
  onLogin: (session: Session) => void
  onSignUp: () => void
  onBack: () => void
}

export default function SignInPage({ onLogin, onSignUp, onBack }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [emailFocused, setEmailFocused] = useState(false)
  const [passwordFocused, setPasswordFocused] = useState(false)
  const [hoveredPill, setHoveredPill] = useState<string | null>(null)

  const handleSignIn = () => {
    setError('')
    const demo = DEMO_ACCOUNTS.find(
      (d) => d.email === email.toLowerCase().trim() && d.password === password
    )
    if (demo) {
      const session: Session = {
        email: demo.email,
        accountType: demo.accountType,
        name: demo.name,
        loggedInAt: Date.now(),
      }
      localStorage.setItem('naborhood_session', JSON.stringify(session))
      onLogin(session)
      return
    }
    setError('Invalid email or password')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSignIn()
    }
  }

  const handleDemoPill = (account: typeof DEMO_ACCOUNTS[number]) => {
    setEmail(account.email)
    setPassword(account.password)
    setError('')
    // Auto-submit immediately
    const session: Session = {
      email: account.email,
      accountType: account.accountType,
      name: account.name,
      loggedInAt: Date.now(),
    }
    localStorage.setItem('naborhood_session', JSON.stringify(session))
    onLogin(session)
  }

  const inputStyle = (focused: boolean): React.CSSProperties => ({
    width: '100%',
    boxSizing: 'border-box',
    background: S.card2,
    border: `1px solid ${focused ? S.accent : S.border}`,
    borderRadius: '10px',
    padding: '12px 14px',
    color: S.white,
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.15s',
  })

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: "'Syne', system-ui, sans-serif",
    fontWeight: 700,
    fontSize: '10px',
    color: '#555555',
    letterSpacing: '0.1em',
    marginBottom: '6px',
  }

  return (
    <div
      style={{
        background: S.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: '440px', width: '100%', padding: '0 24px' }}>

        {/* Wordmark */}
        <div
          onClick={onBack}
          style={{
            fontFamily: "'Syne', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: '13px',
            letterSpacing: '0.15em',
            color: S.white,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '40px',
            cursor: 'pointer',
          }}
        >
          NABORH
          <span style={{ position: 'relative', display: 'inline-block' }}>
            O
            <span
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '3px',
                height: '3px',
                borderRadius: '50%',
                background: S.accent,
                pointerEvents: 'none',
              }}
            />
          </span>
          OD
        </div>

        {/* Heading */}
        <h1
          style={{
            fontFamily: "'Syne', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: '28px',
            color: S.white,
            textAlign: 'center',
            margin: '0 0 8px 0',
          }}
        >
          Welcome back.
        </h1>

        {/* Subheading */}
        <p
          style={{
            fontFamily: "'DM Sans', system-ui, sans-serif",
            fontSize: '15px',
            color: S.muted,
            textAlign: 'center',
            margin: '0 0 36px 0',
          }}
        >
          Sign in to your neighborhood.
        </p>

        {/* Email field */}
        <div style={{ marginBottom: '16px' }}>
          <label style={labelStyle}>EMAIL</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            onKeyDown={handleKeyDown}
            style={inputStyle(emailFocused)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>

        {/* Password field */}
        <div style={{ marginBottom: '8px' }}>
          <label style={labelStyle}>PASSWORD</label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              onKeyDown={handleKeyDown}
              style={{ ...inputStyle(passwordFocused), paddingRight: '60px' }}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Syne', system-ui, sans-serif",
                fontWeight: 700,
                fontSize: '9px',
                color: '#555555',
                letterSpacing: '0.05em',
                padding: 0,
              }}
            >
              {showPassword ? 'HIDE' : 'SHOW'}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '13px',
              color: '#ff6060',
              margin: '0 0 8px 0',
            }}
          >
            {error}
          </p>
        )}

        {/* Sign in button */}
        <button
          onClick={handleSignIn}
          style={{
            width: '100%',
            padding: '13px',
            background: S.accent,
            border: 'none',
            borderRadius: '10px',
            color: '#080808',
            fontFamily: "'Syne', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: '13px',
            letterSpacing: '0.06em',
            cursor: 'pointer',
            marginTop: '8px',
          }}
        >
          Sign in &rarr;
        </button>

        {/* Sign up link */}
        <p
          style={{
            fontFamily: "'DM Sans', system-ui, sans-serif",
            fontSize: '13px',
            color: '#555555',
            textAlign: 'center',
            marginTop: '16px',
          }}
        >
          Don&rsquo;t have an account?{' '}
          <span
            onClick={onSignUp}
            style={{ cursor: 'pointer', color: S.accent }}
          >
            Sign up &rarr;
          </span>
        </p>

        {/* Divider */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginTop: '32px',
            marginBottom: '20px',
          }}
        >
          <div style={{ flex: 1, borderTop: '1px solid #1a1a1a' }} />
          <span
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '12px',
              color: '#333333',
              whiteSpace: 'nowrap',
            }}
          >
            Or try a demo account
          </span>
          <div style={{ flex: 1, borderTop: '1px solid #1a1a1a' }} />
        </div>

        {/* Demo pills */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '8px',
          }}
        >
          {DEMO_ACCOUNTS.map((account) => (
            <button
              key={account.email}
              onClick={() => handleDemoPill(account)}
              onMouseEnter={() => setHoveredPill(account.email)}
              onMouseLeave={() => setHoveredPill(null)}
              style={{
                padding: '10px 14px',
                background: hoveredPill === account.email ? '#1a1a1a' : S.card,
                border: `1px solid ${hoveredPill === account.email ? 'rgba(170,255,69,0.25)' : S.border}`,
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '2px',
                transition: 'border-color 0.15s, background 0.15s',
              }}
            >
              <span
                style={{
                  fontFamily: "'Syne', system-ui, sans-serif",
                  fontWeight: 700,
                  fontSize: '11px',
                  color: S.white,
                }}
              >
                {account.label}
              </span>
              <span
                style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: '11px',
                  color: '#444444',
                }}
              >
                {account.email}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
