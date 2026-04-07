/* eslint-disable react-hooks/set-state-in-effect */
'use client'

import { useState, useEffect } from 'react'
import HomeScreen from './HomeScreen'
import SignInPage from './SignInPage'
import SignUpFlow from './SignUpFlow'
import DropTestPage from './DropTestPage'
import CreatorDashboard from './CreatorDashboard'
import LabelDashboard from './LabelDashboard'
import BrandDashboard from './BrandDashboard'
import AgencyDashboard from './AgencyDashboard'

export type Session = {
  email: string
  accountType: 'creator' | 'label' | 'brand' | 'agency'
  name: string
  loggedInAt: number
}

type Page = 'home' | 'signin' | 'signup'

const APP_USER = process.env.NEXT_PUBLIC_ADMIN_USERNAME
const APP_PASS = process.env.NEXT_PUBLIC_ADMIN_PASSWORD

export default function AppWrapper() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)
  const [page, setPage] = useState<Page>('home')
  const [fromDropTest, setFromDropTest] = useState(false)
  const [showDropTest, setShowDropTest] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('app_access') === '1') {
      setAuthorized(true)
    } else {
      const user = window.prompt('Username:')
      if (user === null) { window.location.href = '/'; return }
      const pass = window.prompt('Password:')
      if (pass === null) { window.location.href = '/'; return }
      if (user === APP_USER && pass === APP_PASS) {
        sessionStorage.setItem('app_access', '1')
        setAuthorized(true)
      } else {
        window.alert('Incorrect credentials.')
        window.location.href = '/'
        return
      }
    }

    const raw = localStorage.getItem('naborhood_session')
    if (raw) {
      try {
        const s: Session = JSON.parse(raw)
        const sevenDays = 7 * 24 * 60 * 60 * 1000
        if (Date.now() - s.loggedInAt < sevenDays) setSession(s)
        else localStorage.removeItem('naborhood_session')
      } catch { localStorage.removeItem('naborhood_session') }
    }
    setLoading(false)
  }, [])

  const handleLogin = (s: Session) => {
    localStorage.setItem('naborhood_session', JSON.stringify(s))
    setSession(s)
    if (fromDropTest) {
      setFromDropTest(false)
      setShowDropTest(true)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('naborhood_session')
    setSession(null)
    setPage('home')
    setShowDropTest(false)
  }

  const handleHomeDropTest = () => {
    if (session) {
      setShowDropTest(true)
    } else {
      setFromDropTest(true)
      setPage('signup')
    }
  }

  if (!authorized || loading) {
    return (
      <div style={{ background: '#0A0A0A', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #AAFF45', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  // Drop Test full-screen overlay — shown above any logged-in view
  if (showDropTest && session) {
    return <DropTestPage onBack={() => setShowDropTest(false)} session={session} />
  }

  // Not logged in
  if (!session) {
    if (page === 'signin') {
      return <SignInPage onLogin={handleLogin} onSignUp={() => setPage('signup')} onBack={() => { setPage('home'); setFromDropTest(false) }} />
    }
    if (page === 'signup') {
      return <SignUpFlow onComplete={handleLogin} onSignIn={() => setPage('signin')} onBack={() => { setPage('home'); setFromDropTest(false) }} fromDropTest={fromDropTest} />
    }
    return <HomeScreen onSignIn={() => setPage('signin')} onSignUp={() => setPage('signup')} onDropTest={handleHomeDropTest} />
  }

  // Logged in — show appropriate dashboard
  const dashProps = { session, onLogout: handleLogout, onDropTest: () => setShowDropTest(true) }

  if (session.accountType === 'creator') return <CreatorDashboard {...dashProps} />
  if (session.accountType === 'label') return <LabelDashboard {...dashProps} />
  if (session.accountType === 'brand') return <BrandDashboard {...dashProps} />
  if (session.accountType === 'agency') return <AgencyDashboard {...dashProps} />

  // Fallback
  return <HomeScreen onSignIn={() => setPage('signin')} onSignUp={() => setPage('signup')} onDropTest={handleHomeDropTest} />
}
