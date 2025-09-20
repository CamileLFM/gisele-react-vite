import React, { useState } from 'react'

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const portfolioItems = [
    { id: 1, title: 'Design Natural', description: 'Sobrancelhas com aspecto natural e harmonioso' },
    { id: 2, title: 'Micropigmentação', description: 'Técnica de micropigmentação para preenchimento duradouro' },
    { id: 3, title: 'Design Estruturado', description: 'Formato bem definido para rostos angulares' },
    { id: 4, title: 'Correção e Alinhamento', description: 'Correção de assimetrias e alinhamento perfeito' },
    { id: 5, title: 'Henna Artística', description: 'Coloração natural com henna de alta qualidade' },
    { id: 6, title: 'Design Personalizado', description: 'Formato único baseado na estrutura facial' }
  ]

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2 className="section-title">Meu Portfolio</h2>
        <p className="section-description">
          Confira alguns dos meus trabalhos e se inspire para sua transformação
        </p>
        
        <div className="portfolio-grid">
          {portfolioItems.map(item => (
            <div 
              key={item.id} 
              className="portfolio-item"
              onClick={() => setSelectedImage(item)}
            >
              <div className="portfolio-image">
                <div className="image-placeholder">
                  <span>Antes & Depois {item.id}</span>
                </div>
              </div>
              <div className="portfolio-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="modal" onClick={() => setSelectedImage(null)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedImage(null)}>&times;</button>
              <div className="image-placeholder modal-image">
                <span>Visualização ampliada - {selectedImage.title}</span>
              </div>
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Portfolio