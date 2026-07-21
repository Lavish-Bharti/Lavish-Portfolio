import React, { useState, useEffect, useRef } from "react";
import {
  personalInfo, stats, skills, experience, education,
  projects, certifications, achievements, services,
  testimonials, typingRoles,
} from "./data/portfolioData";
import "./index.css";

/* ─── SVG Icons (inline, no extra dep) ─────────────────────── */
const Icon = {
  Moon: () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  Sun:  () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  X:    () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Up:   () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>,
  Link: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  DL:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  GH:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
  LI:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  TW:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>,
  YT:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>,
  Mail: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Map:  () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Ph:   () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
  Chk:  () => <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
};

/* ─── Technology Icons (inline SVG) ─────────────────────────── */
const TechIcon = {
  React: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(0 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </svg>
  ),
  JS: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path d="M11.5 17.5c.6.9 1.5 1.5 2.7 1.5 1.4 0 2.3-.7 2.3-1.8 0-1.2-.9-1.6-2.5-2.2l-.9-.4c-2.4-1-3.5-2.2-3.5-4.5 0-2.6 2-4.5 5.2-4.5 2.3 0 3.8.8 4.7 2.4l-2.2 1.4c-.5-.9-1.2-1.4-2.4-1.4-1.2 0-2 .7-2 1.6 0 1.1.7 1.5 2.4 2.1l.9.4c2.7 1.1 3.7 2.3 3.7 4.7 0 3.1-2.4 4.7-5.7 4.7-2.9 0-4.7-1.1-5.7-2.9l2.2-1.1z" fill="#000" />
      <path d="M4.5 17.1l2.2-1.3c.4.8.8 1.4 1.7 1.4.9 0 1.5-.6 1.5-2.2V6h2.7v9.1c0 3.1-1.7 4.6-4.4 4.6-2.4 0-3.7-1.1-4.4-2.6z" fill="#000" />
    </svg>
  ),
  Tailwind: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" fill="#38BDF8" />
    </svg>
  ),
  HTML5: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M3 3l1.7 17.5L12 22.5l7.3-2L21 3H3zm14.7 4.7h-9l.2 2.6h8.6l-.6 6.7-4.9 1.4-4.9-1.4-.3-3.7h2.5l.1 1.9 2.6.7 2.6-.7.3-3h-8l-.7-7.4h11.8l-.3 2.5z" fill="#E34F26" />
    </svg>
  ),
  CSS3: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M3 3l1.7 17.5L12 22.5l7.3-2L21 3H3zm14.7 4.7h-9.3l.2 2.6h8.8l-.6 6.7-4.8 1.4-4.9-1.4-.3-3.7h2.5l.1 1.9 2.6.7 2.5-.7.3-3h-5.4l-.7-7.4h11.8l-.3 2.5z" fill="#1572B6" />
    </svg>
  ),
  Node: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 2l9 5.2v10.4L12 22.8l-9-5.2V7.2L12 2zm0 2.4L5 8v8l7 4 7-4V8l-7-3.6z" fill="#339933" />
      <path d="M12 6.5l4.5 2.6v5.2L12 16.9l-4.5-2.6V9.1L12 6.5z" fill="#5FA04E" />
    </svg>
  ),
  Express: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 7.5L12 4l6 3.5v7L12 18l-6-3.5v-7z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <text x="12" y="13.5" fontSize="8" fontWeight="bold" textAnchor="middle" fill="currentColor">ex</text>
    </svg>
  ),
  MongoDB: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 1.5s-4.5 4.8-4.5 10.2c0 3.7 2.4 6.8 5.7 7.7.3.1.6.1.9 0 3.3-.9 5.7-4 5.7-7.7C19.8 6.3 12 1.5 12 1.5zm.6 17.5v-7.1c1.8.3 3.1 1.9 3.1 3.8 0 1.9-1.3 3.4-3.1 3.3zm-1.2 0c-1.8.1-3.1-1.4-3.1-3.3 0-1.9 1.3-3.5 3.1-3.8v7.1z" fill="#47A248" />
    </svg>
  ),
  RestApi: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F8EF7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="6" rx="2" />
      <rect x="2" y="14" width="20" height="6" rx="2" />
      <line x1="6" y1="7" x2="8" y2="7" />
      <line x1="6" y1="17" x2="8" y2="17" />
    </svg>
  ),
  JWT: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L4 5v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V5l-8-3z" fill="#FB015B" opacity="0.2" />
      <path d="M12 2L4 5v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V5l-8-3z" stroke="#FB015B" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="2" fill="#FB015B" />
      <path d="M12 13v3" stroke="#FB015B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  CRUD: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
  Cloudinary: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" fill="#3448C5" />
    </svg>
  ),
  Git: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M21.62 10.44l-8.06-8.06a2.4 2.4 0 00-3.39 0l-1.9 1.9 2.41 2.41a2.85 2.85 0 013.38 3.42l2.32 2.32a2.85 2.85 0 11-1.3 1.25l-2.07-2.07c-.4.15-.84.22-1.28.22a2.84 2.84 0 01-2.48-1.46L6.87 12.8v4.54a2.85 2.85 0 11-1.8-2.68V9.12a2.85 2.85 0 011.66-2.58L9.1 4.17l-1.9-1.9a2.4 2.4 0 00-3.39 0L.43 5.66a2.4 2.4 0 000 3.39l8.06 8.06a2.4 2.4 0 003.39 0l9.74-9.74a2.4 2.4 0 000-3.39z" fill="#F05032" />
    </svg>
  ),
  GitHub: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  Postman: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M13.5 2L3 13.5h7.5L9 22l12-12.5h-7.5L15 2z" fill="#FF6C37" />
    </svg>
  ),
  Java: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4.2 18.5s-1.1.8 1.4.9c3.1.2 7.7.2 10.9-.3 2.5-.4.5-1.2.5-1.2s-2 1.3-6.4 1.3c-4.4.1-6.4-.7-6.4-.7zm-1.1 2.7s-1 .9 1.6 1c3.5.2 8.7.2 12.4-.4 2.8-.5.6-1.3.6-1.3s-2.3 1.4-7.3 1.4c-5.1 0-7.3-0.7-7.3-0.7zm11.4-13.4s1.7 1.8-1.5 4.6c-2.6 2.2-6.1 3.4-8.7 1.1 0 0 2.2 1.1 4.7.7 3.2-.5 5.5-2.7 5.5-6.4zm-4-4.8s3.4 3.4-2.6 6.8c0 0 4.5-2 2.6-6.8zm-4.7 3s1.8 1.9-1.6 4.7c-2.7 2.2-6.3 3.5-9 1.2 0 0 2.3 1.1 4.9.7 3.3-.5 5.7-2.8 5.7-6.6z" fill="#E76F00" />
    </svg>
  ),
  DSA: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="3" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="18" r="3" />
      <line x1="10" y1="7.5" x2="7.5" y2="15.5" />
      <line x1="14" y1="7.5" x2="16.5" y2="15.5" />
    </svg>
  ),
};

