'use client'
import { useState } from 'react'
import { Session } from './AppWrapper'

const S = {
  bg: '#0A0A0A', card: '#141414', card2: '#1C1C1C',
  accent: '#AAFF45', amber: '#FFB830', blue: '#4A9EFF',
  green: '#44CC77', white: '#F5F5F5', muted: '#AAAAAA', border: '#2A2A2A',
}

interface Props {
  onComplete: (session: Session) => void
  onSignIn: () => void
  onBack: () => void
  fromDropTest?: boolean
}

type FieldDef = {
  label: string
  placeholder?: string
  key: 'name' | 'email' | 'password' | 'field4' | 'field5'
  type: 'text' | 'email' | 'password' | 'select'
  options?: string[]
}

export default function SignUpFlow({ onComplete, onSignIn, onBack, fromDropTest }: Props) {
  const [step, setStep] = useState<1 | 2>(1)
  const [accountType, setAccountType] = useState<'creator' | 'enterprise' | null>(null)
  const [enterpriseType, setEnterpriseType] = useState<'brand' | 'label' | 'agency' | null>(null)
  const [formData, setFormData] = useState({ name: '', email: '', password: '', field4: '', field5: '' })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const finalAccountType: 'creator' | 'label' | 'brand' | 'agency' =
    accountType === 'creator' ? 'creator' : (enterpriseType ?? 'brand')

  const continueDisabled =
    accountType === null || (accountType === 'enterprise' && enterpriseType === null)

  const getFields = (): FieldDef[] => {
    if (finalAccountType === 'creator') return [
      { label: 'FULL NAME', placeholder: 'Your name', key: 'name', type: 'text' },
      { label: 'EMAIL ADDRESS', placeholder: 'you@example.com', key: 'email', type: 'email' },
      { label: 'PASSWORD', placeholder: 'Min 8 characters', key: 'password', type: 'password' },
      { label: 'YOUR PRIMARY PLATFORM', key: 'field4', type: 'select', options: ['TikTok', 'Instagram', 'YouTube', 'All of them'] },
      { label: 'YOUR MAIN HANDLE', placeholder: '@yourhandle', key: 'field5', type: 'text' },
    ]
    if (finalAccountType === 'brand') return [
      { label: 'BRAND NAME', placeholder: 'Your brand name', key: 'name', type: 'text' },
      { label: 'YOUR NAME', placeholder: 'Your full name', key: 'email', type: 'text' },
      { label: 'WORK EMAIL', placeholder: 'you@brand.com', key: 'password', type: 'email' },
      { label: 'PASSWORD', placeholder: 'Min 8 characters', key: 'field4', type: 'password' },
      { label: 'YOUR INDUSTRY', key: 'field5', type: 'select', options: ['Beauty', 'Fashion', 'Food & Drink', 'Tech', 'Entertainment', 'Other'] },
    ]
    if (finalAccountType === 'label') return [
      { label: 'LABEL NAME', placeholder: 'Your label name', key: 'name', type: 'text' },
      { label: 'YOUR NAME', placeholder: 'Your full name', key: 'email', type: 'text' },
      { label: 'WORK EMAIL', placeholder: 'you@label.com', key: 'password', type: 'email' },
      { label: 'PASSWORD', placeholder: 'Min 8 characters', key: 'field4', type: 'password' },
      { label: 'NUMBER OF ARTISTS ON YOUR ROSTER', key: 'field5', type: 'select', options: ['1–5', '6–15', '16–50', '50+'] },
    ]
    // agency
    return [
      { label: 'AGENCY NAME', placeholder: 'Your agency name', key: 'name', type: 'text' },
      { label: 'YOUR NAME', placeholder: 'Your full name', key: 'email', type: 'text' },
      { label: 'WORK EMAIL', placeholder: 'you@agency.com', key: 'password', type: 'email' },
      { label: 'PASSWORD', placeholder: 'Min 8 characters', key: 'field4', type: 'password' },
      { label: 'NUMBER OF CREATORS YOU MANAGE', key: 'field5', type: 'select', options: ['1–10', '11–30', '31–100', '100+'] },
    ]
  }

  const handleCreate = () => {
    setError('')
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please fill in all required fields')
      return
    }
    const session: Session = {
      email: formData.email.toLowerCase().trim(),
      accountType: finalAccountType,
      name: formData.name.trim(),
      loggedInAt: Date.now(),
    }
    localStorage.setItem('naborhood_session', JSON.stringify(session))
    onComplete(session)
  }

  const inputStyle = (fieldKey: string): React.CSSProperties => ({
    width: '100%',
    boxSizing: 'border-box' as const,
    background: S.card2,
    border: `1px solid ${focusedField === fieldKey ? S.accent : S.border}`,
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
    color: S.muted,
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    marginBottom: '6px',
  }

  const Wordmark = () => (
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
  )

  const SignInLink = () => (
    <p
      style={{
        fontFamily: "'DM Sans', system-ui, sans-serif",
        fontSize: '13px',
        color: '#555555',
        textAlign: 'center',
        marginTop: '16px',
        marginBottom: 0,
      }}
    >
      Already have an account?{' '}
      <span
        onClick={onSignIn}
        style={{ cursor: 'pointer', color: S.accent }}
      >
        Sign in &rarr;
      </span>
    </p>
  )

  // ─── STEP 1 ───────────────────────────────────────────────────────────────
  if (step === 1) {
    return (
      <div
        style={{
          background: S.bg,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          fontFamily: "'DM Sans', system-ui, sans-serif",
        }}
      >
        <div style={{ maxWidth: '520px', width: '100%' }}>
          <Wordmark />

          {fromDropTest && (
            <div
              style={{
                padding: '10px 16px',
                background: 'rgba(170,255,69,0.08)',
                border: '1px solid rgba(170,255,69,0.2)',
                borderRadius: '10px',
                fontSize: '13px',
                color: S.accent,
                fontFamily: "'DM Sans', system-ui, sans-serif",
                textAlign: 'center',
                marginBottom: '24px',
              }}
            >
              Drop Test your video first. Create your free account to get your results.
            </div>
          )}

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
            Join the neighborhood.
          </h1>

          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '15px',
              color: S.muted,
              textAlign: 'center',
              margin: '0 0 32px 0',
            }}
          >
            Tell us about yourself to get started.
          </p>

          {/* Selection cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>

            {/* Creator card */}
            <div
              onClick={() => setAccountType('creator')}
              style={{
                border: `2px solid ${accountType === 'creator' ? S.accent : S.border}`,
                background: accountType === 'creator' ? 'rgba(170,255,69,0.05)' : S.card,
                borderRadius: '14px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'border-color 0.15s, background 0.15s',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '12px', lineHeight: 1 }}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="16" fill="rgba(170,255,69,0.08)" />
                  <circle cx="16" cy="12" r="5" fill="#AAFF45" opacity="0.9" />
                  <ellipse cx="16" cy="23" rx="8" ry="5" fill="#AAFF45" opacity="0.6" />
                </svg>
              </div>
              <div
                style={{
                  fontFamily: "'Syne', system-ui, sans-serif",
                  fontWeight: 700,
                  fontSize: '14px',
                  color: S.white,
                  marginBottom: '8px',
                }}
              >
                I&rsquo;m a Creator or Artist
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: '13px',
                  color: '#666666',
                  lineHeight: 1.5,
                }}
              >
                Get your content neighborhood map, DEO score, and Drop Test intelligence.
              </div>
            </div>

            {/* Enterprise card */}
            <div
              onClick={() => setAccountType('enterprise')}
              style={{
                border: `2px solid ${accountType === 'enterprise' ? S.accent : S.border}`,
                background: accountType === 'enterprise' ? 'rgba(170,255,69,0.05)' : S.card,
                borderRadius: '14px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'border-color 0.15s, background 0.15s',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '12px', lineHeight: 1 }}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="16" fill="rgba(170,255,69,0.08)" />
                  <rect x="7" y="13" width="18" height="13" rx="1.5" fill="#AAFF45" opacity="0.6" />
                  <rect x="11" y="8" width="10" height="7" rx="1.5" fill="#AAFF45" opacity="0.9" />
                  <rect x="13" y="19" width="6" height="7" rx="1" fill="#0A0A0A" opacity="0.5" />
                </svg>
              </div>
              <div
                style={{
                  fontFamily: "'Syne', system-ui, sans-serif",
                  fontWeight: 700,
                  fontSize: '14px',
                  color: S.white,
                  marginBottom: '8px',
                }}
              >
                I&rsquo;m an Enterprise
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: '13px',
                  color: '#666666',
                  lineHeight: 1.5,
                }}
              >
                Manage your roster, campaigns, and creator intelligence.
              </div>

              {/* Sub-type pills */}
              {accountType === 'enterprise' && (
                <div
                  style={{
                    display: 'flex',
                    gap: '6px',
                    marginTop: '12px',
                    flexWrap: 'wrap' as const,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {(['brand', 'label', 'agency'] as const).map((t) => (
                    <div
                      key={t}
                      onClick={() => setEnterpriseType(t)}
                      style={{
                        padding: '6px 16px',
                        borderRadius: '999px',
                        border: `1px solid ${enterpriseType === t ? S.accent : S.border}`,
                        background: enterpriseType === t ? 'rgba(170,255,69,0.1)' : 'transparent',
                        color: enterpriseType === t ? S.accent : '#555555',
                        fontFamily: "'Syne', system-ui, sans-serif",
                        fontWeight: 700,
                        fontSize: '11px',
                        cursor: 'pointer',
                        textTransform: 'capitalize' as const,
                        transition: 'all 0.15s',
                      }}
                    >
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Continue button */}
          <button
            onClick={() => { if (!continueDisabled) setStep(2) }}
            style={{
              width: '100%',
              marginTop: '24px',
              padding: '13px',
              background: S.accent,
              border: 'none',
              borderRadius: '10px',
              color: '#080808',
              fontFamily: "'Syne', system-ui, sans-serif",
              fontWeight: 800,
              fontSize: '13px',
              letterSpacing: '0.06em',
              cursor: continueDisabled ? 'default' : 'pointer',
              opacity: continueDisabled ? 0.3 : 1,
              transition: 'opacity 0.15s',
            }}
          >
            Continue &rarr;
          </button>

          <SignInLink />
        </div>
      </div>
    )
  }

  // ─── STEP 2 ───────────────────────────────────────────────────────────────
  const fields = getFields()

  return (
    <div
      style={{
        background: S.bg,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: '520px', width: '100%' }}>
        <Wordmark />

        {/* Back */}
        <div
          onClick={() => setStep(1)}
          style={{
            fontFamily: "'Syne', system-ui, sans-serif",
            fontWeight: 700,
            fontSize: '11px',
            color: '#555555',
            cursor: 'pointer',
            marginBottom: '24px',
          }}
        >
          &larr; Back
        </div>

        <h2
          style={{
            fontFamily: "'Syne', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: '24px',
            color: S.white,
            margin: '0 0 24px 0',
          }}
        >
          Account details.
        </h2>

        {/* Fields */}
        {fields.map((field, i) => {
          const isLast = i === fields.length - 1
          const isPassword = field.type === 'password'
          const isSelect = field.type === 'select'

          return (
            <div key={field.key} style={{ marginBottom: isLast ? 0 : '16px' }}>
              <label style={labelStyle}>{field.label}</label>

              {isSelect ? (
                <div style={{ position: 'relative' }}>
                  <select
                    value={formData[field.key]}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    onFocus={() => setFocusedField(field.key)}
                    onBlur={() => setFocusedField(null)}
                    style={{
                      ...inputStyle(field.key),
                      appearance: 'none',
                      WebkitAppearance: 'none',
                      cursor: 'pointer',
                      paddingRight: '36px',
                    } as React.CSSProperties}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <span
                    style={{
                      position: 'absolute',
                      right: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#555555',
                      pointerEvents: 'none',
                      fontSize: '14px',
                    }}
                  >
                    ▾
                  </span>
                </div>
              ) : isPassword ? (
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData[field.key]}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    onFocus={() => setFocusedField(field.key)}
                    onBlur={() => setFocusedField(null)}
                    placeholder={field.placeholder}
                    style={{ ...inputStyle(field.key), paddingRight: '60px' }}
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
              ) : (
                <input
                  type={field.type}
                  value={formData[field.key]}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))
                  }
                  onFocus={() => setFocusedField(field.key)}
                  onBlur={() => setFocusedField(null)}
                  placeholder={field.placeholder}
                  style={inputStyle(field.key)}
                />
              )}
            </div>
          )
        })}

        {/* Create account button */}
        <button
          onClick={handleCreate}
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
            marginTop: '24px',
          }}
        >
          Create account &rarr;
        </button>

        {error && (
          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '13px',
              color: '#ff6060',
              margin: '8px 0 0 0',
            }}
          >
            {error}
          </p>
        )}

        <SignInLink />
      </div>
    </div>
  )
}
