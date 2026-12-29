import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const contributionsUrl = 'https://github-contributions-api.jogruber.de/v4/alokxkh?y=last'
const MotionCell = motion.div

function formatContributionDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function ContributionGraph() {
  const [contributions, setContributions] = useState([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [tooltip, setTooltip] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    fetch(contributionsUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Contribution data is unavailable.')
        return response.json()
      })
      .then(({ contributions: activity }) => {
        if (!Array.isArray(activity)) throw new Error('Contribution data is unavailable.')
        setContributions(activity.slice(-182))
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setFailed(true)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [])

  const weeks = useMemo(() => {
    const result = []
    for (let index = 0; index < contributions.length; index += 7) {
      result.push(contributions.slice(index, index + 7))
    }
    return result
  }, [contributions])

  const monthLabels = useMemo(() => {
    let previousMonth = ''
    return weeks.flatMap((week, index) => {
      const firstDay = week[0]
      if (!firstDay) return []
      const month = new Date(`${firstDay.date}T12:00:00`).toLocaleDateString('en', { month: 'short' })
      if (month === previousMonth) return []
      previousMonth = month
      return [{ label: month, index }]
    })
  }, [weeks])

  const total = contributions.reduce((sum, day) => sum + day.count, 0)

  return (
    <section className="section section-tinted contribution-section" id="contributions" aria-labelledby="contributions-title">
      <div className="container">
        <SectionHeading
          eyebrow="07 — Open source"
          title="Contribution graph"
          id="contributions-title"
          description="A view of my public GitHub activity over the past six months."
        />
        <Reveal className="contribution-content">
          <div className="contribution-card">
            <div className="contribution-card-heading">
              <span>GitHub activity</span>
              <span>Last 26 weeks</span>
            </div>
            {loading && <p className="contribution-message" role="status">Loading contribution activity…</p>}
            {!loading && failed && (
              <p className="contribution-message" role="status">
                Contribution activity is unavailable right now.{' '}
                <a href="https://github.com/alokxkh" target="_blank" rel="noopener noreferrer">
                  View GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </p>
            )}
            {!loading && !failed && (
              <>
                <div className="contribution-calendar" aria-label="Contributions in the past 26 weeks">
                  <div className="contribution-months" aria-hidden="true">
                    {monthLabels.map(({ label, index }) => (
                      <span key={`${label}-${index}`} style={{ gridColumnStart: index + 1 }}>{label}</span>
                    ))}
                  </div>
                  <div className="contribution-grid" role="grid" aria-label="Daily GitHub contributions">
                    {weeks.map((week, weekIndex) => week.map((day, dayIndex) => {
                      const text = `${day.count} contributions · ${formatContributionDate(day.date)}`
                      return (
                        <MotionCell
                          className="contribution-cell"
                          key={day.date}
                          role="gridcell"
                          aria-label={text}
                          title={text}
                          data-level={day.level}
                          initial={{ opacity: 0, scale: 0.65 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{ duration: 0.22, delay: Math.min(weekIndex * 0.008 + dayIndex * 0.004, 0.3) }}
                          onPointerEnter={(event) => setTooltip({
                            x: event.clientX + 12,
                            y: event.clientY + 12,
                            text,
                          })}
                          onPointerMove={(event) => setTooltip((current) => current && ({
                            ...current,
                            x: event.clientX + 12,
                            y: event.clientY + 12,
                          }))}
                          onPointerLeave={() => setTooltip(null)}
                        />
                      )
                    }))}
                  </div>
                </div>
                <div className="contribution-footer">
                  <span>{total.toLocaleString()} contributions in the last six months</span>
                  <div className="contribution-legend" aria-label="Contribution levels">
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map((level) => (
                      <i className="contribution-cell" data-level={level} key={level} aria-hidden="true" />
                    ))}
                    <span>More</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
      {tooltip && <div className="contribution-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>{tooltip.text}</div>}
    </section>
  )
}
