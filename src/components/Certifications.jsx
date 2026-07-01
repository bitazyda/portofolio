import { useEffect, useRef } from 'react'
import './Certifications.css'

const certifications = [
  {
    title: 'Digital Skill Fair 8.0 - Data Science',
    issuer: 'Dibimbing.id',
    year: '2022',
    image: '/cert1.png',
    credential: 'https://drive.google.com/file/d/1aRnOwERhf4dsgWLrWMWRQKlafXAtdPQf/view?usp=sharing',
  },
  {
    title: 'Intro to Data Analytics',
    issuer: 'RevoU',
    year: '2023',
    image: '/cert2.png',
    credential: 'https://drive.google.com/file/d/1fydCpeHFI90NQuqoPU8ec1mfkTBq4gyp/view?usp=sharing',
  },
  {
    title: 'Kickstart Data Science Journey',
    issuer: 'Rakamin Academy',
    year: '2023',
    image: '/cert3.png',
    credential: 'https://drive.google.com/file/d/1Uk410a6X1nZm-Kq1FIARQ-8QaFDi13w5/view?usp=sharing',
  },
  {
    title: 'Data Science Track',
    issuer: 'Startup Campus',
    year: '2023',
    image: '/cert4.png',
    credential: 'https://drive.google.com/file/d/1ogH8DdGVabPy2AXqToUD_lSoE7PBtzfO/view?usp=sharing',
  },
  {
    title: 'Data Analyst untuk Pemula',
    issuer: 'Kelas.Work',
    year: '2023',
    image: '/cert5.png',
    credential: 'https://drive.google.com/file/d/1VCA15FGv--tlURqXogVQzh4O-sOLEVW_/view?usp=sharing',
  },
  {
    title: 'Novo Club Leadership Bootcamp',
    issuer: 'PT Paragon Technology and Innovation',
    year: '2023',
    image: '/cert6.png',
    credential: 'https://drive.google.com/file/d/1T_BtSRH_tWJvlPvfijqrTOoXAfOGPj8P/view?usp=sharing',
  },
  {
    title: 'Future Mandirian Excellence (ME)',
    issuer: 'Bank Mandiri',
    year: '2024',
    image: '/cert7.png',
    credential: 'https://drive.google.com/file/d/1yDnvYvi_xujrf4cwSku4ML_IVzMSVpDs/view?usp=sharing',
  },
  {
    title: 'My Digital Academy National Bootcamp',
    issuer: 'Bank Mandiri',
    year: '2025',
    image: '/cert8.png',
    credential: 'https://drive.google.com/file/d/1ByYJUpUOfKfpCpRWOLa4nxtpbF5cbLiL/view?usp=sharing',
  },
]

function Certifications() {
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
    <section id="certifications" ref={ref}>
      <div className="container">
        <h2 className="section-title">My <span>Certifications</span></h2>
        <div className="title-divider" />

        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <a
              key={i}
              href={cert.credential || '#'}
              target="_blank"
              rel="noreferrer"
              className="cert-card"
            >
              <img src={cert.image} alt={cert.title} className="cert-img" />
              <div className="cert-info">
                <p className="cert-title">{cert.title}</p>
                <p className="cert-issuer">{cert.issuer} · {cert.year}</p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Certifications