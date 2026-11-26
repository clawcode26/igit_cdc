'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useTheme } from '@/context/ThemeContext'
import { MapPin, Mail, FileText, BookOpen, Globe, Linkedin, Instagram, ArrowUpRight } from 'lucide-react'

export function Footer() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const T = {
    bg: isDark ? '#0B0F17' : '#F8FAFC',
    card: isDark ? '#111726' : '#FFFFFF',
    text: isDark ? '#F1F5F9' : '#0F172A',
    muted: isDark ? '#94A3B8' : '#64748B',
    faint: isDark ? '#475569' : '#94A3B8',
    border: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
    accent: '#4F46E5',
    accentLight: '#6366F1',
  }

  return (
    <footer
      style={{
        background: T.bg,
        color: T.text,
        borderTop: `1px solid ${T.border}`,
        padding: isMobile ? '48px 24px 32px' : '64px 8% 48px',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.2fr 0.9fr 1fr 1.3fr',
          gap: isMobile ? '32px' : '48px',
          marginBottom: '48px',
        }}
      >
        {/* Column 1: Contact Details */}
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: T.accentLight,
              marginBottom: '16px',
            }}
          >
            Contact
          </div>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', color: T.muted, fontSize: '14px', lineHeight: 1.6 }}>
            <MapPin size={18} style={{ color: T.accentLight, flexShrink: 0, marginTop: '2px' }} />
            <div>
              <span style={{ fontWeight: 500, color: T.text }}>Campus Address</span>
              <br />
              IGIT Sarang, Dhenkanal
              <br />
              Odisha — 759146
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', color: T.muted, fontSize: '14px', lineHeight: 1.6 }}>
            <Mail size={18} style={{ color: T.accentLight, flexShrink: 0, marginTop: '2px' }} />
            <div>
              <span style={{ fontWeight: 500, color: T.text }}>Inquiries</span>
              <br />
              <a
                href="mailto:cdc@igitsarang.ac.in"
                style={{ color: T.muted, textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseOver={e => (e.currentTarget.style.color = T.accentLight)}
                onMouseOut={e => (e.currentTarget.style.color = T.muted)}
              >
                cdc@igitsarang.ac.in
              </a>
            </div>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: T.accentLight,
              marginBottom: '16px',
            }}
          >
            Navigation
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { label: 'About institute', href: '#hero' },
              { label: 'Faculty coordinators', href: '#faculty' },
              { label: 'Placement notices', href: '#notices' },
              { label: 'Event calendar', href: '#calendar' },
            ].map(link => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  color: T.muted,
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 400,
                  transition: 'color 0.15s',
                }}
                onMouseOver={e => (e.currentTarget.style.color = T.accentLight)}
                onMouseOut={e => (e.currentTarget.style.color = T.muted)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Column 3: Resources */}
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: T.accentLight,
              marginBottom: '16px',
            }}
          >
            Resources
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a
              href="https://igit.icrp.in"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '8px',
                border: `1px solid ${T.border}`,
                background: T.card,
                color: T.text,
                fontSize: '13px',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'border-color 0.15s, transform 0.15s',
              }}
              onMouseOver={e => {
                e.currentTarget.style.borderColor = T.accentLight
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseOut={e => {
                e.currentTarget.style.borderColor = T.border
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FileText size={16} style={{ color: T.accentLight }} />
                ERP portal
              </span>
              <ArrowUpRight size={14} style={{ color: T.faint }} />
            </a>

            <a
              href="https://igitsarang.ac.in/students/coursestructure"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '8px',
                border: `1px solid ${T.border}`,
                background: T.card,
                color: T.text,
                fontSize: '13px',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'border-color 0.15s, transform 0.15s',
              }}
              onMouseOver={e => {
                e.currentTarget.style.borderColor = T.accentLight
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseOut={e => {
                e.currentTarget.style.borderColor = T.border
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BookOpen size={16} style={{ color: T.accentLight }} />
                Course syllabus
              </span>
              <ArrowUpRight size={14} style={{ color: T.faint }} />
            </a>

            <a
              href="https://igitsarang.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '8px',
                border: `1px solid ${T.border}`,
                background: T.card,
                color: T.text,
                fontSize: '13px',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'border-color 0.15s, transform 0.15s',
              }}
              onMouseOver={e => {
                e.currentTarget.style.borderColor = T.accentLight
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseOut={e => {
                e.currentTarget.style.borderColor = T.border
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Globe size={16} style={{ color: T.accentLight }} />
                Institute website
              </span>
              <ArrowUpRight size={14} style={{ color: T.faint }} />
            </a>
          </div>
        </div>

        {/* Column 4: Developed By (CodexCrew + Developer Card) */}
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: T.accentLight,
              marginBottom: '16px',
            }}
          >
            Engineering
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              padding: '16px',
              borderRadius: '12px',
              background: T.card,
              border: `1px solid ${T.border}`,
            }}
          >
            {/* CodexCrew Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: T.text }}>CodexCrew</div>
                <div style={{ fontSize: '11px', color: T.muted }}>Coding club of IGIT Sarang</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a
                  href="https://www.linkedin.com/company/codexcrew-igit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CodexCrew LinkedIn"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    border: `1px solid ${T.border}`,
                    color: T.muted,
                    transition: 'all 0.15s',
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.color = '#0077B5'
                    e.currentTarget.style.borderColor = '#0077B5'
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.color = T.muted
                    e.currentTarget.style.borderColor = T.border
                  }}
                >
                  <Linkedin size={14} />
                </a>
                <a
                  href="https://www.instagram.com/codexcrew.igit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CodexCrew Instagram"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    border: `1px solid ${T.border}`,
                    color: T.muted,
                    transition: 'all 0.15s',
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.color = '#E4405F'
                    e.currentTarget.style.borderColor = '#E4405F'
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.color = T.muted
                    e.currentTarget.style.borderColor = T.border
                  }}
                >
                  <Instagram size={14} />
                </a>
              </div>
            </div>

            <div style={{ height: '1px', background: T.border }} />

            {/* Developer Card (Priyankar Padhy - Career Development Centre text removed, website icon removed) */}
            <a
              href="https://www.linkedin.com/in/priyankar-padhy-06aa3137a"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                background: isDark ? 'rgba(255, 255, 255, 0.02)' : '#F8FAFC',
                border: `1px solid ${T.border}`,
                borderRadius: '8px',
                textDecoration: 'none',
                transition: 'border-color 0.15s, transform 0.15s',
              }}
              onMouseOver={e => {
                e.currentTarget.style.borderColor = T.accentLight
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseOut={e => {
                e.currentTarget.style.borderColor = T.border
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: T.accentLight,
                  }}
                >
                  Developer
                </div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: T.text, marginTop: '2px' }}>
                  Priyankar Padhy
                </div>
              </div>

              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  background: '#0077B5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  flexShrink: 0,
                }}
              >
                <Linkedin size={14} />
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          paddingTop: '24px',
          borderTop: `1px solid ${T.border}`,
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '12px',
          color: T.muted,
        }}
      >
        <div>
          © {new Date().getFullYear()} Career Development Centre, IGIT Sarang.
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <span>Indira Gandhi Institute of Technology</span>
        </div>
      </div>
    </footer>
  )
}