/* ─── Utility: scroll to section ───────────────────────────── */
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/* ─── Typing animation hook ─────────────────────────────────── */
const useTyping = (words) => {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    let timeout;
    if (!deleting && charIdx < word.length) {
      timeout = setTimeout(() => setCharIdx(i => i + 1), 100);
    } else if (!deleting && charIdx === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(i => i - 1), 55);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx(i => (i + 1) % words.length);
    }
    setDisplay(word.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words]);

  return display;
};

/* ─── Reveal on scroll ──────────────────────────────────────── */
const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

/* ─── Animated counter ──────────────────────────────────────── */
const Counter = ({ end, suffix = "" }) => {
  const [val, setVal] = useState(0);
  const ref = useRef();
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const dur = 1800;
        const start = Date.now();
        const tick = () => {
          const p = Math.min((Date.now() - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setVal(Math.floor(ease * end));
          if (p < 1) requestAnimationFrame(tick);
          else setVal(end);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{val}{suffix}</span>;
};

/* ─── Skill bar ─────────────────────────────────────────────── */
const SkillBar = ({ name, pct, iconKey }) => {
  const ref = useRef();
  const filled = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !filled.current) {
        filled.current = true;
        const fill = e.target.querySelector(".skill-bar-fill");
        if (fill) fill.style.width = pct + "%";
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [pct]);

  const IconComponent = iconKey ? TechIcon[iconKey] : null;

  return (
    <div className="skill-bar-row" ref={ref}>
      <div className="skill-bar-top">
        <span className="skill-bar-name">
          {IconComponent && <span className="tech-logo-icon"><IconComponent /></span>}
          <span>{name}</span>
        </span>
        <span className="skill-bar-pct">{pct}%</span>
      </div>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ width: 0 }} />
      </div>
    </div>
  );
};

