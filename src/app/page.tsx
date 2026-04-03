'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const LANDING_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0A0A0A;
    --card-1: #141414;
    --card-2: #1C1C1C;
    --border: #2A2A2A;
    --accent: #AAFF45;
    --accent-glow: rgba(170,255,69,0.15);
    --accent-glow-strong: rgba(170,255,69,0.28);
    --text-h: #F5F5F5;
    --text-b: #AAAAAA;
    --text-c: #CCCCCC;
    --text-m: #666666;
    --font-display: var(--font-fraunces, 'Fraunces', serif);
    --font-body: var(--font-outfit, 'Outfit', sans-serif);
    --radius: 12px;
    --radius-sm: 8px;
    --radius-full: 9999px;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text-h);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.6;
    overflow-x: hidden;
    position: relative;
  }

  body::before {
    content: '';
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.038;
    pointer-events: none;
    z-index: 9998;
  }

  h1, h2, h3, h4, h5 { font-family: var(--font-display); color: var(--text-h); line-height: 1.1; }
  p { color: var(--text-b); }
  a { text-decoration: none; color: inherit; }
  button { font-family: var(--font-body); }

  .container { max-width: 1200px; margin: 0 auto; padding: 0 28px; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 28px; border-radius: var(--radius-full);
    font-family: var(--font-body); font-size: 15px; font-weight: 700;
    cursor: pointer; transition: all 0.25s ease; border: none; text-decoration: none;
  }
  .btn-primary { background: var(--accent); color: #0A0A0A; }
  .btn-primary:hover {
    background: #C2FF6B;
    box-shadow: 0 0 32px var(--accent-glow-strong), 0 0 80px var(--accent-glow);
    transform: translateY(-2px);
  }
  .btn-outline { background: transparent; color: var(--text-h); border: 1px solid var(--border); }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-1px); }

  @keyframes pulse-dot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.75); }
  }
  @keyframes card-glow {
    0%, 100% {
      box-shadow: 0 0 20px rgba(170,255,69,0.08), 0 0 50px rgba(170,255,69,0.04),
                  0 32px 64px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04);
    }
    50% {
      box-shadow: 0 0 35px rgba(170,255,69,0.18), 0 0 80px rgba(170,255,69,0.08),
                  0 32px 64px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04);
    }
  }
  @keyframes mesh-shift {
    0%   { background-position: 0% 0%, 100% 100%, 50% 50%; }
    33%  { background-position: 80% 20%, 20% 80%, 100% 0%; }
    66%  { background-position: 20% 80%, 80% 20%, 0% 100%; }
    100% { background-position: 0% 0%, 100% 100%, 50% 50%; }
  }
  @keyframes ticker-scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes fade-up {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes scale-in {
    from { opacity: 0; transform: scale(0.94) rotate(-2deg); }
    to   { opacity: 1; transform: scale(1) rotate(-2deg); }
  }
  @keyframes bar-fill {
    from { width: 0; }
    to   { width: 78%; }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-6px); }
    40%, 80% { transform: translateX(6px); }
  }

  .hero-eyebrow  { animation: fade-up 0.8s ease 0.2s  both; }
  .hero-heading  { animation: fade-up 0.8s ease 0.35s both; }
  .hero-h2       { animation: fade-up 0.8s ease 0.45s both; }
  .hero-subtext  { animation: fade-up 0.8s ease 0.55s both; }
  .hero-pills    { animation: fade-up 0.8s ease 0.65s both; }
  .hero-cta-wrap { animation: fade-up 0.8s ease 0.75s both; }
  .hero-fine     { animation: fade-up 0.8s ease 0.85s both; }
  .hero-card     { animation: scale-in 1s cubic-bezier(0.16,1,0.3,1) 0.5s both; }

  .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-d1 { transition-delay: 0.1s; }
  .reveal-d2 { transition-delay: 0.2s; }
  .reveal-d3 { transition-delay: 0.3s; }
  .reveal-d4 { transition-delay: 0.4s; }
  .reveal-d5 { transition-delay: 0.5s; }

  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    padding: 22px 0;
    transition: background 0.4s ease, backdrop-filter 0.4s ease, padding 0.4s ease, box-shadow 0.4s ease;
  }
  nav.scrolled {
    background: rgba(10,10,10,0.88);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    padding: 16px 0;
    box-shadow: 0 1px 0 var(--border);
  }
  .nav-inner { display: flex; align-items: center; justify-content: space-between; }
  .nav-wordmark {
    font-family: var(--font-syne, 'Syne', sans-serif); font-size: 17px; font-weight: 800;
    letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-h);
  }
  .wm-o { position: relative; display: inline-block; }
  .wm-dot {
    position: absolute; width: 3.5px; height: 3.5px; border-radius: 50%;
    background: var(--accent); left: 50%; top: 52%;
    transform: translate(-50%, -50%); pointer-events: none;
  }
  .wm-pulse {
    display: inline-block; width: 7px; height: 7px; border-radius: 50%;
    background: var(--accent); margin-left: 7px; vertical-align: middle;
    position: relative; top: -1px; flex-shrink: 0;
    animation: pulse-dot 2s ease-in-out infinite;
    box-shadow: 0 0 6px var(--accent), 0 0 12px rgba(170,255,69,0.4);
  }
  .nav-wordmark .wm-pulse { margin-left: 0; margin-right: 7px; }
  .nav-links { display: flex; align-items: center; gap: 36px; }
  .nav-link {
    color: var(--text-b); font-size: 14px; font-weight: 500;
    transition: color 0.2s ease; letter-spacing: 0.01em;
  }
  .nav-link:hover { color: var(--text-h); }
  .nav-cta {
    background: var(--accent); color: #0A0A0A;
    padding: 10px 22px; border-radius: var(--radius-full);
    font-size: 14px; font-weight: 700; transition: all 0.25s ease;
  }
  .nav-cta:hover {
    background: #C2FF6B;
    box-shadow: 0 0 24px var(--accent-glow-strong);
    transform: translateY(-1px);
  }
  .nav-open-app {
    color: var(--text-b); font-size: 14px; font-weight: 500;
    transition: color 0.2s ease; letter-spacing: 0.01em;
  }
  .nav-open-app:hover { color: var(--text-h); }
  .nav-mobile-cta {
    display: none; background: var(--accent); color: #0A0A0A;
    padding: 9px 18px; border-radius: var(--radius-full);
    font-size: 13px; font-weight: 700;
  }

  #hero {
    min-height: 100vh; display: flex; align-items: center;
    position: relative; overflow: hidden; padding-top: 90px; padding-bottom: 40px;
  }
  .hero-mesh {
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 90% 70% at 72% 50%, rgba(18,55,8,0.45) 0%, transparent 65%),
      radial-gradient(ellipse 60% 80% at 25% 25%, rgba(8,28,4,0.35) 0%, transparent 55%),
      radial-gradient(ellipse 110% 60% at 50% 110%, rgba(4,18,2,0.5) 0%, transparent 50%);
    animation: mesh-shift 18s ease-in-out infinite;
    pointer-events: none;
  }
  .hero-glow-right {
    position: absolute; right: -5%; top: 10%; width: 50%; height: 80%;
    background: radial-gradient(ellipse 70% 60% at 60% 45%, rgba(28,80,8,0.22) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }
  .hero-inner {
    display: grid; grid-template-columns: 60fr 40fr;
    gap: 64px; align-items: center; position: relative; z-index: 1;
    width: 100%;
  }

  .eyebrow {
    display: inline-flex; align-items: center; gap: 9px;
    background: rgba(170,255,69,0.07); border: 1px solid rgba(170,255,69,0.22);
    border-radius: var(--radius-full); padding: 7px 16px;
    font-size: 11px; font-weight: 700; letter-spacing: 0.12em;
    color: var(--accent); text-transform: uppercase; margin-bottom: 28px;
  }
  .pulse-dot {
    width: 7px; height: 7px; border-radius: 50%; background: var(--accent);
    flex-shrink: 0; animation: pulse-dot 2s ease-in-out infinite;
  }

  .hero-h1 {
    font-size: clamp(60px, 7.5vw, 104px); font-weight: 800;
    color: var(--text-h); line-height: 0.95; margin-bottom: 14px;
    font-style: italic; letter-spacing: -0.02em;
  }
  .hero-h2-txt {
    font-size: clamp(30px, 3.8vw, 60px); font-weight: 600;
    color: var(--text-h); line-height: 1.1; margin-bottom: 26px;
    letter-spacing: -0.01em;
  }
  .hero-h2-invisible {
    display: block;
    font-size: clamp(30px, 3.8vw, 60px); font-weight: 600;
    color: var(--text-h); line-height: 1.1; letter-spacing: -0.01em;
  }
  .hero-sub {
    font-size: 18px; color: #CCCCCC; line-height: 1.65;
    max-width: 480px; margin-bottom: 34px; font-weight: 400;
  }

  .stat-pills { display: flex; gap: 12px; margin-bottom: 38px; flex-wrap: wrap; }
  .stat-pill {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 8px 16px; background: var(--card-2);
    border: 1px solid rgba(170,255,69,0.22); border-radius: var(--radius-full);
    font-size: 13px; font-weight: 500; color: var(--text-h);
  }
  .stat-pill-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }

  .hero-fine { margin-top: 14px; font-size: 13px; color: var(--text-m); }

  .hero-right { display: flex; justify-content: center; align-items: center; }
  .droptest-card {
    background: linear-gradient(160deg, #1E1E1E 0%, #161616 100%);
    border: 1px solid rgba(170,255,69,0.22);
    border-radius: 18px; padding: 24px;
    width: 100%; max-width: 350px;
    transform: rotate(-2deg);
    animation: card-glow 5s ease-in-out infinite;
    position: relative; z-index: 2;
  }
  .card-top-row {
    display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 18px;
  }
  .card-label-green {
    font-size: 10px; font-weight: 800; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--accent); font-family: var(--font-body);
  }
  .card-meta-gray { font-size: 11px; color: var(--text-m); margin-top: 3px; }

  .card-fit-block {
    background: rgba(0,0,0,0.3); border-radius: 10px;
    padding: 14px; margin-bottom: 16px; border: 1px solid rgba(255,255,255,0.04);
  }
  .fit-top-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
  .fit-label { font-size: 9px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-m); }
  .fit-pct { font-size: 13px; font-weight: 800; color: var(--accent); }
  .progress-bar {
    height: 4px; background: rgba(255,255,255,0.06);
    border-radius: 2px; margin-bottom: 7px; overflow: hidden;
  }
  .progress-fill {
    height: 100%; background: var(--accent); border-radius: 2px;
    animation: bar-fill 1.5s cubic-bezier(0.16,1,0.3,1) 0.8s both;
  }
  .fit-caption { font-size: 10px; color: var(--text-b); }

  .card-block { margin-bottom: 14px; }
  .card-block-title {
    font-size: 12px; font-weight: 700; color: var(--text-h);
    margin-bottom: 5px; font-family: var(--font-body);
  }
  .card-block-body { font-size: 11px; color: var(--text-b); line-height: 1.5; margin-bottom: 9px; }
  .tag-pills { display: flex; gap: 5px; flex-wrap: wrap; }
  .tag-pill {
    font-size: 10px; padding: 2px 9px;
    background: rgba(170,255,69,0.08); border: 1px solid rgba(170,255,69,0.18);
    border-radius: var(--radius-full); color: var(--accent); font-weight: 600;
  }

  .card-divider { height: 1px; background: rgba(255,255,255,0.05); margin-bottom: 14px; }
  .card-deo-badge {
    display: inline-block; padding: 3px 11px;
    background: rgba(170,255,69,0.1); border: 1px solid rgba(170,255,69,0.3);
    border-radius: var(--radius-full); font-size: 11px; font-weight: 800;
    color: var(--accent); letter-spacing: 0.06em; white-space: nowrap;
  }
  .tag-pill-amber {
    background: rgba(255,180,50,0.08); border-color: rgba(255,180,50,0.25);
    color: #FFBC40;
  }

  #ticker {
    background: var(--card-1); border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border); padding: 17px 0; overflow: hidden;
    position: relative;
  }
  #ticker::before, #ticker::after {
    content: ''; position: absolute; top: 0; bottom: 0; width: 120px; z-index: 2; pointer-events: none;
  }
  #ticker::before { left: 0; background: linear-gradient(to right, var(--card-1), transparent); }
  #ticker::after  { right: 0; background: linear-gradient(to left, var(--card-1), transparent); }
  .ticker-track {
    display: flex; animation: ticker-scroll 32s linear infinite; width: max-content;
  }
  .ticker-item { display: flex; align-items: center; gap: 18px; padding: 0 18px; white-space: nowrap; }
  .ticker-text {
    font-size: 12px; font-weight: 500; color: var(--text-m);
    letter-spacing: 0.08em; text-transform: uppercase;
  }
  .ticker-diamond { color: var(--accent); font-size: 8px; line-height: 1; }

  #how-it-works { padding: 130px 0; }
  .section-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--accent); margin-bottom: 16px;
    font-family: var(--font-body);
  }
  .section-heading {
    font-size: clamp(30px, 4vw, 50px); font-weight: 700; color: var(--text-h);
    margin-bottom: 18px; letter-spacing: -0.01em;
  }
  .section-subheading { font-size: 18px; color: var(--text-b); max-width: 580px; margin-bottom: 64px; }

  .hiw-benefit-line {
    text-align: center; margin-bottom: 56px; margin-top: 12px;
    font-size: 14px; line-height: 1.7; color: #CCCCCC;
  }
  .hiw-benefit-txt { color: #FFFFFF; font-weight: 500; }
  .hiw-bullet { color: var(--accent); font-weight: 700; padding: 0 4px; }

  .steps-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
  .step-card {
    background: var(--card-1); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 32px; position: relative;
    transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
  }
  .step-card:hover {
    border-color: rgba(170,255,69,0.28); transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.35);
  }
  .step-top-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 28px; }
  .step-number {
    font-family: var(--font-display); font-size: 52px; font-weight: 800;
    color: var(--accent); line-height: 1;
  }
  .step-icon-wrap { color: var(--text-m); }
  .step-icon-wrap svg { width: 30px; height: 30px; }
  .step-title { font-size: 20px; font-weight: 700; color: var(--text-h); margin-bottom: 12px; font-family: var(--font-body); }
  .step-body { font-size: 15px; color: var(--text-b); line-height: 1.65; }

  #features { padding: 130px 0; background: var(--card-1); }
  .features-header { text-align: center; margin-bottom: 64px; }
  .features-header .section-subheading { margin: 0 auto; }

  .features-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
  .feature-card {
    background: var(--bg); border: 1px solid var(--border);
    border-radius: var(--radius); overflow: hidden; position: relative;
    transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), border-color 0.3s ease, box-shadow 0.35s ease;
    cursor: default;
  }
  .feature-card:hover {
    transform: translateY(-8px); border-color: rgba(170,255,69,0.2);
    box-shadow: 0 24px 48px rgba(0,0,0,0.5);
  }
  .coming-soon-badge {
    position: absolute; top: 14px; right: 14px;
    background: rgba(20,20,20,0.95); border: 1px solid rgba(170,255,69,0.3);
    border-radius: var(--radius-full); padding: 3px 10px;
    font-size: 9px; font-weight: 800; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--accent); z-index: 3;
    backdrop-filter: blur(4px);
  }
  .feature-card-info { padding: 22px 22px 16px; }
  .feature-card-label {
    font-size: 11px; font-weight: 800; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--accent); margin-bottom: 8px; font-family: var(--font-body);
  }
  .feature-card-desc { font-size: 13px; color: var(--text-b); line-height: 1.55; }
  .feature-card-ui {
    height: 225px; background: var(--card-2);
    border-top: 1px solid var(--border); padding: 16px; overflow: hidden; position: relative;
  }

  .hood-map-ui { position: relative; width: 100%; height: 100%; }
  .hood-map-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .map-node {
    position: absolute; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 8px; font-weight: 800; z-index: 2;
    transform: translate(-50%, -50%);
  }
  .node-you {
    width: 46px; height: 46px; background: var(--accent); color: #0A0A0A;
    left: 50%; top: 50%; box-shadow: 0 0 24px rgba(170,255,69,0.45);
  }
  .node-sm {
    width: 32px; height: 32px; background: var(--card-1);
    border: 1px solid var(--border); color: var(--text-m); font-size: 7px;
  }
  .node-n1 { left: 18%; top: 28%; }
  .node-n2 { left: 72%; top: 20%; }
  .node-n3 { left: 82%; top: 68%; }
  .node-n4 { left: 26%; top: 74%; }
  .node-n5 { left: 56%; top: 10%; }
  .unclaimed-zone {
    position: absolute; bottom: 10px; right: 8px; z-index: 3;
    background: rgba(170,255,69,0.1); border: 1px solid rgba(170,255,69,0.25);
    border-radius: var(--radius-full); padding: 3px 9px;
    font-size: 8px; color: var(--accent); font-weight: 700; white-space: nowrap;
  }
  .map-zoom { position: absolute; top: 8px; right: 8px; display: flex; flex-direction: column; gap: 3px; z-index: 3; }
  .zoom-btn {
    width: 22px; height: 22px; background: var(--card-1);
    border: 1px solid var(--border); border-radius: 4px;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; color: var(--text-m); cursor: pointer;
  }

  .scan-list { display: flex; flex-direction: column; gap: 10px; }
  .scan-item {
    display: flex; align-items: center; gap: 9px;
    background: var(--card-1); border: 1px solid var(--border);
    border-radius: var(--radius-sm); padding: 10px 12px;
  }
  .scan-badge {
    font-size: 8px; font-weight: 800; letter-spacing: 0.08em;
    text-transform: uppercase; padding: 3px 8px;
    border-radius: var(--radius-full); flex-shrink: 0;
  }
  .badge-blue  { background: rgba(59,130,246,0.12); color: #7CB9FF; border: 1px solid rgba(59,130,246,0.2); }
  .badge-green { background: rgba(170,255,69,0.1);  color: var(--accent); border: 1px solid rgba(170,255,69,0.2); }
  .badge-amber { background: rgba(251,191,36,0.1);  color: #FCD34D; border: 1px solid rgba(251,191,36,0.2); }
  .scan-text { font-size: 10px; color: var(--text-b); flex: 1; line-height: 1.3; }
  .scan-time { font-size: 9px; color: var(--text-m); flex-shrink: 0; }

  .dna-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
  .dna-cell {
    background: var(--card-1); border: 1px solid var(--border);
    border-radius: 7px; padding: 9px 10px;
  }
  .dna-cell-label {
    font-size: 8px; font-weight: 800; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--accent); margin-bottom: 4px;
  }
  .dna-cell-value { font-size: 10px; color: var(--text-b); line-height: 1.35; }

  #drop-test {
    padding: 130px 0; background: var(--card-1);
    position: relative; overflow: hidden;
  }
  #drop-test::before {
    content: ''; position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(170,255,69,0.055) 0%, transparent 65%);
    pointer-events: none;
  }
  .drop-test-inner { max-width: 740px; margin: 0 auto; position: relative; z-index: 1; }
  .drop-test-header { text-align: center; margin-bottom: 56px; }
  .drop-test-header .section-heading { margin-bottom: 14px; }
  .drop-test-header .section-subheading { margin: 0 auto; font-size: 17px; }

  .form-shell {
    background: var(--card-2); border: 1px solid var(--border);
    border-radius: 18px; padding: 48px; position: relative;
  }

  .form-group { margin-bottom: 22px; }
  .form-label {
    display: block; font-size: 12px; font-weight: 700;
    color: var(--accent); margin-bottom: 8px;
    letter-spacing: 0.05em; text-transform: uppercase; font-family: var(--font-body);
  }
  .form-sublabel { font-size: 12px; color: var(--text-m); margin-bottom: 8px; margin-top: -4px; }
  .form-input, .form-select, .form-textarea {
    width: 100%; background: var(--bg); border: 1px solid var(--border);
    border-radius: var(--radius-sm); padding: 14px 16px;
    font-family: var(--font-body); font-size: 15px; color: var(--text-h);
    transition: border-color 0.2s ease, box-shadow 0.2s ease; outline: none;
  }
  .form-input::placeholder, .form-textarea::placeholder { color: var(--text-m); }
  .form-input:focus, .form-select:focus, .form-textarea:focus {
    border-color: rgba(170,255,69,0.5); box-shadow: 0 0 0 3px rgba(170,255,69,0.07);
  }
  .form-select {
    cursor: pointer; appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 14px center; padding-right: 44px;
  }
  .form-select option { background: var(--card-2); }
  .form-textarea { resize: vertical; min-height: 92px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  .upload-zone {
    border: 2px dashed rgba(170,255,69,0.3); border-radius: var(--radius);
    padding: 44px 24px; text-align: center; cursor: pointer;
    transition: all 0.3s ease; background: var(--bg); position: relative;
    margin-bottom: 24px;
  }
  .upload-zone input[type="file"] {
    position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%;
  }
  .upload-zone:hover, .upload-zone.dragover {
    border-color: var(--accent); background: rgba(170,255,69,0.025);
  }
  .upload-zone.has-file { border-color: var(--accent); background: rgba(170,255,69,0.03); }
  .upload-icon-wrap { color: var(--accent); margin-bottom: 14px; display: flex; justify-content: center; align-items: center; }
  .upload-icon-wrap svg { width: 44px; height: 44px; display: block; }
  .upload-title { font-size: 18px; font-weight: 600; color: var(--text-h); margin-bottom: 7px; }
  .upload-sub { font-size: 13px; color: var(--text-m); margin-bottom: 16px; }
  .upload-browse {
    display: inline-block; padding: 8px 22px;
    border: 1px solid var(--border); border-radius: var(--radius-full);
    font-size: 13px; font-weight: 600; color: var(--text-h); background: transparent;
    pointer-events: none; transition: all 0.2s ease;
  }
  .upload-zone:hover .upload-browse { border-color: var(--accent); color: var(--accent); }
  .upload-file-info {
    display: none; align-items: center; justify-content: center;
    gap: 10px; font-size: 14px; color: var(--text-h);
  }
  .upload-zone.has-file .upload-default-content { display: none; }
  .upload-zone.has-file .upload-file-info { display: flex; }
  .upload-check { color: var(--accent); font-size: 22px; }

  .btn-submit {
    width: 100%; padding: 18px; background: var(--accent); color: #0A0A0A;
    border: none; border-radius: var(--radius-full); font-family: var(--font-body);
    font-size: 17px; font-weight: 800; cursor: pointer; transition: all 0.25s ease;
    letter-spacing: 0.02em;
  }
  .btn-submit:hover {
    background: #C2FF6B;
    box-shadow: 0 0 50px rgba(170,255,69,0.3), 0 0 100px rgba(170,255,69,0.12);
    transform: translateY(-2px);
  }
  .btn-submit:active { transform: translateY(0); }

  .success-card { display: none; text-align: center; padding: 48px 24px; }
  .success-card.show { display: block; }
  .success-check-circle {
    width: 76px; height: 76px; background: rgba(170,255,69,0.1);
    border: 2px solid var(--accent); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 26px; font-size: 34px; color: var(--accent);
  }
  .success-heading { font-size: 30px; font-weight: 700; color: var(--text-h); margin-bottom: 18px; }
  .success-body { font-size: 17px; color: var(--text-b); line-height: 1.6; margin-bottom: 14px; }
  .success-fine { font-size: 13px; color: var(--text-m); }

  #pricing { padding: 130px 0; }
  .pricing-header { text-align: center; margin-bottom: 64px; }
  .pricing-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; align-items: start; }
  .pricing-card {
    background: var(--card-1); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 36px; position: relative;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .pricing-card:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
  .pricing-card.featured {
    background: rgba(170,255,69,0.03); border-color: var(--accent);
    box-shadow: 0 0 50px rgba(170,255,69,0.08);
  }
  .pricing-badge-pill {
    position: absolute; top: -12px; right: 24px;
    background: var(--accent); color: #0A0A0A;
    font-size: 9px; font-weight: 900; letter-spacing: 0.14em; text-transform: uppercase;
    padding: 4px 13px; border-radius: var(--radius-full); font-family: var(--font-body);
  }
  .pricing-plan-name {
    font-size: 13px; font-weight: 700; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--text-m); margin-bottom: 10px; font-family: var(--font-body);
  }
  .pricing-price {
    font-family: var(--font-display); font-size: 46px; font-weight: 800;
    color: var(--text-h); line-height: 1; margin-bottom: 7px;
  }
  .pricing-price-sub { font-size: 13px; color: var(--text-m); margin-bottom: 32px; }
  .pricing-divider { height: 1px; background: var(--border); margin-bottom: 26px; }
  .pricing-feats { list-style: none; margin-bottom: 32px; }
  .pricing-feats li {
    display: flex; align-items: flex-start; gap: 10px;
    font-size: 14px; color: var(--text-b); margin-bottom: 12px; line-height: 1.45;
  }
  .pricing-feats li::before { content: '·'; color: var(--accent); font-size: 22px; line-height: 0.9; flex-shrink: 0; }
  .pricing-cta-btn {
    width: 100%; text-align: center; display: block; padding: 14px;
    border-radius: var(--radius-full); font-family: var(--font-body); font-size: 15px;
    font-weight: 700; cursor: pointer; transition: all 0.25s ease; border: none;
    text-decoration: none;
  }
  .pricing-cta-outline { background: transparent; border: 1px solid var(--border); color: var(--text-h); }
  .pricing-cta-outline:hover { border-color: var(--accent); color: var(--accent); }
  .pricing-cta-filled { background: var(--accent); color: #0A0A0A; }
  .pricing-cta-filled:hover { background: #C2FF6B; box-shadow: 0 0 30px rgba(170,255,69,0.2); transform: translateY(-1px); }

  footer {
    padding: 52px 0; background: var(--bg);
    border-top: 1px solid var(--border);
  }
  .footer-inner {
    display: grid; grid-template-columns: 1fr 1fr 1fr;
    align-items: center; gap: 28px;
  }
  .footer-wordmark {
    font-family: var(--font-syne, 'Syne', sans-serif); font-size: 20px; font-weight: 800;
    letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-h); margin-bottom: 8px;
  }
  .footer-tagline { font-size: 13px; color: var(--text-m); }
  .footer-center { text-align: center; }
  .footer-link {
    font-size: 14px; font-weight: 700; color: var(--accent);
    transition: opacity 0.2s ease; display: inline-block;
  }
  .footer-link:hover { opacity: 0.7; }
  .footer-right { text-align: right; }
  .footer-meta { font-size: 13px; color: var(--text-m); }

  #admin-panel { display: none; min-height: 100vh; background: var(--bg); }
  #admin-panel.show { display: block; }
  .admin-fullpage-wrap { max-width: 1200px; margin: 0 auto; padding: 60px 32px 100px; }
  .admin-header-bar {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 36px; padding-bottom: 24px; border-bottom: 1px solid var(--border);
  }
  .admin-brand { font-family: var(--font-display); font-size: 28px; font-weight: 900; color: var(--accent); letter-spacing: 0.05em; }
  .admin-brand-sub { font-size: 13px; color: var(--text-m); margin-top: 4px; }
  .admin-stats-row { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 28px; }
  .admin-stat-card { background: var(--card-1); border: 1px solid var(--border); border-radius: var(--radius); padding: 28px 32px; }
  .admin-stat-num { font-family: var(--font-display); font-size: 64px; font-weight: 900; color: var(--accent); line-height: 1; }
  .admin-stat-label { font-size: 12px; color: var(--text-m); font-weight: 700; text-transform: uppercase; letter-spacing: 0.09em; margin-top: 10px; }
  .admin-actions-row { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 40px; }
  .admin-reset-btn {
    background: transparent; border: 1px solid rgba(255,200,50,0.35);
    color: rgba(255,200,50,0.8); padding: 8px 18px; border-radius: var(--radius-full);
    font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s;
  }
  .admin-csv-btn {
    background: rgba(170,255,69,0.1); border: 1px solid rgba(170,255,69,0.3);
    color: var(--accent); padding: 8px 18px; border-radius: var(--radius-full);
    font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s;
  }
  .admin-clear-btn {
    background: transparent; border: 1px solid rgba(255,80,80,0.3);
    color: rgba(255,80,80,0.7); padding: 6px 16px; border-radius: var(--radius-full);
    font-size: 12px; font-weight: 600; cursor: pointer;
  }
  .admin-section-title {
    font-family: var(--font-display); font-size: 18px; font-weight: 700;
    color: var(--accent); margin: 0 0 16px;
    display: flex; align-items: center; gap: 12px;
  }
  .admin-count-badge {
    background: rgba(170,255,69,0.1); border: 1px solid rgba(170,255,69,0.3);
    padding: 4px 14px; border-radius: var(--radius-full);
    font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent);
  }
  .admin-table-wrap { overflow-x: auto; border-radius: var(--radius); border: 1px solid var(--border); }
  .admin-table { width: 100%; border-collapse: collapse; font-size: 13px; }
  .admin-table th {
    background: var(--card-2); color: var(--accent); font-weight: 800;
    letter-spacing: 0.1em; text-transform: uppercase; font-size: 10px;
    padding: 14px 16px; text-align: left; border-bottom: 1px solid var(--border); white-space: nowrap;
  }
  .admin-table td {
    padding: 14px 16px; color: var(--text-b);
    border-bottom: 1px solid rgba(42,42,42,0.5); vertical-align: top;
    max-width: 200px; word-break: break-word;
  }
  .admin-table tr:last-child td { border-bottom: none; }
  .admin-empty { text-align: center; padding: 56px; color: var(--text-m); font-size: 15px; }
  .admin-no-video { font-size: 11px; color: var(--text-m); font-style: italic; }
  .admin-dl-btn {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 4px 12px; background: rgba(170,255,69,0.1);
    border: 1px solid rgba(170,255,69,0.3); border-radius: var(--radius-full);
    font-size: 11px; font-weight: 700; color: var(--accent); cursor: pointer; white-space: nowrap;
    transition: all 0.2s ease; font-family: var(--font-body);
  }

  .hero-counter-pill {
    display: inline-flex; align-items: center; gap: 9px;
    margin-top: 20px;
    background: rgba(170,255,69,0.06); border: 1px solid rgba(170,255,69,0.18);
    padding: 8px 18px; border-radius: var(--radius-full);
    font-size: 13px; font-weight: 600; color: var(--text-b);
  }
  .hero-counter-dot {
    flex-shrink: 0; width: 8px; height: 8px; border-radius: 50%;
    background: var(--accent); box-shadow: 0 0 7px var(--accent);
    animation: hcDotPulse 2s ease-in-out infinite;
  }
  @keyframes hcDotPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.75); }
  }
  .hero-counter-num { display: inline-block; }
  @keyframes hcBump {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.4); color: var(--accent); }
    100% { transform: scale(1); }
  }
  .hc-bump { animation: hcBump 0.22s ease; }

  .modal-overlay {
    display: none; position: fixed; inset: 0; z-index: 2000;
    background: rgba(0,0,0,0.75); backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    align-items: center; justify-content: center; padding: 24px;
  }
  .modal-overlay.open { display: flex; }
  .modal-box {
    background: var(--card-2); border: 1px solid var(--border);
    border-radius: 18px; padding: 44px 40px; width: 100%; max-width: 480px;
    position: relative;
  }
  .modal-close {
    position: absolute; top: 18px; right: 20px;
    background: none; border: none; color: var(--text-m); font-size: 22px;
    cursor: pointer; line-height: 1; transition: color 0.2s ease; padding: 4px;
  }
  .modal-close:hover { color: var(--text-h); }
  .modal-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--accent); margin-bottom: 12px; font-family: var(--font-body);
  }
  .modal-heading { font-size: 26px; font-weight: 700; color: var(--text-h); margin-bottom: 10px; }
  .modal-sub { font-size: 14px; color: var(--text-b); line-height: 1.55; margin-bottom: 32px; }
  .modal-success { display: none; text-align: center; padding: 16px 0; }
  .modal-success.show { display: block; }
  .modal-success-icon {
    width: 60px; height: 60px; background: rgba(170,255,69,0.1);
    border: 2px solid var(--accent); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 18px; font-size: 26px; color: var(--accent);
  }
  .modal-success-heading { font-size: 22px; font-weight: 700; color: var(--text-h); margin-bottom: 10px; }
  .modal-success-body { font-size: 14px; color: var(--text-b); line-height: 1.6; }

  @media (max-width: 1024px) {
    .hero-inner { grid-template-columns: 1fr; gap: 56px; }
    .hero-right { order: -1; }
    .droptest-card { transform: rotate(0deg); max-width: 440px; }
    .steps-grid, .features-grid, .pricing-grid { grid-template-columns: 1fr; max-width: 500px; margin-left: auto; margin-right: auto; }
    .footer-inner { grid-template-columns: 1fr; text-align: center; }
    .footer-right { text-align: center; }
  }
  @media (max-width: 768px) {
    .nav-links { display: none; }
    .nav-mobile-cta { display: inline-block !important; }
    .hero-h1 { font-size: 52px; }
    .hero-h2-txt { font-size: 30px; }
    .hero-sub { font-size: 16px; }
    .form-shell { padding: 28px 20px; }
    .form-row { grid-template-columns: 1fr; }
    #how-it-works, #features, #drop-test, #pricing { padding: 90px 0; }
    .steps-grid, .features-grid, .pricing-grid { max-width: 100%; }
  }
  @media (max-width: 480px) {
    .container { padding: 0 18px; }
    .hero-h1 { font-size: 44px; }
    .stat-pills { flex-direction: column; gap: 8px; }
    .features-grid { grid-template-columns: 1fr; }
  }
