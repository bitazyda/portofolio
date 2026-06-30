import { useEffect, useRef } from 'react'
import './Experience.css'

// Data pengalaman kerja dari CV
const experiences = [
  {
    role: 'Data Analyst Intern',
    company: 'PT. Bank Syariah Nasional (BSN)',
    location: 'Jakarta',
    period: 'Dec 2025 – June 2026',
    current: true,
    points: [
      'Processed and analyzed mortgage financing data using Excel (pipeline, approval rate, outstanding financing, portfolio growth)',
      'Developed interactive dashboards for mortgage division, improving monitoring efficiency by ~30–40%',
    ],
  },
  {
    role: 'Branch Development Intern',
    company: 'PT. Bank Mandiri (Persero) Tbk',
    location: 'Semarang',
    period: 'Aug 2025 – Sep 2025',
    current: false,
    points: [
      'Assisted in end-to-end processing of KUR and KUM financing, including On The Spot visits',
      'Supported digital adoption by assisting customer onboarding and activation of Livin\' Merchant & QRIS for MSMEs',
    ],
  },
  {
    role: 'IT Data Analyst Intern',
    company: 'The House of Representatives, Republic of Indonesia (DPR RI)',
    location: 'Jakarta',
    period: 'Feb 2024 – Jun 2024',
    current: false,
    points: [
      'Developed and maintained data analysis tools and dashboards to support decision-making processes within the organization',
      'Created an interactive dashboard for SPBE (Sistem Pemerintahan Berbasis Elektronik) to monitor and evaluate e-government implementation, enhancing data accessibility by 40%.',
    ],
  },
]

function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <h2 className="section-title">Work <span>Experience</span></h2>
        <div className="title-divider" />

        {/* Timeline */}
        <div className="timeline">
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item">

              {/* Dot di garis timeline */}
              <div className="timeline-dot">
                {exp.current && <div className="dot-pulse" />}
              </div>

              {/* Konten */}
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <p className="timeline-company">{exp.company} · {exp.location}</p>
                  </div>
                  <span className={`timeline-period ${exp.current ? 'current' : ''}`}>
                    {exp.period}
                  </span>
                </div>

                <ul className="timeline-points">
                  {exp.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
