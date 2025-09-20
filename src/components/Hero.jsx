import React from 'react'

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Transforme seu olhar com 
            <span className="highlight"> sobrancelhas perfeitas</span>
          </h1>
          <p className="hero-description">
            Designer de sobrancelhas especializada em realçar a beleza natural do seu rosto. 
            Técnicas modernas, atendimento personalizado e resultados que encantam.
          </p>
          <button onClick={scrollToContact} className="cta-button">
            Agendar Consulta
          </button>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <span>Sua foto profissional aqui</span>
          </div>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat">
          <span className="stat-number">500+</span>
          <span className="stat-label">Clientes Satisfeitas</span>
        </div>
        <div className="stat">
          <span className="stat-number">3</span>
          <span className="stat-label">Anos de Experiência</span>
        </div>
        <div className="stat">
          <span className="stat-number">100%</span>
          <span className="stat-label">Dedicação</span>
        </div>
      </div>
    </section>
  )
}

export default Hero