`

export default function LandingPage() {
  const [creatorsCount, setCreatorsCount] = useState(33)
  const [videosCount, setVideosCount] = useState(12)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [successEmail, setSuccessEmail] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [waitlistOpen, setWaitlistOpen] = useState(false)
  const [waitlistSuccess, setWaitlistSuccess] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const sessionVideosRef = useRef<Record<string, File>>({})

  useEffect(() => {
    const SEEDS: Record<string, number> = { creators: 33, videos: 12 }
    function getCounter(key: string) {
      const v = parseInt(localStorage.getItem('naborhood_cnt_' + key) || '')
      return isNaN(v) ? SEEDS[key] : v
    }
    setCreatorsCount(getCounter('creators'))
    setVideosCount(getCounter('videos'))

    const params = new URLSearchParams(window.location.search)
    if (params.get('admin') === 'true') {
      const panel = document.getElementById('admin-panel')
      if (panel) {
        panel.classList.add('show')
        document.querySelectorAll('body > *:not(#admin-panel):not(script)').forEach((el) => {
          ;(el as HTMLElement).style.display = 'none'
        })
        const statCreators = document.getElementById('admin-stat-creators')
        const statVideos = document.getElementById('admin-stat-videos')
        if (statCreators) statCreators.textContent = String(getCounter('creators'))
        if (statVideos) statVideos.textContent = String(getCounter('videos'))
        renderAdminTableInEffect()
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const handler = () => nav.classList.toggle('scrolled', window.scrollY > 30)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setWaitlistOpen(false) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = waitlistOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [waitlistOpen])

  function getCounter(key: string) {
    const SEEDS: Record<string, number> = { creators: 33, videos: 12 }
    const v = parseInt(localStorage.getItem('naborhood_cnt_' + key) || '')
    return isNaN(v) ? SEEDS[key] : v
  }

  function setCounter(key: string, val: number) {
    localStorage.setItem('naborhood_cnt_' + key, String(val))
  }

  function bumpCounterEl(elId: string) {
    const el = document.getElementById(elId)
    if (!el) return
    el.classList.remove('hc-bump')
    void el.offsetWidth
    el.classList.add('hc-bump')
    el.addEventListener('animationend', () => el.classList.remove('hc-bump'), { once: true })
  }

  function showFieldError(fieldId: string) {
    const field = document.getElementById(fieldId) as HTMLInputElement | null
    if (!field) return
    field.style.borderColor = '#FF5555'
    field.focus()
    setTimeout(() => { field.style.borderColor = '' }, 2000)
    field.style.animation = 'none'
    void field.offsetHeight
    field.style.animation = 'shake 0.3s ease'
  }

  function escHtml(str: string | null | undefined) {
    if (!str) return '—'
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  }

  function fmtDate(iso: string | null | undefined) {
    if (!iso) return '—'
    try {
      const d = new Date(iso)
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    } catch { return iso }
  }

  function renderAdminTableInEffect() {
    const all = JSON.parse(localStorage.getItem('naborhood_submissions') || '[]')
    const countBadge = document.getElementById('admin-count')
    const tbody = document.getElementById('admin-tbody')
    const waitlist = JSON.parse(localStorage.getItem('naborhood_waitlist') || '[]')
    const wlSection = document.getElementById('admin-waitlist-section')
    const wlTbody = document.getElementById('admin-waitlist-tbody')
    const wlCount = document.getElementById('admin-waitlist-count')
    if (wlSection) wlSection.style.display = 'block'
    if (wlCount) wlCount.textContent = waitlist.length + ' signup' + (waitlist.length !== 1 ? 's' : '')
    if (wlTbody) {
      wlTbody.innerHTML = waitlist.length === 0
        ? '<tr><td colspan="4" class="admin-empty">No waitlist signups yet.</td></tr>'
        : [...waitlist].reverse().map((w: { name: string; email: string; joinedAt: string }, i: number, arr: unknown[]) =>
            `<tr><td style="color:var(--text-m);font-size:11px;">${arr.length - i}</td><td style="font-weight:600;color:var(--text-h);">${escHtml(w.name)}</td><td>${escHtml(w.email)}</td><td style="white-space:nowrap;">${fmtDate(w.joinedAt)}</td></tr>`
          ).join('')
    }
    if (countBadge) countBadge.textContent = all.length + ' submission' + (all.length !== 1 ? 's' : '')
    if (!tbody) return
    if (all.length === 0) {
      tbody.innerHTML = '<tr><td colspan="10" class="admin-empty">No submissions yet.</td></tr>'
      return
    }
    tbody.innerHTML = [...all].reverse().map((s: Record<string, string>, i: number, arr: unknown[]) =>
      `<tr>
        <td style="color:var(--text-m);font-size:11px;">${arr.length - i}</td>
        <td style="font-weight:600;color:var(--text-h);">${escHtml(s.name)}</td>
        <td>${escHtml(s.email)}</td>
        <td>${escHtml(s.handles)}</td>
        <td>${escHtml(s.platform)}</td>
        <td>${escHtml(s.creatorType)}</td>
        <td>${escHtml(s.challenge)}</td>
        <td>${escHtml(s.videoFilename)}</td>
        <td style="white-space:nowrap;">${fmtDate(s.submittedAt)}</td>
        <td>${sessionVideosRef.current[s.id] ? `<button class="admin-dl-btn">↓ Download</button>` : `<span class="admin-no-video">Auto-downloaded on submit</span>`}</td>
      </tr>`
    ).join('')
  }

  function handleDropTestSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.querySelector('#field-name') as HTMLInputElement).value.trim()
    const email = (form.querySelector('#field-email') as HTMLInputElement).value.trim()
    const handles = (form.querySelector('#field-handles') as HTMLInputElement).value.trim()
    const platform = (form.querySelector('#field-platform') as HTMLSelectElement).value
    const type = (form.querySelector('#field-type') as HTMLSelectElement).value
    const challenge = (form.querySelector('#field-challenge') as HTMLTextAreaElement).value.trim()

    if (!name) { showFieldError('field-name'); return }
    if (!email || !email.includes('@')) { showFieldError('field-email'); return }
    if (!platform) { showFieldError('field-platform'); return }
    if (!type) { showFieldError('field-type'); return }

    const submission = {
      id: Date.now().toString(), name, email, handles, platform,
      creatorType: type, challenge,
      videoFilename: uploadedFile ? uploadedFile.name : null,
      submittedAt: new Date().toISOString(),
    }

    const all = JSON.parse(localStorage.getItem('naborhood_submissions') || '[]')
    all.push(submission)
    localStorage.setItem('naborhood_submissions', JSON.stringify(all))

    const seenEmails = JSON.parse(localStorage.getItem('naborhood_seen_emails') || '[]')
    if (!seenEmails.includes(email)) {
      seenEmails.push(email)
      localStorage.setItem('naborhood_seen_emails', JSON.stringify(seenEmails))
      const newCreators = getCounter('creators') + 1
      setCounter('creators', newCreators)
      setCreatorsCount(newCreators)
      bumpCounterEl('hero-creators-count')
    }

    if (uploadedFile) {
      const newVideos = getCounter('videos') + 1
      setCounter('videos', newVideos)
      setVideosCount(newVideos)
      bumpCounterEl('hero-videos-count')
      sessionVideosRef.current[submission.id] = uploadedFile
      const url = URL.createObjectURL(uploadedFile)
      const a = document.createElement('a')
      a.href = url; a.download = 'droptest_' + submission.id + '_' + uploadedFile.name
      document.body.appendChild(a); a.click(); document.body.removeChild(a)
      setTimeout(() => URL.revokeObjectURL(url), 8000)
    }

    setSuccessEmail(email)
    setFormSubmitted(true)
    setTimeout(() => {
      const sc = document.getElementById('success-card')
      if (sc) sc.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)
  }

  function handleWaitlistSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.querySelector('#wl-name') as HTMLInputElement).value.trim()
    const email = (form.querySelector('#wl-email') as HTMLInputElement).value.trim()
    if (!name) {
      const el = document.getElementById('wl-name') as HTMLInputElement
      el.style.borderColor = '#FF5555'; el.focus(); setTimeout(() => { el.style.borderColor = '' }, 2000); return
    }
    if (!email || !email.includes('@')) {
      const el = document.getElementById('wl-email') as HTMLInputElement
      el.style.borderColor = '#FF5555'; el.focus(); setTimeout(() => { el.style.borderColor = '' }, 2000); return
    }
    const entry = { name, email, joinedAt: new Date().toISOString() }
    const waitlist = JSON.parse(localStorage.getItem('naborhood_waitlist') || '[]')
    waitlist.push(entry)
    localStorage.setItem('naborhood_waitlist', JSON.stringify(waitlist))
    setWaitlistSuccess(true)
  }

  function adminResetCounters() {
    if (!confirm('Reset counters to seeds (33 creators / 12 videos)?')) return
    setCounter('creators', 33); setCounter('videos', 12)
    setCreatorsCount(33); setVideosCount(12)
    renderAdminTableInEffect()
  }

  function adminExportCSV() {
    const all = JSON.parse(localStorage.getItem('naborhood_submissions') || '[]')
    if (all.length === 0) { alert('No submissions to export.'); return }
    const headers = ['#', 'Name', 'Email', 'Handles', 'Platform', 'Creator Type', 'Challenge', 'Video Filename', 'Submitted At']
    const rows = [...all].reverse().map((s: Record<string, string>, i: number) =>
      [i + 1, s.name, s.email, s.handles || '', s.platform, s.creatorType, s.challenge || '', s.videoFilename || '', s.submittedAt]
        .map((v) => '"' + String(v || '').replace(/"/g, '""') + '"').join(',')
    )
    const csv = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'naborhood_submissions_' + new Date().toISOString().slice(0, 10) + '.csv'
    document.body.appendChild(a); a.click(); document.body.removeChild(a)
    setTimeout(() => URL.revokeObjectURL(url), 5000)
  }

  function clearSubmissions() {
    if (!confirm('Delete all submission data? This cannot be undone.')) return
    localStorage.removeItem('naborhood_submissions')
    localStorage.removeItem('naborhood_seen_emails')
    renderAdminTableInEffect()
  }

  const tickerItems = ['Drop Test', 'Hood Map', 'Hood Scan', 'Content DNA', 'Trend Clusters', 'Gap Analysis', 'Drop Test Brief', 'Strategy Brief', 'Neighborhood Fit']

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: LANDING_CSS }} />

      {/* NAV */}
      <nav id="main-nav" ref={navRef}>
        <div className="container">
          <div className="nav-inner">
            <a href="#hero" className="nav-wordmark">
              <span className="wm-pulse"></span>NABORH<span className="wm-o">O<span className="wm-dot"></span></span><span className="wm-o">O<span className="wm-dot"></span></span>D
            </a>
            <div className="nav-links">
              <a href="#how-it-works" className="nav-link">How it works</a>
              <Link href="/app" className="nav-open-app">Open App →</Link>
              <a href="#drop-test" className="nav-cta">Run your free Drop Test ↓</a>
            </div>
            <a href="#drop-test" className="nav-mobile-cta" style={{ display: 'none' }}>Free Drop Test ↓</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div className="hero-mesh"></div>
        <div className="hero-glow-right"></div>
        <div className="container">
          <div className="hero-inner">
            <div className="hero-left">
              <div className="eyebrow hero-eyebrow">Now in Private Beta</div>
              <h1 className="hero-h1 hero-heading">Hey, <span style={{ color: 'var(--accent)' }}>Neighbor!</span></h1>
              <h2 className="hero-h2 hero-h2-txt">
                Your Content Isn&apos;t &ldquo;Bad&rdquo;…<br />
                <span className="hero-h2-invisible">It&apos;s Just Invisible.</span>
              </h2>
              <p className="hero-sub hero-subtext">
                Naborhood&apos;s AI-powered Drop Test feature analyzes your video against what&apos;s actually working, what&apos;s not and tells you how to optimize it for discovery.
              </p>
              <div className="stat-pills hero-pills">
                <span className="stat-pill"><span className="stat-pill-dot"></span>Free first Drop Test</span>
                <span className="stat-pill"><span className="stat-pill-dot"></span>Results in 60 mins</span>
              </div>
              <div className="hero-cta-wrap" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                <a href="#drop-test" className="btn btn-primary" style={{ fontSize: '16px', padding: '16px 34px' }}>Run your free Drop Test ↓</a>
                <button onClick={() => setWaitlistOpen(true)} className="btn btn-outline" style={{ fontSize: '16px', padding: '16px 34px' }}>Join the waitlist →</button>
              </div>
              <p className="hero-fine">Sign up takes 30 seconds. No card required.</p>
              <div className="hero-counter-pill">
                <span className="hero-counter-dot"></span>
                <span className="hero-counter-num" id="hero-creators-count">{creatorsCount}</span>
                {' '}creators in the naborhood &nbsp;·&nbsp;{' '}
                <span className="hero-counter-num" id="hero-videos-count">{videosCount}</span>
                {' '}videos analyzed
              </div>
            </div>
            <div className="hero-right">
              <div className="droptest-card hero-card">
                <div className="card-top-row">
                  <div>
                    <div className="card-label-green">DROP TEST BRIEF</div>
                    <div className="card-meta-gray">@creativename · analyzed just now</div>
                  </div>
                </div>
                <div className="card-fit-block">
                  <div className="fit-top-row">
                    <span className="fit-label">Discovery Score</span>
                    <span className="fit-pct">78%</span>
                  </div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: '78%' }}></div></div>
                  <div className="fit-caption">Strong discovery potential in your cluster</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                  <span className="card-deo-badge">DEO 82</span>
                  <span style={{ fontSize: '10px', color: 'var(--text-m)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Discovery Engine Optimization Score</span>
                </div>
                <div className="card-divider"></div>
                <div className="card-block">
                  <div className="card-block-title">Why this video is being missed</div>
                  <div className="card-block-body">Your format and visual style are strong. But two elements are working against discovery in your cluster right now.</div>
                  <div className="tag-pills">
                    <span className="tag-pill tag-pill-amber">⚡ Audio layer missing</span>
                    <span className="tag-pill tag-pill-amber">⚡ Caption not optimized</span>
                  </div>
                </div>
                <div className="card-divider"></div>
                <div className="card-block" style={{ marginBottom: '10px' }}>
                  <div className="card-block-title">What to fix before you post</div>
                  <div className="tag-pills">
                    <span className="tag-pill">✓ Add ambient room tone under voiceover</span>
                    <span className="tag-pill">✓ Open caption with a question not a statement</span>
                  </div>
                </div>
                <div style={{ fontSize: '9px', color: 'var(--text-m)', lineHeight: 1.5, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px', marginTop: '4px' }}>
                  Based on what&apos;s performing in your cluster right now
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div id="ticker">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((text, i) => (
            <div className="ticker-item" key={i}>
              <span className="ticker-text">{text}</span><span className="ticker-diamond">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="how-it-works">
        <div className="container">
          <div className="hiw-benefit-line reveal">
            <span className="hiw-benefit-txt">See how your content actually compares to top-performing videos</span>
            <span className="hiw-bullet"> • </span>
            <span className="hiw-benefit-txt">Get clear, actionable fixes before you post</span>
            <span className="hiw-bullet"> • </span>
            <span className="hiw-benefit-txt">Strategic recommendation. No guesswork.</span>
          </div>
          <div className="reveal">
            <div className="section-eyebrow">The process</div>
            <h2 className="section-heading">Three steps.<br />One brief. Zero guessing.</h2>
          </div>
          <div className="steps-grid">
            <div className="step-card reveal reveal-d1">
              <div className="step-top-row">
                <span className="step-number">01</span>
                <div className="step-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
              </div>
              <div className="step-title">Sign up free</div>
              <p className="step-body">Create your account in 30 seconds. No card required. Your first Drop Test is on us.</p>
            </div>
            <div className="step-card reveal reveal-d2">
              <div className="step-top-row">
                <span className="step-number">02</span>
                <div className="step-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                  </svg>
                </div>
              </div>
              <div className="step-title">Upload your video</div>
              <p className="step-body">Drop any video you&apos;re about to post. TikTok, Instagram Reels, YouTube Shorts. Any format, any niche.</p>
            </div>
            <div className="step-card reveal reveal-d3">
              <div className="step-top-row">
                <span className="step-number">03</span>
                <div className="step-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/>
                  </svg>
                </div>
              </div>
              <div className="step-title">Get your brief</div>
              <p className="step-body">Within 60 mins, your Drop Test Brief lands in your inbox — format match, visual style, neighborhood fit, hook analysis, and a real reference from similar creators.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features">
        <div className="container">
          <div className="features-header reveal">
            <div className="section-eyebrow">The full platform</div>
            <h2 className="section-heading">Everything in your neighborhood.</h2>
            <p className="section-subheading">Drop Test is just the beginning.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card reveal reveal-d1">
              <span className="coming-soon-badge">Coming Soon</span>
              <div className="feature-card-info">
                <div className="feature-card-label">Hood Map</div>
                <p className="feature-card-desc">See your exact position in your content neighborhood. Who&apos;s adjacent, who&apos;s in your cluster, and where the unclaimed territory is.</p>
              </div>
              <div className="feature-card-ui">
                <div className="hood-map-ui">
                  <svg className="hood-map-svg" viewBox="0 0 300 225" xmlns="http://www.w3.org/2000/svg">
                    <line x1="150" y1="112" x2="54" y2="63" stroke="#2A2A2A" strokeWidth="1" strokeDasharray="4 3"/>
                    <line x1="150" y1="112" x2="216" y2="45" stroke="#2A2A2A" strokeWidth="1" strokeDasharray="4 3"/>
                    <line x1="150" y1="112" x2="246" y2="153" stroke="#2A2A2A" strokeWidth="1" strokeDasharray="4 3"/>
                    <line x1="150" y1="112" x2="78" y2="167" stroke="#2A2A2A" strokeWidth="1" strokeDasharray="4 3"/>
                    <line x1="150" y1="112" x2="168" y2="22" stroke="#AAFF45" strokeWidth="1" strokeDasharray="3 4" opacity="0.4"/>
                  </svg>
                  <div className="map-node node-you">@you</div>
                  <div className="map-node node-sm node-n1">@tunde</div>
                  <div className="map-node node-sm node-n2">@vibez</div>
                  <div className="map-node node-sm node-n3">@adeola</div>
                  <div className="map-node node-sm node-n4">@lowkey</div>
                  <div className="map-node node-sm node-n5" style={{ width: '28px', height: '28px', background: 'rgba(170,255,69,0.1)', borderColor: 'rgba(170,255,69,0.3)', color: 'var(--accent)' }}>@—</div>
                  <div className="unclaimed-zone">Unclaimed zone +240% growth</div>
                  <div className="map-zoom"><div className="zoom-btn">+</div><div className="zoom-btn">−</div></div>
                </div>
              </div>
            </div>
            <div className="feature-card reveal reveal-d2">
              <span className="coming-soon-badge">Coming Soon</span>
              <div className="feature-card-info">
                <div className="feature-card-label">Hood Scan</div>
                <p className="feature-card-desc">Real-time monitoring of your neighborhood. New entries, rising formats, and first-mover opportunities — delivered on your schedule.</p>
              </div>
              <div className="feature-card-ui">
                <div className="scan-list">
                  <div className="scan-item"><span className="scan-badge badge-blue">NEW ENTRY</span><span className="scan-text">@newcreator entered your cluster</span><span className="scan-time">2m ago</span></div>
                  <div className="scan-item"><span className="scan-badge badge-green">RISING</span><span className="scan-text">Acoustic format up +180% this week</span><span className="scan-time">1h ago</span></div>
                  <div className="scan-item"><span className="scan-badge badge-amber">OPPORTUNITY</span><span className="scan-text">Unclaimed format — window is open</span><span className="scan-time">4h ago</span></div>
                  <div className="scan-item" style={{ opacity: 0.45 }}><span className="scan-badge badge-blue">NEW ENTRY</span><span className="scan-text">@creator_ife entered your cluster</span><span className="scan-time">6h ago</span></div>
                </div>
              </div>
            </div>
            <div className="feature-card reveal reveal-d3">
              <span className="coming-soon-badge">Coming Soon</span>
              <div className="feature-card-info">
                <div className="feature-card-label">Content DNA</div>
                <p className="feature-card-desc">The full fingerprint of any account. Visual style, audio pattern, caption structure, emotional tone — extracted in seconds.</p>
              </div>
              <div className="feature-card-ui">
                <div className="dna-grid">
                  <div className="dna-cell"><div className="dna-cell-label">Visual Style</div><div className="dna-cell-value">Warm, intimate close-ups</div></div>
                  <div className="dna-cell"><div className="dna-cell-label">Editing Pattern</div><div className="dna-cell-value">Slow cuts, 3–8s holds</div></div>
                  <div className="dna-cell"><div className="dna-cell-label">Audio Pattern</div><div className="dna-cell-value">Lo-fi Afrobeats</div></div>
                  <div className="dna-cell"><div className="dna-cell-label">Caption Structure</div><div className="dna-cell-value">Hook + open question</div></div>
                  <div className="dna-cell"><div className="dna-cell-label">Emotional Tone</div><div className="dna-cell-value">Vulnerable, aspirational</div></div>
                  <div className="dna-cell" style={{ borderColor: 'rgba(170,255,69,0.2)' }}><div className="dna-cell-label">Niche</div><div className="dna-cell-value" style={{ color: 'var(--accent)' }}>Indie Afrobeats — emerging</div></div>
                </div>
              </div>
            </div>
          </div>
          <div className="reveal" style={{ textAlign: 'center', marginTop: '52px' }}>
            <p style={{ fontSize: '15px', color: 'var(--text-b)', marginBottom: '20px' }}>These features are coming soon. Get early access when they drop.</p>
            <button onClick={() => setWaitlistOpen(true)} className="btn btn-outline" style={{ fontSize: '15px', padding: '14px 32px' }}>Join the waitlist →</button>
          </div>
        </div>
      </section>

      {/* DROP TEST FORM */}
      <section id="drop-test">
        <div className="drop-test-inner container">
          <div className="drop-test-header reveal">
            <div className="section-eyebrow">Drop Test — Free</div>
            <h2 className="section-heading">Your next post deserves to perform.</h2>
            <p className="section-subheading">Find out what to tweak and how.</p>
          </div>
          <div className="form-shell reveal reveal-d1">
            <div id="form-visible" style={{ display: formSubmitted ? 'none' : 'block' }}>
              <form id="droptest-form" noValidate onSubmit={handleDropTestSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="field-name">Your name</label>
                    <input type="text" id="field-name" className="form-input" placeholder="Your full name" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="field-email">Email address</label>
                    <input type="email" id="field-email" className="form-input" placeholder="you@email.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="field-handles">Your social media handles</label>
                  <p className="form-sublabel">Add your handles for the platforms you post on e.g. @yourname on TikTok, @yourname on Instagram</p>
                  <input type="text" id="field-handles" className="form-input" placeholder="@yourname on TikTok, @yourname on Instagram..." />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="field-platform">Platform for this video</label>
                    <select id="field-platform" className="form-select" required defaultValue="">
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
                    <select id="field-type" className="form-select" required defaultValue="">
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
                  <textarea id="field-challenge" className="form-textarea" rows={3} placeholder="Tell us what's been frustrating you about your content…"></textarea>
                </div>
                <div className="form-group">
                  <label className="form-label">Upload your video</label>
                  <div
                    className={`upload-zone${uploadedFile ? ' has-file' : ''}${isDragOver ? ' dragover' : ''}`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                  >
                    <input type="file" id="video-file" accept="video/mp4,video/mov,video/quicktime,video/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) setUploadedFile(f) }} />
                    <div className="upload-default-content">
                      <div className="upload-icon-wrap">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
                          <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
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
                <button type="submit" className="btn-submit">Submit my Drop Test ↓</button>
              </form>
            </div>
            <div className={`success-card${formSubmitted ? ' show' : ''}`} id="success-card">
              <div className="success-check-circle">✓</div>
              <h3 className="success-heading">You&apos;re in the naborhood.</h3>
              <p className="success-body">Your Drop Test is being processed. Your brief lands in your inbox within 60 minutes — usually faster. Keep an eye on <strong style={{ color: 'var(--accent)' }}>{successEmail}</strong></p>
              <p className="success-fine">We&apos;ll be in touch with your brief soon. Big things are coming to the naborhood.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing">
        <div className="container">
          <div className="pricing-header reveal">
            <div className="section-eyebrow">Pricing</div>
            <h2 className="section-heading">Start free.<br />Go deeper when you&apos;re ready.</h2>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card reveal reveal-d1">
              <div className="pricing-plan-name">First Drop</div>
              <div className="pricing-price">Free</div>
              <div className="pricing-price-sub">No card required</div>
              <div className="pricing-divider"></div>
              <ul className="pricing-feats">
                <li>1 Drop Test</li><li>Full Drop Test Brief</li><li>Format match + reference</li><li>Hook analysis</li><li>Recommendation</li>
              </ul>
              <a href="#drop-test" className="pricing-cta-btn pricing-cta-outline">Start free →</a>
            </div>
            <div className="pricing-card featured reveal reveal-d2">
              <div className="pricing-badge-pill">Most Flexible</div>
              <div className="pricing-plan-name">Want more?</div>
              <div className="pricing-price" style={{ fontSize: '30px', lineHeight: 1.15 }}>Refer to unlock</div>
              <div className="pricing-price-sub">Share your link · get more drops free</div>
              <div className="pricing-divider"></div>
              <ul className="pricing-feats">
                <li>+1 drop per referral</li><li>No payment needed</li><li>Unique referral link</li><li>Unlimited stacking</li><li>Tracks in real time</li>
              </ul>
              <a href="#drop-test" className="pricing-cta-btn pricing-cta-filled">Get more drops →</a>
            </div>
            <div className="pricing-card reveal reveal-d3">
              <div className="pricing-plan-name">Neighborhood+</div>
              <div className="pricing-price" style={{ fontSize: '30px', lineHeight: 1.15 }}>Coming soon</div>
              <div className="pricing-price-sub">Everything included</div>
              <div className="pricing-divider"></div>
              <ul className="pricing-feats">
                <li>Unlimited Drop Tests</li><li>Hood Map access</li><li>Hood Scan alerts</li><li>Content DNA analysis</li><li>Strategy Brief</li>
              </ul>
              <button onClick={() => { const el = document.getElementById('drop-test'); if (el) el.scrollIntoView({ behavior: 'smooth' }) }} className="pricing-cta-btn pricing-cta-outline">Join the waitlist →</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-inner">
            <div className="footer-left">
              <div className="footer-wordmark"><span className="wm-pulse"></span>NABORH<span className="wm-o">O<span className="wm-dot"></span></span><span className="wm-o">O<span className="wm-dot"></span></span>D</div>
              <div className="footer-tagline">Content that knows where it lives.</div>
            </div>
            <div className="footer-center">
              <a href="#drop-test" className="footer-link">Run your free Drop Test ↑</a>
            </div>
            <div className="footer-right">
              <div className="footer-meta">MVP Preview · 2026</div>
            </div>
          </div>
        </div>
      </footer>

      {/* ADMIN PANEL */}
      <div id="admin-panel">
        <div className="admin-fullpage-wrap">
          <div className="admin-header-bar">
            <div>
              <div className="admin-brand">NABORHOOD</div>
              <div className="admin-brand-sub">thenaborhood.app · Admin Panel</div>
            </div>
          </div>
          <div className="admin-stats-row">
            <div className="admin-stat-card"><div className="admin-stat-num" id="admin-stat-creators">33</div><div className="admin-stat-label">Creators in the naborhood</div></div>
            <div className="admin-stat-card"><div className="admin-stat-num" id="admin-stat-videos">12</div><div className="admin-stat-label">Videos analyzed</div></div>
          </div>
          <div className="admin-actions-row">
            <button className="admin-reset-btn" onClick={adminResetCounters}>Reset counters to seeds (33 / 12)</button>
            <button className="admin-csv-btn" onClick={adminExportCSV}>Export CSV ↓</button>
            <button className="admin-clear-btn" onClick={clearSubmissions}>Clear all data</button>
          </div>
          <div className="admin-section-title">Drop Test Submissions <span className="admin-count-badge" id="admin-count">0 submissions</span></div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Handles</th><th>Platform</th><th>Creator Type</th><th>Challenge</th><th>Video</th><th>Submitted At</th><th>Download</th></tr></thead>
              <tbody id="admin-tbody"><tr><td colSpan={10} className="admin-empty">No submissions yet.</td></tr></tbody>
            </table>
          </div>
          <div id="admin-waitlist-section" style={{ display: 'none' }}>
            <div className="admin-section-title" style={{ marginTop: '52px' }}>Naborhood+ Waitlist <span className="admin-count-badge" id="admin-waitlist-count">0 signups</span></div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Joined At</th></tr></thead>
                <tbody id="admin-waitlist-tbody"><tr><td colSpan={4} className="admin-empty">No waitlist signups yet.</td></tr></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* WAITLIST MODAL */}
      <div
        className={`modal-overlay${waitlistOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal={true}
        aria-labelledby="modal-heading"
        onClick={(e) => { if (e.target === e.currentTarget) { setWaitlistOpen(false); setWaitlistSuccess(false) } }}
      >
        <div className="modal-box">
          <button className="modal-close" aria-label="Close" onClick={() => { setWaitlistOpen(false); setWaitlistSuccess(false) }}>✕</button>
          <div style={{ display: waitlistSuccess ? 'none' : 'block' }}>
            <div className="modal-eyebrow">Naborhood+</div>
            <h3 className="modal-heading" id="modal-heading">Join the waitlist</h3>
            <p className="modal-sub">Be first in line when the full platform drops — Hood Map, Hood Scan, Content DNA and unlimited Drop Tests.</p>
            <form noValidate onSubmit={handleWaitlistSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="wl-name">Your name</label>
                <input type="text" id="wl-name" className="form-input" placeholder="Your full name" required />
              </div>
              <div className="form-group" style={{ marginBottom: '28px' }}>
                <label className="form-label" htmlFor="wl-email">Email address</label>
                <input type="email" id="wl-email" className="form-input" placeholder="you@email.com" required />
              </div>
              <button type="submit" className="btn-submit" style={{ fontSize: '15px', padding: '15px' }}>Join the waitlist ↓</button>
            </form>
          </div>
          <div className={`modal-success${waitlistSuccess ? ' show' : ''}`}>
            <div className="modal-success-icon">✓</div>
            <div className="modal-success-heading">You&apos;re on the list.</div>
            <p className="modal-success-body">We&apos;ll reach out as soon as Naborhood+ opens up. Big things are coming to the naborhood.</p>
          </div>
        </div>
      </div>
    </>
  )

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('video/')) setUploadedFile(file)
  }
}
