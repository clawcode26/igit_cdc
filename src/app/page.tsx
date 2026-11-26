'use client'

import React, { useEffect, useState } from 'react'
import { db } from '@/lib/firebase/config'
import { collection, where, getDocs, getDoc, doc, onSnapshot, query, limit } from 'firebase/firestore'
import type { Profile } from '@/types'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { Footer } from '@/components/landing/Footer'
import { Header } from '@/components/landing/Header'
import { LandingCalendar } from '@/components/landing/LandingCalendar'
import {
  Building2,
  GraduationCap,
  Users,
  Award,
  FileText,
  ExternalLink,
  ChevronDown,
  CheckCircle2,
  Calendar,
  Clock,
  Briefcase,
  BookOpen
} from 'lucide-react'

// ─── Scroll-aware fade wrapper ────────────────────────────────────────────────
const FadeUp = ({
  children,
  delay = 0,
  style,
  className,
}: {
  children: React.ReactNode
  delay?: number
  style?: React.CSSProperties
  className?: string
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.25, delay, ease: 'easeOut' }}
    style={style}
    className={className}
  >
    {children}
  </motion.div>
)

// ─── Expandable Notice Card ────────────────────────────────────────────────────
const ExpandableNotice = ({
  notice,
  delay,
  T,
  isDark,
}: {
  notice: any
  delay: number
  T: any
  isDark: boolean
}) => {
  const [open, setOpen] = useState(false)
  return (
    <FadeUp delay={delay}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          background: open ? (isDark ? '#141C2E' : '#F1F5F9') : T.surface,
          border: `1px solid ${open ? T.accent : T.border}`,
          borderRadius: '12px',
          padding: '24px',
          cursor: 'pointer',
          transition: 'border-color 150ms ease-out, background-color 150ms ease-out',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: open ? T.accent : '#94A3B8',
                flexShrink: 0,
              }}
            />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '15px',
                  color: open ? T.accent : T.text,
                  lineHeight: 1.3,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {notice.title || 'Untitled notice'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
            <span style={{ fontSize: '12px', color: T.muted }}>
              {notice.created_at
                ? new Date(notice.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
                : ''}
            </span>
            <motion.div
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              style={{ color: open ? T.accent : T.muted, display: 'flex', alignItems: 'center' }}
            >
              <ChevronDown size={18} />
            </motion.div>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              <div
                style={{
                  paddingTop: '16px',
                  marginTop: '16px',
                  borderTop: `1px solid ${T.border}`,
                  fontSize: '14px',
                  color: T.muted,
                  lineHeight: 1.65,
                }}
              >
                {notice.description || notice.content || 'No additional details provided for this notice.'}

                {(notice.file_url || notice.link) && (
                  <div style={{ marginTop: '16px' }}>
                    <a
                      href={notice.file_url || notice.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: T.accent,
                        color: '#FFFFFF',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontWeight: 500,
                        fontSize: '13px',
                        transition: 'opacity 150ms ease-out',
                      }}
                      onClick={(e) => e.stopPropagation()}
                      onMouseOver={(e) => (e.currentTarget.style.opacity = '0.9')}
                      onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
                    >
                      {notice.file_url ? (
                        <>
                          <FileText size={16} />
                          <span>View document</span>
                        </>
                      ) : (
                        <>
                          <ExternalLink size={16} />
                          <span>Open link</span>
                        </>
                      )}
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeUp>
  )
}

// ─── Faculty Card ──────────────────────────────────────────────────────────────
const FacultyCard = ({ prof, isDark, T }: { prof: any; isDark: boolean; T: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-20px' }}
    transition={{ duration: 0.2, ease: 'easeOut' }}
    whileHover={{ y: -3 }}
    style={{
      background: T.surface,
      border: `1px solid ${T.border}`,
      borderRadius: '12px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '16px',
      textAlign: 'center',
      cursor: 'default',
      transition: 'border-color 150ms ease-out',
    }}
  >
    <div
      style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        border: `1px solid ${T.border}`,
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <img
        src={
          prof.photo_url ||
          prof.avatar_url ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(prof.full_name || 'F')}&background=4F46E5&color=FFFFFF&size=200`
        }
        alt={prof.full_name || 'Faculty member'}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        onError={(e: any) => {
          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(prof.full_name || 'F')}&background=4F46E5&color=FFFFFF&size=200`
        }}
      />
    </div>
    <div>
      <div style={{ fontWeight: 600, color: T.text, fontSize: '15px', lineHeight: 1.3 }}>
        {prof.full_name}
      </div>
      <div style={{ fontSize: '13px', color: T.accent, marginTop: '4px', fontWeight: 500 }}>
        {prof.designation || 'Faculty coordinator'}
      </div>
      {prof.expertise && (
        <div
          style={{
            fontSize: '11px',
            color: T.muted,
            marginTop: '8px',
            padding: '2px 8px',
            background: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
            borderRadius: '6px',
            display: 'inline-block',
          }}
        >
          {prof.expertise}
        </div>
      )}
    </div>
  </motion.div>
)

