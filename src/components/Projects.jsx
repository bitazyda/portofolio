import { useEffect, useRef } from 'react'
import './Projects.css'

const projects = [
  {
    title: 'Heart Disease Classification & Model Evaluation',
    image: '/project1.png',
    description: 'Machine learning analytics project for predicting heart disease, including exploratory data analysis, model development, performance evaluation, and comparative analysis to identify the most effective predictive model.',
    tags: ['Python', 'Machine Learning', 'Data Analysis'],
    github: 'https://github.com/bitazyda',
    demo: null,
  },
    {
    title: 'Exploration of Stacking Ensemble Learner (SEL) Modelling',
    image: '/project2.png',
    description:'Machine learning research project on stock trend prediction using a stacking ensemble of XGBoost and Support Vector Machine (SVM), including data preprocessing, model development, and performance evaluation.',
    tags: ['Python', 'Machine Learning', 'Data Analysis'],
    github: 'https://github.com/bitazyda',
    demo: null,
  },
  {
    title: 'SPBE E-Government Dashboard',
    image: '/project3.png',
    description: 'Interactive dashboard for monitoring and evaluating e-government implementation at DPR RI, integrating multiple data sources to visualize KPIs related to digital governance and IT infrastructure.',
    tags: ['Looker Studio', 'Data Visualization', 'Data Analysis'],
    github: 'https://github.com/bitazyda',
    demo: null,
  },
  {
    title: 'Mortgage Portfolio Dashboard',
    image: '/project4.png',
    description: 'Excel-based dashboard for banking mortgage division consolidating multi-period data (pipeline, approval rate, outstanding financing), improving monitoring efficiency by 30–40%.',
    tags: ['Excel', 'Dashboard', 'Financial Analysis', 'Looker Studio', 'Data Visualization'],
    github: 'https://github.com/bitazyda',
    demo: null,
  },
]

function Projects() {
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
    <section id="projects" ref={ref}>
      <div className="container">
        <h2 className="section-title">My <span>Projects</span></h2>
        <div className="title-divider" />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={i} className="project-card">

              {project.image && (
              <img src={project.image} alt={project.title} className="project-img" />
              )}
              <div className="project-top">
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live Demo">
                      🔗
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>

            </div>
          ))}
        </div>

        <div className="projects-footer">
          <a href="https://github.com/bitazyda" target="_blank" rel="noreferrer" className="btn-outline">
            View All on GitHub →
          </a>
        </div>

      </div>
    </section>
  )
}

export default Projects
