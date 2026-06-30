import { useEffect, useRef } from 'react'
import './Skills.css'

const skillGroups = [
  {
    category: 'Data & Analytics',
    skills: ['Python', 'SQL', , 'Google Spreadsheet', 'Excel', 'R (RStudio)', 'SPSS', 'SAS', 'Minitab', 'EViews'],
  },
  {
    category: 'Visualization & BI',
    skills: ['Tableau', 'Looker Studio', 'Power BI', 'Adobe Photoshop', 'Canva'],
  },
  {
    category: 'Data Science',
    skills: ['Machine Learning', 'Forecasting', 'Data Modelling'],
  },
  {
    category: 'Soft Skills',
    skills: ['Analytical Thinking', 'Problem Solving', 'Leadership', 'Communication', 'Time Management'],
  },
]

function Skills() {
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
    <section id="skills" ref={ref}>
      <div className="container">
        <h2 className="section-title">My <span>Skills</span></h2>
        <div className="title-divider" />

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.category} className="skill-card">
              <h3 className="skill-category">{group.category}</h3>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
