import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero visible"> 
      <div className="container hero-inner">

        <div className="hero-text">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">Bita Azizy<br /><span>Hamida</span></h1>
          <p className="hero-title">Data Analyst | Data Scientist</p>
          <p className="hero-desc">
            Passionate about turning raw data into meaningful insights.
            Building data-driven solutions using Python, SQL, and modern analytical techniques to support informed business decisions.
          </p>

          <div className="hero-buttons">
            <a href="/CV_Bita.pdf" download className="btn-primary">
              ↓ Download CV
            </a>
            <a href="#projects" className="btn-outline">
              View Projects →
            </a>
          </div>

          <div className="hero-social">
            <a href="https://github.com/bitazyda" target="_blank" rel="noreferrer" aria-label="GitHub">
              <img src="/icon-github.png" alt="github" className="hero-social-icon" />
            </a>
            <a href="https://www.linkedin.com/in/bita-azizy-hamida/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <img src="/icon-linkedin.png" alt="linkedin" className="hero-social-icon" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img src="/foto.jpeg" alt="Bita Azizy Hamida" className="hero-photo" />
        </div>
      </div>
    </section>
  )
}

export default Hero
