import React, { useState, useEffect } from 'react'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Maria Silva',
      text: 'Incrível! A Gisele transformou completamente minhas sobrancelhas. Nunca me senti tão confiante!',
      rating: 5,
      location: 'São Paulo, SP'
    },
    {
      id: 2,
      name: 'Ana Costa',
      text: 'Profissional excepcional! O resultado superou todas as minhas expectativas. Recomendo para todas!',
      rating: 5,
      location: 'Rio de Janeiro, RJ'
    },
    {
      id: 3,
      name: 'Juliana Santos',
      text: 'A micropigmentação ficou perfeita! Natural e exatamente como eu queria. Muito obrigada!',
      rating: 5,
      location: 'Belo Horizonte, MG'
    },
    {
      id: 4,
      name: 'Patricia Lima',
      text: 'Atendimento impecável e resultado maravilhoso. A Gisele é uma artista!',
      rating: 5,
      location: 'Salvador, BA'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>
        ★
      </span>
    ))
  }

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2 className="section-title">O que minhas clientes dizem</h2>
        
        <div className="testimonials-carousel">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="stars">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>
              <blockquote>
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              <div className="testimonial-author">
                <strong>{testimonials[currentTestimonial].name}</strong>
                <span>{testimonials[currentTestimonial].location}</span>
              </div>
            </div>
          </div>
          
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>

        <div className="testimonials-stats">
          <div className="stat-item">
            <span className="stat-number">4.9/5</span>
            <span className="stat-label">Avaliação Média</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">200+</span>
            <span className="stat-label">Avaliações</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Recomendação</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials