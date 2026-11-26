'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, X } from 'lucide-react'

const EVENT_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  workshop: { bg: 'rgba(99, 102, 241, 0.08)', text: '#6366F1', border: 'rgba(99, 102, 241, 0.2)' },
  placement_drive: { bg: 'rgba(16, 185, 129, 0.08)', text: '#10B981', border: 'rgba(16, 185, 129, 0.2)' },
  aptitude: { bg: 'rgba(245, 158, 11, 0.08)', text: '#F59E0B', border: 'rgba(245, 158, 11, 0.2)' },
  event: { bg: 'rgba(139, 92, 246, 0.08)', text: '#8B5CF6', border: 'rgba(139, 92, 246, 0.2)' },
}

export function LandingCalendar({ events, isDark, T }: { events: any[]; isDark: boolean; T: any }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedEvent, setSelectedEvent] = useState<any>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  let firstDay = new Date(year, month, 1).getDay()
  firstDay = firstDay === 0 ? 6 : firstDay - 1

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevMonthDays = new Date(year, month, 0).getDate()

  const totalCells = firstDay + daysInMonth <= 35 ? 35 : 42

  const handlePrev = () => setCurrentDate(new Date(year, month - 1, 1))
  const handleNext = () => setCurrentDate(new Date(year, month + 1, 1))
  const handleToday = () => setCurrentDate(new Date())

  return (
    <div
      style={{
        background: isDark ? '#0F172A' : '#FFFFFF',
        border: `1px solid ${T.border}`,
        borderRadius: '12px',
        overflow: 'hidden',
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Calendar Header */}
      <div
        style={{
          padding: '16px 24px',
          borderBottom: `1px solid ${T.border}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
        }}
      >
        <h3
          style={{
            fontSize: '16px',
            fontWeight: 600,
            margin: 0,
            color: T.text,
            letterSpacing: '-0.01em',
          }}
        >
          {currentDate.toLocaleDateString('default', { month: 'long', year: 'numeric' })}
        </h3>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handlePrev}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              border: `1px solid ${T.border}`,
              background: 'transparent',
              color: T.text,
              cursor: 'pointer',
              transition: 'background 0.15s',
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)')}
            onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={handleToday}
            style={{
              padding: '0 12px',
              height: '32px',
              borderRadius: '8px',
              border: `1px solid ${T.border}`,
              background: 'transparent',
              color: T.text,
              fontSize: '12px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'background 0.15s',
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)')}
            onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            Today
          </button>
          <button
            onClick={handleNext}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              border: `1px solid ${T.border}`,
              background: 'transparent',
              color: T.text,
              cursor: 'pointer',
              transition: 'background 0.15s',
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)')}
            onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Grid Wrapper */}
      <div style={{ overflowX: 'auto', padding: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', minWidth: '780px' }}>
          {/* Days of week */}
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div
              key={day}
              style={{
                textAlign: 'center',
                fontWeight: 500,
                fontSize: '12px',
                color: T.muted,
                paddingBottom: '8px',
              }}
            >
              {day}
            </div>
          ))}

          {/* Empty leading slots */}
          {Array.from({ length: firstDay }).map((_, i) => {
            const dateNum = prevMonthDays - firstDay + i + 1
            return (
              <div
                key={`empty-${i}`}
                style={{
                  background: 'transparent',
                  border: `1px solid ${T.border}`,
                  borderRadius: '8px',
                  minHeight: '96px',
                  padding: '8px',
                  opacity: 0.35,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '12px', color: T.muted }}>
                  {dateNum}
                </div>
              </div>
            )
          })}

          {/* Actual Days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dateNum = i + 1
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dateNum).padStart(2, '0')}`
            const dayEvents = events.filter((e) => e.date === dateStr).sort((a, b) => a.time?.localeCompare(b.time || ''))
            const isToday = dateStr === new Date().toISOString().split('T')[0]

            return (
              <div
                key={dateNum}
                style={{
                  background: isDark ? 'rgba(255,255,255,0.01)' : '#FFFFFF',
                  border: `1px solid ${isToday ? T.accent : T.border}`,
                  borderRadius: '8px',
                  minHeight: '96px',
                  padding: '8px',
                  position: 'relative',
                  cursor: dayEvents.length > 0 ? 'pointer' : 'default',
                  transition: 'border-color 0.15s',
                }}
                onClick={() => dayEvents.length > 0 && setSelectedEvent(dayEvents[0])}
                onMouseOver={(e) => {
                  if (dayEvents.length > 0) e.currentTarget.style.borderColor = T.accent
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = isToday ? T.accent : T.border
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '6px' }}>
                  <div
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isToday ? T.accent : 'transparent',
                      color: isToday ? '#FFFFFF' : T.text,
                      fontWeight: isToday ? 600 : 400,
                      fontSize: '12px',
                    }}
                  >
                    {dateNum}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {dayEvents.slice(0, 2).map((ev) => {
                    const colors = EVENT_COLORS[ev.type] || EVENT_COLORS.event
                    return (
                      <div
                        key={ev.id}
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedEvent(ev)
                        }}
                        style={{
                          background: colors.bg,
                          border: `1px solid ${colors.border}`,
                          color: colors.text,
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {ev.title}
                      </div>
                    )
                  })}
                  {dayEvents.length > 2 && (
                    <span style={{ fontSize: '10px', color: T.muted, paddingLeft: '2px' }}>
                      +{dayEvents.length - 2} more
                    </span>
                  )}
                </div>
              </div>
            )
          })}

          {/* Empty trailing slots */}
          {Array.from({ length: totalCells - (firstDay + daysInMonth) }).map((_, i) => (
            <div
              key={`empty-end-${i}`}
              style={{
                background: 'transparent',
                border: `1px solid ${T.border}`,
                borderRadius: '8px',
                minHeight: '96px',
                padding: '8px',
                opacity: 0.35,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '12px', color: T.muted }}>
                {i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.6)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
            }}
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '420px',
                background: isDark ? '#0F172A' : '#FFFFFF',
                border: `1px solid ${T.border}`,
                borderRadius: '12px',
                padding: '24px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'capitalize',
                    background: (EVENT_COLORS[selectedEvent.type] || EVENT_COLORS.event).bg,
                    color: (EVENT_COLORS[selectedEvent.type] || EVENT_COLORS.event).text,
                    border: `1px solid ${(EVENT_COLORS[selectedEvent.type] || EVENT_COLORS.event).border}`,
                  }}
                >
                  {selectedEvent.type?.replace('_', ' ') || 'Event'}
                </span>

                <button
                  onClick={() => setSelectedEvent(null)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: T.muted,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <h4 style={{ fontSize: '18px', fontWeight: 600, color: T.text, margin: '0 0 16px 0', lineHeight: 1.3 }}>
                {selectedEvent.title}
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: T.muted, fontSize: '13px' }}>
                  <CalendarIcon size={14} style={{ color: T.accent }} />
                  {new Date(selectedEvent.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
                {selectedEvent.time && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: T.muted, fontSize: '13px' }}>
                    <Clock size={14} style={{ color: T.accent }} />
                    {selectedEvent.time}
                  </div>
                )}
              </div>

              {selectedEvent.description && (
                <div
                  style={{
                    fontSize: '13px',
                    color: T.muted,
                    lineHeight: 1.6,
                    padding: '12px',
                    background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    border: `1px solid ${T.border}`,
                  }}
                >
                  {selectedEvent.description}
                </div>
              )}

              <button
                onClick={() => setSelectedEvent(null)}
                style={{
                  width: '100%',
                  padding: '10px',
                  background: isDark ? '#FFFFFF' : '#0F172A',
                  color: isDark ? '#0F172A' : '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'opacity 0.15s',
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = '0.9')}
                onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
