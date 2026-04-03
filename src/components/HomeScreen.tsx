'use client'

const S = {
  bg: '#0A0A0A', card: '#141414', card2: '#1C1C1C',
  accent: '#AAFF45', amber: '#FFB830', blue: '#4A9EFF',
  green: '#44CC77', white: '#F5F5F5', muted: '#AAAAAA', border: '#2A2A2A',
}

interface Props {
  onSignIn: () => void
  onSignUp: () => void
  onDropTest: () => void
}

export default function HomeScreen({ onSignIn, onSignUp, onDropTest }: Props) {
  return (
    <div
      style={{
        background: S.bg,
        minHeight: '100vh',
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes dropTestGlow {
          0%, 100% { box-shadow: 0 0 12px rgba(170,255,69,0.4); }
          50% { box-shadow: 0 0 24px rgba(170,255,69,0.7); }
        }
      `}</style>

      {/* TOP NAV */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          background: 'rgba(10,10,10,0.85)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${S.border}`,
        }}
      >
        {/* Wordmark */}
        <div
          style={{
            fontFamily: "'Syne', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: '13px',
            letterSpacing: '0.15em',
            color: S.white,
            display: 'inline-flex',
            alignItems: 'center',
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

        {/* Nav buttons */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            onClick={onSignIn}
            style={{
              background: 'transparent',
              border: `1px solid ${S.accent}`,
              color: S.accent,
              fontFamily: "'Syne', system-ui, sans-serif",
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '0.08em',
              padding: '8px 20px',
              borderRadius: '999px',
              cursor: 'pointer',
            }}
          >
            Sign In
          </button>
          <button
            onClick={onSignUp}
            style={{
              background: S.accent,
              border: 'none',
              color: '#080808',
              fontFamily: "'Syne', system-ui, sans-serif",
              fontWeight: 800,
              fontSize: '12px',
              letterSpacing: '0.08em',
              padding: '8px 20px',
              borderRadius: '999px',
              cursor: 'pointer',
            }}
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section style={{ width: '100%', paddingTop: '80px' }}>
        {/* Eyebrow pill - centered */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              background: 'rgba(170,255,69,0.08)',
              border: '1px solid rgba(170,255,69,0.25)',
              borderRadius: '999px',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: S.green,
                display: 'inline-block',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontFamily: "'Syne', system-ui, sans-serif",
                fontWeight: 700,
                fontSize: '10px',
                letterSpacing: '0.15em',
                color: S.accent,
              }}
            >
              NOW IN PRIVATE BETA
            </span>
          </div>
        </div>

        {/* Main heading - centered */}
        <h1
          style={{
            fontFamily: "'Syne', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(28px, 6vw, 82px)',
            letterSpacing: '-0.04em',
            lineHeight: 0.95,
            margin: '0 0 48px 0',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ color: S.white }}>hey, </span>
          <span style={{ color: S.accent }}>neighbor!</span>
        </h1>

        {/* Centered content */}
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          {/* Subheading */}
          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontWeight: 400,
              fontSize: '18px',
              color: '#CCCCCC',
              lineHeight: 1.6,
              maxWidth: '520px',
              margin: '0 auto 32px auto',
            }}
          >
            Naborhood&rsquo;s Drop Test feature analyzes your video against what&rsquo;s actually
            working, what&rsquo;s not and tells you how to optimize it for discovery.
          </p>

          {/* Stat pills */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              marginBottom: '40px',
            }}
          >
            {['Free first Drop Test', 'Results in 60 mins'].map((text) => (
              <div
                key={text}
                style={{
                  padding: '8px 18px',
                  background: S.card,
                  border: `1px solid ${S.border}`,
                  borderRadius: '999px',
                  fontSize: '13px',
                  color: S.muted,
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                }}
              >
                {text}
              </div>
            ))}
          </div>

          {/* Primary CTA */}
          <button
            onClick={onDropTest}
            style={{
              display: 'block',
              margin: '0 auto',
              padding: '16px 40px',
              background: S.accent,
              border: 'none',
              borderRadius: '999px',
              color: '#080808',
              fontFamily: "'Syne', system-ui, sans-serif",
              fontWeight: 800,
              fontSize: '15px',
              letterSpacing: '0.06em',
              cursor: 'pointer',
              animation: 'dropTestGlow 2s ease-in-out infinite',
              marginBottom: '16px',
            }}
          >
            Run your free Drop Test &rarr;
          </button>

          {/* Below CTA text */}
          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '13px',
              color: '#444444',
              textAlign: 'center',
              marginBottom: '80px',
            }}
          >
            Sign up takes 30 seconds. No card required.
          </p>
        </div>
      </section>
    </div>
  )
}
