'use client'
import { useState, useRef } from 'react'

export interface DropTestSubmission {
  name: string
  email: string
  handles: string
  platform: string
  creatorType: string
  challenge: string
  videoFilename: string
  videoUrl: string
  submittedAt: string
}

interface Props {
  onSubmitSuccess: (data: DropTestSubmission) => void
}

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL

export default function DropTestForm({ onSubmitSuccess }: Props) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [successEmail, setSuccessEmail] = useState('')

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const handlesRef = useRef<HTMLInputElement>(null)
  const platformRef = useRef<HTMLSelectElement>(null)
  const typeRef = useRef<HTMLSelectElement>(null)
  const challengeRef = useRef<HTMLTextAreaElement>(null)

  function showFieldError(el: HTMLElement | null) {
    if (!el) return
    el.style.borderColor = '#FF5555'
    el.focus()
    setTimeout(() => { if (el) el.style.borderColor = '' }, 2000)
    el.style.animation = 'none'
    void el.offsetHeight
    el.style.animation = 'shake 0.3s ease'
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('video/')) setUploadedFile(file)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const name = nameRef.current?.value.trim() ?? ''
    const email = emailRef.current?.value.trim() ?? ''
    const handles = handlesRef.current?.value.trim() ?? ''
    const platform = platformRef.current?.value ?? ''
    const type = typeRef.current?.value ?? ''
    const challenge = challengeRef.current?.value.trim() ?? ''

    if (!name) { showFieldError(nameRef.current); return }
    if (!email || !email.includes('@')) { showFieldError(emailRef.current); return }
    if (!platform) { showFieldError(platformRef.current); return }
    if (!type) { showFieldError(typeRef.current); return }

    setSubmitting(true)
    setSubmitError('')

    // 1. Upload video to Cloudinary (unsigned)
    let videoUrl = ''
    if (uploadedFile && CLOUD_NAME && UPLOAD_PRESET) {
      try {
        const fd = new FormData()
        fd.append('file', uploadedFile)
        fd.append('upload_preset', UPLOAD_PRESET)
        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`,
          { method: 'POST', body: fd }
        )
        if (res.ok) {
          const json = await res.json()
          videoUrl = json.secure_url ?? ''
        }
      } catch {
        // non-fatal — continue without video URL
      }
    }

    // 2. POST to Google Apps Script → appends a row to Google Sheets
    const submission: DropTestSubmission = {
      name, email, handles, platform,
      creatorType: type, challenge,
      videoFilename: uploadedFile?.name ?? '',
      videoUrl,
      submittedAt: new Date().toISOString(),
    }

    if (APPS_SCRIPT_URL) {
      try {
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          // mode: no-cors is required for Apps Script web apps called from the browser
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission),
        })
      } catch (error) {
        console.error('Error submitting form:', error)
      }
    }

    setSubmitting(false)
    setSuccessEmail(email)
    setFormSubmitted(true)
    onSubmitSuccess(submission)

    setTimeout(() => {
      const el = document.getElementById('droptest-success-card')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)
  }

  return (
    <div className="form-shell reveal reveal-d1">
      <div style={{ display: formSubmitted ? 'none' : 'block' }}>
        <form noValidate onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="field-name">Your name</label>
              <input ref={nameRef} type="text" id="field-name" className="form-input" placeholder="Your full name" required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="field-email">Email address</label>
              <input ref={emailRef} type="email" id="field-email" className="form-input" placeholder="you@email.com" required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="field-handles">Your social media handles</label>
            <p className="form-sublabel">Add your handles for the platforms you post on e.g. @yourname on TikTok, @yourname on Instagram</p>
            <input ref={handlesRef} type="text" id="field-handles" className="form-input" placeholder="@yourname on TikTok, @yourname on Instagram..." />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="field-platform">Platform for this video</label>
              <select ref={platformRef} id="field-platform" className="form-select" required defaultValue="">
                <option value="" disabled>Select platform…</option>
                <option value="TikTok">TikTok</option>
                <option value="Instagram Reels">Instagram Reels</option>
                <option value="YouTube Shorts">YouTube Shorts</option>
                <option value="All of them">All of them</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="field-type">What kind of creator are you?</label>
              <select ref={typeRef} id="field-type" className="form-select" required defaultValue="">
                <option value="" disabled>Select type…</option>
                <option value="Music Artist">Music Artist</option>
                <option value="Content Creator">Content Creator</option>
                <option value="Brand">Brand</option>
                <option value="Skit Maker">Skit Maker</option>
                <option value="Fashion Creator">Fashion Creator</option>
                <option value="Lifestyle Vlogger">Lifestyle Vlogger</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="field-challenge">Your biggest content challenge right now</label>
            <textarea ref={challengeRef} id="field-challenge" className="form-textarea" rows={3} placeholder="Tell us what's been frustrating you about your content…" />
          </div>

          <div className="form-group">
            <label className="form-label">Upload your video</label>
            <div
              className={`upload-zone${uploadedFile ? ' has-file' : ''}${isDragOver ? ' dragover' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="video-file"
                accept="video/mp4,video/mov,video/quicktime,video/*"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) setUploadedFile(f) }}
              />
              <div className="upload-default-content">
                <div className="upload-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" />
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                  </svg>
                </div>
                <div className="upload-title">Drop your video here</div>
                <div className="upload-sub">MP4 or MOV · Max 2 minutes · Your first Drop Test is free</div>
                <span className="upload-browse">Browse files</span>
              </div>
              <div className="upload-file-info">
                <span className="upload-check">✓</span>
                <span>{uploadedFile ? uploadedFile.name : 'video.mp4'}</span>
              </div>
            </div>
          </div>

          {submitError && (
            <p style={{ color: '#FF5555', fontSize: '13px', marginBottom: '12px' }}>{submitError}</p>
          )}

          <button type="submit" className="btn-submit" disabled={submitting}>
            {submitting ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <svg
                  width="16" height="16" viewBox="0 0 16 16" fill="none"
                  style={{ animation: 'spin 0.75s linear infinite', flexShrink: 0 }}
                >
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
                  <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Uploading…
              </span>
            ) : 'Submit my Drop Test ↓'}
          </button>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </form>
      </div>

      <div className={`success-card${formSubmitted ? ' show' : ''}`} id="droptest-success-card">
        <div className="success-check-circle">✓</div>
        <h3 className="success-heading">You&apos;re in the naborhood.</h3>
        <p className="success-body">
          Your Drop Test is being processed. Your brief lands in your inbox within 60 minutes — usually faster.
          Keep an eye on <strong style={{ color: 'var(--accent)' }}>{successEmail}</strong>
        </p>
        <p className="success-fine">We&apos;ll be in touch with your brief soon. Big things are coming to the naborhood.</p>
      </div>
    </div>
  )
}
