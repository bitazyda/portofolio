import { useEffect, useRef } from 'react'
import './About.css'

const education = [
  {
    period: 'Aug 2021 - March 2025',
    school: 'Diponegoro University',
    detail: 'Bachelor Degree, Statistics, Faculty of Science & Mathematics',
    courses: 'Explorative Data Analysis, Programming Algorithms, Systems Information Management, Forecasting Methods, Risk Management, etc.',
  },
  {
    period: 'Aug 2023 - Dec 2023',
    school: 'Startup Campus',
    detail: 'Data Science Bootcamp',
    courses: 'Statistics, Data Visualization, Machine Learning, Model Performance Analytics, Python, SQL',
  },
  {
    period: 'June 2026 - Present',
    school: 'Korean Asean Digital Academy',
    detail: 'AI, IT, and Software Development Training',
    courses: 'AI Ethics, Data Analysis, Web Development, Back-End Systems, DevOps, UI/UX Design, and Cloud Services.',
  },
]

function About() {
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
    <section id="about" ref={ref}>
      <div className="container about-grid">

        <div className="about-col">
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="title-divider" />
          <p>
            I am a Statistics graduate with a strong interest in data analysis, machine learning,
            and data-driven problem solving. Throughout my academic and professional journey,
            I have gained practical experience through research, organizational activities,
            and internships, allowing me to apply analytical skills to real-world challenges.
          </p>
          <p>
            My technical expertise is strengthened by both research and project experience.
            I published an IEEE conference paper based on my undergraduate thesis, which focused
            on stock trend prediction for financial forecasting using a stacking ensemble of
            XGBoost and SVM models. These experiences have enhanced my proficiency in Python,
            data analysis, and machine learning while strengthening my critical thinking and
            ability to transform complex data into actionable insights.
          </p>
        </div>

        <div className="about-col">
          <h2 className="section-title"><span>Education</span></h2>
          <div className="title-divider" />
          <div className="edu-list">
            {education.map((edu, i) => (
              <div key={i} className="edu-item">
                <p className="edu-period">{edu.period}</p>
                <p className="edu-school">{edu.school}</p>
                <p className="edu-detail">{edu.detail}</p>
                <p className="edu-courses">Relevant Coursework: {edu.courses}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default About