// ─── Main Landing Page ─────────────────────────────────────────────────────────
export default function LandingPage() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const [faculties, setFaculties] = useState<Profile[]>([])
  const [notices, setNotices] = useState<any[]>([])
  const [calendarEvents, setCalendarEvents] = useState<any[]>([])
  const [hod, setHod] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const [settings, setSettings] = useState({
    title: 'Career Development Centre, IGIT Sarang',
    subtitle: 'Connecting academic excellence with global industry leadership.',
    hod_quote: 'Our mission is to nurture technical excellence, critical inquiry, and ethical leadership in every student.',
    hod_name: 'Dr. G. K. Pothal',
    hod_photo_url: '',
    show_faculties: true,
    show_gallery: true,
    logos: [],
  })

  // Theme tokens
  const T = {
    bg: isDark ? '#0B0F17' : '#F8FAFC',
    surface: isDark ? '#111726' : '#FFFFFF',
    border: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
    text: isDark ? '#F1F5F9' : '#0F172A',
    muted: isDark ? '#94A3B8' : '#64748B',
    accent: '#4F46E5',
    accentSubtle: isDark ? 'rgba(79, 70, 229, 0.12)' : 'rgba(79, 70, 229, 0.08)',
  }

  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    async function fetchStatics() {
      try {
        const [hodSnap, facSnap, settingsSnap] = await Promise.all([
          getDocs(query(collection(db, 'profiles'), where('role', '==', 'hod'), limit(1))),
          getDocs(query(collection(db, 'profiles'), where('role', '==', 'faculty'), limit(8))),
          getDoc(doc(db, 'settings', 'landing')),
        ])
        if (!hodSnap.empty) setHod(hodSnap.docs[0].data() as Profile)
        setFaculties(facSnap.docs.map((d) => ({ id: d.id, ...d.data() } as Profile)))
        if (settingsSnap.exists()) setSettings((prev) => ({ ...prev, ...settingsSnap.data() }))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchStatics()

    const unsubNotices = onSnapshot(collection(db, 'announcements'), (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as any))
      setNotices(data.sort((a, b) => (b.created_at || '').localeCompare(a.created_at || '')).slice(0, 5))
    })

    const unsubEvents = onSnapshot(collection(db, 'calendar_events'), (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as any))
      setCalendarEvents(data)
    })

    return () => {
      unsubNotices()
      unsubEvents()
    }
  }, [])

  if (loading) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: T.bg,
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: `2px solid ${T.border}`,
            borderTop: `2px solid ${T.accent}`,
          }}
        />
      </div>
    )
  }

  return (
    <div
      style={{
        background: T.bg,
        color: T.text,
        minHeight: '100vh',
        fontFamily: "'Inter', sans-serif",
        overflowX: 'hidden',
      }}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html {
          scroll-behavior: smooth;
        }
        h1, h2, h3, h4 {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}</style>

      <Header settings={settings} />

      {/* ──────────────── HERO SECTION ──────────────── */}
      <section
        id="hero"
        style={{
          padding: isMobile ? '48px 24px 64px' : '64px 8% 96px',
          maxWidth: '1280px',
          margin: '0 auto',
        }}
      >
        <FadeUp delay={0.05}>
          {/* Eyebrow Label */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '6px',
              background: T.accentSubtle,
              color: T.accent,
              fontSize: '12px',
              fontWeight: 600,
              marginBottom: '16px',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            About the institute
          </div>

          <h2
            style={{
              fontSize: isMobile ? '28px' : '40px',
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: T.text,
              marginBottom: '24px',
              maxWidth: '820px',
            }}
          >
            Connecting academic excellence with global career opportunities
          </h2>
        </FadeUp>

        {/* 2-Column Structured Overview */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1.35fr 1fr',
            gap: isMobile ? '32px' : '48px',
            alignItems: 'start',
            marginTop: '32px',
          }}
        >
          {/* Left Column: Institute Profile & Pillars */}
          <FadeUp delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: T.muted }}>
                Established in 1982 by the Government of Odisha, Indira Gandhi Institute of Technology (IGIT), Sarang is an autonomous institution delivering premier engineering education. Across a 179-acre campus, IGIT hosts NBA-accredited programs spanning nine undergraduate, nine postgraduate, and doctoral disciplines.
              </p>

              <p style={{ fontSize: '15px', lineHeight: 1.7, color: T.muted }}>
                The Career Development Centre (CDC) serves as the bridge between academic preparation and enterprise demands, organizing campus drives, industry workshops, and student mentorship initiatives.
              </p>

              {/* Three Strategic Pillars */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
                  gap: '16px',
                  marginTop: '8px',
                }}
              >
                {[
                  {
                    icon: <Building2 size={20} style={{ color: T.accent }} />,
                    title: 'Industry ties',
                    desc: 'Direct hiring partnerships with leading technology and core engineering enterprises.',
                  },
                  {
                    icon: <GraduationCap size={20} style={{ color: T.accent }} />,
                    title: 'Skill coaching',
                    desc: 'Aptitude training, technical interview simulations, and resume evaluation.',
                  },
                  {
                    icon: <Users size={20} style={{ color: T.accent }} />,
                    title: 'Alumni mentorship',
                    desc: 'Active network of graduates guiding students through career roadmaps.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    style={{
                      background: T.surface,
                      border: `1px solid ${T.border}`,
                      borderRadius: '12px',
                      padding: '24px',
                    }}
                  >
                    <div style={{ marginBottom: '12px' }}>{pillar.icon}</div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: T.text, marginBottom: '6px' }}>
                      {pillar.title}
                    </div>
                    <div style={{ fontSize: '12px', color: T.muted, lineHeight: 1.6 }}>
                      {pillar.desc}
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Indicators */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '12px',
                  paddingTop: '16px',
                  borderTop: `1px solid ${T.border}`,
                }}
              >
                {[
                  { value: '179', label: 'Acres campus' },
                  { value: 'NBA', label: 'Accredited' },
                  { value: '18+', label: 'Departments' },
                  { value: '40+', label: 'Recruiters' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: T.text, letterSpacing: '-0.02em' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '11px', color: T.muted, marginTop: '2px' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Right Column: Leadership Spotlight Card */}
          <FadeUp delay={0.15}>
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: '12px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: T.accent,
                  }}
                >
                  Placement Directorate
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    color: T.muted,
                    padding: '2px 8px',
                    background: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
                    borderRadius: '4px',
                  }}
                >
                  IGIT Sarang
                </span>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    border: `1px solid ${T.border}`,
                    overflow: 'hidden',
                    flexShrink: 0,
                    background: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
                  }}
                >
                  <img
                    src={
                      settings.hod_photo_url ||
                      hod?.photo_url ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(settings.hod_name || 'HOD')}&background=4F46E5&color=FFFFFF&size=256`
                    }
                    alt={settings.hod_name || 'Head of Department'}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e: any) => {
                      e.target.src =
                        'https://ui-avatars.com/api/?name=HOD&background=4F46E5&color=FFFFFF&size=256'
                    }}
                  />
                </div>

                <div>
                  <div style={{ fontSize: '17px', fontWeight: 700, color: T.text, lineHeight: 1.2 }}>
                    {settings.hod_name || 'Dr. G. K. Pothal'}
                  </div>
                  <div style={{ fontSize: '13px', color: T.accent, fontWeight: 500, marginTop: '4px' }}>
                    Head of Department
                  </div>
                  <div style={{ fontSize: '12px', color: T.muted, marginTop: '2px' }}>
                    Training & Placement Officer
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div
                style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                  border: `1px solid ${T.border}`,
                  borderRadius: '8px',
                  fontSize: '13px',
                  lineHeight: 1.6,
                  color: T.muted,
                  fontStyle: 'italic',
                }}
              >
                &ldquo;{settings.hod_quote || 'Our mission is to nurture technical excellence, critical inquiry, and ethical leadership in every student.'}&rdquo;
              </div>

              <div style={{ fontSize: '12px', color: T.muted, display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Building2 size={14} style={{ color: T.accent }} />
                <span>Admin Block, IGIT Sarang Campus</span>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ──────────────── FACULTY SECTION ──────────────── */}
      {settings.show_faculties && faculties.length > 0 && (
        <section
          id="faculty"
          style={{
            padding: isMobile ? '48px 24px 64px' : '64px 8% 96px',
            maxWidth: '1280px',
            margin: '0 auto',
            borderTop: `1px solid ${T.border}`,
          }}
        >
          <FadeUp>
            <div style={{ marginBottom: '32px' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: T.accent,
                  marginBottom: '8px',
                }}
              >
                Mentors & coordinators
              </div>
              <h2
                style={{
                  fontSize: isMobile ? '24px' : '32px',
                  fontWeight: 700,
                  color: T.text,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                }}
              >
                Faculty guiding your career path
              </h2>
            </div>
          </FadeUp>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile
                ? 'repeat(2, 1fr)'
                : 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '16px',
            }}
          >
            {faculties.map((fac) => (
              <FacultyCard key={fac.id} prof={fac} isDark={isDark} T={T} />
            ))}
          </div>
        </section>
      )}

      {/* ──────────────── NOTICES SECTION ──────────────── */}
      {notices.length > 0 && (
        <section
          id="notices"
          style={{
            padding: isMobile ? '48px 24px 64px' : '64px 8% 96px',
            maxWidth: '1280px',
            margin: '0 auto',
            borderTop: `1px solid ${T.border}`,
          }}
        >
          <FadeUp>
            <div style={{ marginBottom: '32px' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: T.accent,
                  marginBottom: '8px',
                }}
              >
                Announcements
              </div>
              <h2
                style={{
                  fontSize: isMobile ? '24px' : '32px',
                  fontWeight: 700,
                  color: T.text,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                }}
              >
                Recent notices and circulars
              </h2>
            </div>
          </FadeUp>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {notices.slice(0, 5).map((n, i) => (
              <ExpandableNotice key={n.id || i} notice={n} delay={i * 0.04} T={T} isDark={isDark} />
            ))}
          </div>
        </section>
      )}

      {/* ──────────────── CALENDAR & ARCHIVE SECTION ──────────────── */}
      <section
        id="calendar"
        style={{
          padding: isMobile ? '48px 24px 64px' : '64px 8% 96px',
          maxWidth: '1280px',
          margin: '0 auto',
          borderTop: `1px solid ${T.border}`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {/* Main Event Calendar */}
          <div>
            <FadeUp>
              <div style={{ marginBottom: '24px' }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: T.accent,
                    marginBottom: '8px',
                  }}
                >
                  Schedule
                </div>
                <h2
                  style={{
                    fontSize: isMobile ? '24px' : '32px',
                    fontWeight: 700,
                    color: T.text,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2,
                  }}
                >
                  Placement drives and events
                </h2>
              </div>
            </FadeUp>

            <FadeUp delay={0.05}>
              <LandingCalendar events={calendarEvents} isDark={isDark} T={T} />
            </FadeUp>
          </div>

          {/* Past Events Archive */}
          <div>
            <FadeUp>
              <div style={{ marginBottom: '16px' }}>
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: T.text,
                    letterSpacing: '-0.01em',
                  }}
                >
                  Historical archive
                </h3>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div
                style={{
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                {calendarEvents.filter((e) => e.status === 'finished').length > 0 ? (
                  calendarEvents
                    .filter((e) => e.status === 'finished')
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .slice(0, 5)
                    .map((ev, idx) => (
                      <div
                        key={ev.id || idx}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '16px 24px',
                          borderBottom: idx === 4 ? 'none' : `1px solid ${T.border}`,
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 500, color: T.text }}>
                            {ev.title}
                          </div>
                          <div
                            style={{
                              fontSize: '12px',
                              color: T.muted,
                              textTransform: 'capitalize',
                              marginTop: '2px',
                            }}
                          >
                            {(ev.type || 'Event').replace('_', ' ')}
                          </div>
                        </div>
                        <div
                          style={{
                            fontSize: '12px',
                            color: T.muted,
                            padding: '3px 10px',
                            background: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
                            borderRadius: '6px',
                          }}
                        >
                          {new Date(ev.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                          })}
                        </div>
                      </div>
                    ))
                ) : (
                  <div style={{ padding: '24px', color: T.muted, fontSize: '14px', textAlign: 'center' }}>
                    No completed events recorded in archive.
                  </div>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ──────────────── EXECUTIVE WELCOME SECTION ──────────────── */}
      <section
        id="welcome"
        style={{
          padding: isMobile ? '48px 24px 64px' : '64px 8% 96px',
          maxWidth: '1280px',
          margin: '0 auto',
          borderTop: `1px solid ${T.border}`,
        }}
      >
        <FadeUp>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1.1fr 1fr',
              gap: isMobile ? '32px' : '48px',
              alignItems: 'center',
            }}
          >
            {/* Left: Video Frame */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/9',
                borderRadius: '12px',
                overflow: 'hidden',
                border: `1px solid ${T.border}`,
                background: '#0B0F17',
              }}
            >
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1"
                title="Career Development Centre — Welcome"
                style={{ width: '100%', height: '100%', border: 'none' }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Right: Message & Commitments */}
            <div>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: T.accent,
                  marginBottom: '8px',
                }}
              >
                Executive welcome
              </div>

              <h2
                style={{
                  fontSize: isMobile ? '24px' : '32px',
                  fontWeight: 700,
                  color: T.text,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  marginBottom: '16px',
                }}
              >
                Message from the career development centre
              </h2>

              <p style={{ color: T.muted, fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Welcome to the Career Development Centre portal of Indira Gandhi Institute of Technology, Sarang. Our objective is to guide students from theoretical fundamentals to professional mastery through corporate partnerships, skill assessments, and structured internship placements.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'Transparent and merit-based placement coordination across all departments.',
                  'Corporate industry engagements and round-the-year recruitment drives.',
                  'Personalized resume reviews, technical practice, and interview workshops.',
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} style={{ color: T.accent, flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ fontSize: '13px', color: T.text, lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      <Footer />
    </div>
  )
}