/* ─── Cursor ─────────────────────────────────────────────────── */
const Cursor = () => {
  const dotRef  = useRef();
  const ringRef = useRef();
  const rx = useRef(0), ry = useRef(0);

  useEffect(() => {
    let mx = 0, my = 0;
    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = mx + "px"; dotRef.current.style.top = my + "px"; }
    };
    const tick = () => {
      rx.current += (mx - rx.current) * 0.13;
      ry.current += (my - ry.current) * 0.13;
      if (ringRef.current) { ringRef.current.style.left = rx.current + "px"; ringRef.current.style.top = ry.current + "px"; }
      requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    requestAnimationFrame(tick);

    const hoverEls = document.querySelectorAll("button, a, [data-hover], .project-card, .service-card, .testimonial-card");
    const on  = () => { dotRef.current?.classList.add("hovered"); ringRef.current?.classList.add("hovered"); };
    const off = () => { dotRef.current?.classList.remove("hovered"); ringRef.current?.classList.remove("hovered"); };
    hoverEls.forEach(el => { el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off); });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div className="cursor-dot"  ref={dotRef}  />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
};

/* ─── Particles ─────────────────────────────────────────────── */
const Particles = () => {
  const colors = ["#4f8ef7", "#7c3aed", "#06b6d4", "rgba(79,142,247,0.5)"];
  return (
    <div className="particles">
      {Array.from({ length: 28 }).map((_, i) => {
        const size = Math.random() * 5 + 2;
        const left = Math.random() * 100;
        const dur  = Math.random() * 14 + 8;
        const del  = Math.random() * 12;
        const col  = colors[Math.floor(Math.random() * colors.length)];
        return (
          <div key={i} className="particle" style={{
            width: size, height: size, left: `${left}%`,
            background: col,
            animation: `particle-rise ${dur}s ${del}s linear infinite`,
            bottom: "-20px",
          }} />
        );
      })}
      <style>{`
        @keyframes particle-rise {
          0%   { transform: translateY(0) scale(0);   opacity: 0; }
          5%   { opacity: 0.7; }
          90%  { opacity: 0.3; }
          100% { transform: translateY(-100vh) scale(1); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

/* ─── Progress bar ──────────────────────────────────────────── */
const ProgressBar = () => {
  const ref = useRef();
  useEffect(() => {
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const pct = (scrollTop / (scrollHeight - clientHeight)) * 100;
      if (ref.current) ref.current.style.width = pct + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="progress-bar" ref={ref} />;
};

/* ─── Navbar ─────────────────────────────────────────────────── */
const NAV_IDS = ["hero", "about", "skills", "experience", "education", "projects", "certifications", "achievements", "services", "testimonials", "contact"];

const Navbar = ({ dark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const pos = window.scrollY + 100;
      for (let i = NAV_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_IDS[i]);
        if (el && el.offsetTop <= pos) { setActive(NAV_IDS[i]); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const labels = { hero:"Home", about:"About", skills:"Skills", experience:"Experience", education:"Education",
    projects:"Projects", certifications:"Certs", achievements:"Awards", services:"Services",
    testimonials:"Reviews", contact:"Contact" };
  const visibleLinks = ["hero","about","skills","experience","projects","contact"];

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => scrollTo("hero")}>{personalInfo.initials}.</div>
        <div className="nav-links">
          {visibleLinks.map(id => (
            <button key={id} className={`nav-link ${active === id ? "active" : ""}`} onClick={() => scrollTo(id)}>
              {labels[id]}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
            {dark ? <Icon.Moon /> : <Icon.Sun />}
          </button>
          <button className="btn-hire" onClick={() => scrollTo("contact")}>Hire Me</button>
          <div className="hamburger" onClick={() => setMobileOpen(true)}>
            <span /><span /><span />
          </div>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <button className="mobile-close" onClick={() => setMobileOpen(false)}><Icon.X /></button>
        {NAV_IDS.map(id => (
          <button key={id} className="nav-link" onClick={() => { scrollTo(id); setMobileOpen(false); }}>
            {labels[id]}
          </button>
        ))}
      </div>
    </>
  );
};

/* ─── Hero ───────────────────────────────────────────────────── */
const Hero = () => {
  const typed = useTyping(typingRoles);
  return (
    <section id="hero">
      <Particles />
      <div className="hero-grid">
        <div>
          <div className="hero-available">
            <span className="dot" />
            {personalInfo.available ? "Available for Work  •  Open to Opportunities" : "Currently Unavailable"}
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="grad-text">{personalInfo.name}</span> 👋
          </h1>
          <div className="hero-typing">
            <span>I'm a&nbsp;</span>
            <span className="typed">{typed}</span>
            <span className="cursor-blink">|</span>
          </div>
          <p className="hero-desc">{personalInfo.bio}</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => scrollTo("projects")}>
              View My Work&nbsp;<Icon.Link />
            </button>
            <a className="btn-outline" href={personalInfo.resumeUrl} download>
              Download CV&nbsp;<Icon.DL />
            </a>
          </div>
          <div className="hero-stats">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="stat-val"><Counter end={s.value} suffix={s.suffix} /></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar-wrap">
            <div className="avatar-ring">
              <div className="avatar-inner">
               <img src={personalInfo.profilePhoto} alt={personalInfo.name} />
                {/* {personalInfo.initials} */}
              </div>
            </div>
            <div className="float-card"><span>⚡</span> React Expert</div>
            <div className="float-card"><span>🚀</span> Full-Stack Dev</div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── About ──────────────────────────────────────────────────── */
const About = () => {
  const highlights = [
    { icon:"💻", title:"Clean Code",    sub:"SOLID principles & best practices" },
    { icon:"🎨", title:"UI/UX Focused", sub:"Pixel-perfect designs" },
    { icon:"🚀", title:"Performance",   sub:"Optimized for speed" },
    { icon:"🤝", title:"Team Player",   sub:"Agile & collaborative" },
  ];
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-img-wrap reveal-left">
            <div className="about-img">
              <img src={personalInfo.aboutPhoto} alt="About" />
            </div>
            <div className="about-badge">
              <div className="about-badge-num"></div>
              <div className="about-badge-lbl"></div>
            </div>
          </div>
          <div>
            <div className="reveal"><div className="section-tag">About Me</div></div>
            <h2 className="section-title reveal delay-1">
              Crafting Digital <span className="grad-text">Experiences</span>
            </h2>
            <p className="section-sub reveal delay-2" style={{margin:"0 0 28px", textAlign:"left"}}>{personalInfo.bio}</p>
            <div className="highlights-grid">
              {highlights.map((h, i) => (
                <div key={i} className={`highlight-card reveal delay-${i+1}`}>
                  <div className="hc-icon">{h.icon}</div>
                  <div className="hc-title">{h.title}</div>
                  <div className="hc-sub">{h.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── Skills ─────────────────────────────────────────────────── */
const Skills = () => (
  <section id="skills">
    <div className="container">
      <div className="section-center">
        <div className="reveal"><div className="section-tag">Skills</div></div>
        <h2 className="section-title reveal delay-1">My <span className="grad-text">Tech Stack</span></h2>
        <p className="section-sub reveal delay-2">Technologies I use to build robust, scalable applications</p>
      </div>
      <div className="skills-grid">
        {skills.map((cat, ci) => (
          <div key={ci} className={`skill-card reveal delay-${ci+1}`}>
            <div className="skill-card-head">
              <div className="skill-icon" style={{ background: cat.color }}>{cat.icon}</div>
              <div className="skill-cat-name">{cat.category}</div>
            </div>
            {cat.bars.map((bar, bi) => <SkillBar key={bi} name={bar.name} pct={bar.pct} iconKey={bar.iconKey} />)}
            <div className="skill-tags">
              {cat.tags.map((tag, ti) => <span key={ti} className="skill-tag">{tag}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Experience ─────────────────────────────────────────────── */
const Experience = () => (
  <section id="experience">
    <div className="container">
      <div className="reveal"><div className="section-tag">Experience</div></div>
      <h2 className="section-title reveal delay-1">Work <span className="grad-text">History</span></h2>
      <div className="timeline">
        {experience.map((exp, i) => (
          <div key={i} className={`timeline-item reveal delay-${i+1}`}>
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="tc-top">
                <div className="tc-role">{exp.role}</div>
                <div className="tc-period">{exp.period}</div>
              </div>
              <div className="tc-company">{exp.company} · {exp.type}</div>
              <div className="tc-desc">{exp.description}</div>
              <div className="tc-tags">{exp.tags.map((t,ti) => <span key={ti} className="tc-tag">{t}</span>)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Education ──────────────────────────────────────────────── */
const Education = () => (
  <section id="education">
    <div className="container">
      <div className="section-center">
        <div className="reveal"><div className="section-tag">Education</div></div>
        <h2 className="section-title reveal delay-1">Academic <span className="grad-text">Background</span></h2>
      </div>
      <div className="edu-grid">
        {education.map((edu, i) => (
          <div key={i} className={`edu-card reveal delay-${i+1}`}>
            <div className="edu-icon">{edu.icon}</div>
            <div className="edu-degree">{edu.degree}</div>
            <div className="edu-school">{edu.school}</div>
            <div className="edu-period">{edu.period}{edu.location ? ` · ${edu.location}` : ""}</div>
            <div className="edu-score">Score: <span>{edu.score}</span></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Projects ───────────────────────────────────────────────── */
const Projects = () => {
  const [filter, setFilter] = useState("all");
  const filters = ["all","fullstack","frontend","mobile","ai"];
  const filtered = filter === "all" ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects">
      <div className="container">
        <div className="reveal"><div className="section-tag">Projects</div></div>
        <h2 className="section-title reveal delay-1">Featured <span className="grad-text">Work</span></h2>
        <div className="filter-bar reveal delay-2">
          {filters.map(f => (
            <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {filtered.map((proj, i) => (
            <div key={proj.id} className={`project-card reveal delay-${(i % 3) + 1}`}>
              <div className="project-thumb" style={{ background: proj.gradient }}>
                {proj.emoji}
                <div className="project-overlay">
                  <a href={proj.github} target="_blank" rel="noreferrer" className="proj-btn">
                    <Icon.GH /> GitHub
                  </a>
                  <a href={proj.live} target="_blank" rel="noreferrer" className="proj-btn">
                    <Icon.Link /> Live
                  </a>
                </div>
              </div>
              <div className="project-body">
                <div className="proj-cat">{proj.categoryLabel}</div>
                <div className="proj-title">{proj.title}</div>
                <div className="proj-desc">{proj.description}</div>
                <div className="proj-techs">{proj.techs.map((t,ti)=><span key={ti} className="proj-tech">{t}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Certifications ─────────────────────────────────────────── */
const Certifications = () => (
  <section id="certifications">
    <div className="container">
      <div className="section-center">
        <div className="reveal"><div className="section-tag">Certifications</div></div>
        <h2 className="section-title reveal delay-1">My <span className="grad-text">Credentials</span></h2>
      </div>
      <div className="certs-grid">
        {certifications.map((cert, i) => (
          <a key={i} href={cert.url} target="_blank" rel="noreferrer" className={`cert-card reveal delay-${i+1}`}>
            <div className="cert-icon">{cert.icon}</div>
            <div className="cert-name">{cert.name}</div>
            <div className="cert-issuer">{cert.issuer}</div>
            <div className="cert-date">{cert.date}</div>
            <div className="cert-badge"><Icon.Chk /> Verified</div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Achievements ───────────────────────────────────────────── */
const Achievements = () => (
  <section id="achievements">
    <div className="container">
      <div className="section-center">
        <div className="reveal"><div className="section-tag">Achievements</div></div>
        <h2 className="section-title reveal delay-1">Milestones & <span className="grad-text">Recognition</span></h2>
      </div>
      <div className="achieve-grid">
        {achievements.map((a, i) => (
          <div key={i} className={`achieve-card reveal delay-${i+1}`}>
            <div className="achieve-icon">{a.icon}</div>
            <div className="achieve-num"><Counter end={a.value} suffix={a.suffix} /></div>
            <div className="achieve-label">{a.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Services ───────────────────────────────────────────────── */
// const Services = () => (
//   <section id="services">
//     <div className="container">
//       <div className="section-center">
//         <div className="reveal"><div className="section-tag">Services</div></div>
//         <h2 className="section-title reveal delay-1">What I <span className="grad-text">Offer</span></h2>
//       </div>
//       <div className="services-grid">
//         {services.map((s, i) => (
//           <div key={i} className={`service-card reveal delay-${i+1}`}>
//             <div className="service-icon-wrap">{s.icon}</div>
//             <div className="service-title">{s.title}</div>
//             <div className="service-desc">{s.desc}</div>
//             <div className="service-price">{s.price}</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );

/* ─── Testimonials ───────────────────────────────────────────── */
// const Testimonials = () => (
//   <section id="testimonials">
//     <div className="container">
//       <div className="section-center">
//         <div className="reveal"><div className="section-tag">Testimonials</div></div>
//         <h2 className="section-title reveal delay-1">Client <span className="grad-text">Reviews</span></h2>
//       </div>
//       <div className="testimonials-grid">
//         {testimonials.map((t, i) => (
//           <div key={i} className={`testimonial-card reveal delay-${i+1}`}>
//             <div className="t-stars">{"★".repeat(t.rating)}</div>
//             <p className="t-text">"{t.text}"</p>
//             <div className="t-author">
//               <div className="t-avatar">{t.initials}</div>
//               <div>
//                 <div className="t-name">{t.name}</div>
//                 <div className="t-role">{t.role}</div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );

/* ─── Contact ────────────────────────────────────────────────── */
const Contact = () => {
  const [form, setForm]     = useState({ name:"", email:"", subject:"", message:"" });
  const [errors, setErrors] = useState({});
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())                          e.name    = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.subject)                              e.subject = "Please select a subject";
    if (form.message.trim().length < 10)            e.message = "Message must be at least 10 characters";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    // REPLACE: Integrate EmailJS here:
    // emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', formRef.current, 'PUBLIC_KEY')
    setTimeout(() => {
      setLoading(false); setSent(true);
      setForm({ name:"", email:"", subject:"", message:"" });
    }, 1500);
  };

  const contactItems = [
    { icon: <Icon.Mail />, label: "Email",    value: personalInfo.email    },
    { icon: <Icon.Map  />, label: "Location", value: personalInfo.location },
    { icon: <Icon.Ph   />, label: "Phone",    value: personalInfo.phone    },
  ];
  const socialLinks = [
    { icon: <Icon.GH />, href: personalInfo.social.github,   label: "GitHub"    },
    { icon: <Icon.LI />, href: personalInfo.social.linkedin, label: "LinkedIn"  },
    { icon: <Icon.TW />, href: personalInfo.social.twitter,  label: "Twitter"   },
    { icon: <Icon.YT />, href: personalInfo.social.youtube,  label: "YouTube"   },
  ];

  return (
    <section id="contact">
      <div className="container">
        <div className="reveal"><div className="section-tag">Contact</div></div>
        <h2 className="section-title reveal delay-1">Let's <span className="grad-text">Connect</span></h2>
        <div className="contact-grid">
          <div>
            <div className="contact-title">Get in Touch</div>
            <div className="contact-desc">Have a project in mind? Let's discuss how I can help bring your vision to life.</div>
            {contactItems.map((item, i) => (
              <div key={i} className={`contact-item reveal delay-${i+1}`}>
                <div className="ci-icon">{item.icon}</div>
                <div>
                  <div className="ci-label">{item.label}</div>
                  <div className="ci-value">{item.value}</div>
                </div>
              </div>
            ))}
            <div className="social-row">
              {socialLinks.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer" className="social-btn" title={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form reveal delay-2">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className={`form-input ${errors.name ? "error" : ""}`} value={form.name} onChange={update("name")} placeholder="John Doe" />
                {errors.name && <div className="form-error">{errors.name}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input className={`form-input ${errors.email ? "error" : ""}`} type="email" value={form.email} onChange={update("email")} placeholder="john@email.com" />
                {errors.email && <div className="form-error">{errors.email}</div>}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject *</label>
              <select className={`form-select ${errors.subject ? "error" : ""}`} value={form.subject} onChange={update("subject")}>
                <option value="">Select a subject...</option>
                {["Web Development Project","Mobile App Development","UI/UX Design","Performance Audit","Consulting","Other"].map(o => <option key={o}>{o}</option>)}
              </select>
              {errors.subject && <div className="form-error">{errors.subject}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea className={`form-textarea ${errors.message ? "error" : ""}`} rows={5} value={form.message} onChange={update("message")} placeholder="Tell me about your project..." />
              {errors.message && <div className="form-error">{errors.message}</div>}
            </div>
            <button className="form-submit" onClick={handleSubmit} disabled={loading}>
              {loading ? "Sending… ⏳" : "Send Message ✉️"}
            </button>
            {sent && (
              <div className="form-success">
                ✅ Message sent! I'll get back to you within 24 hours.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── Footer ─────────────────────────────────────────────────── */
const Footer = () => (
  <footer>
    <div className="footer-inner">
      <div className="nav-logo">{personalInfo.initials}.</div>
      <div className="footer-copy">© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</div>
      <div className="footer-made">Made with <span>❤️</span> & React</div>
    </div>
  </footer>
);

/* ─── Back to Top ────────────────────────────────────────────── */
const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <button className={`btt-btn ${visible ? "visible" : ""}`} onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}>
      <Icon.Up />
    </button>
  );
};

/* ─── App ────────────────────────────────────────────────────── */
export default function App() {
  const [dark, setDark] = useState(true);
  const toggleTheme = () => setDark(d => !d);
  useReveal();

  return (
    <div className={dark ? "dark-mode" : "light-mode"}>
      <Cursor />
      <ProgressBar />
      <Navbar dark={dark} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Certifications />
        <Achievements />
        {/* <Services />
        <Testimonials /> */}
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
