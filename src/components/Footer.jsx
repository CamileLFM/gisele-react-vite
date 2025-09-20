import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <img src="/logo.jpg" alt="Gisele Galvão" className="footer-logo" />
            <h3>Gisele Galvão</h3>
            <p>Designer de Sobrancelhas</p>
            <p>Transformando olhares com técnica e arte</p>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4>Navegação</h4>
              <ul>
                <li><a href="#hero">Início</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#services">Serviços</a></li>
                <li><a href="#testimonials">Depoimentos</a></li>
                <li><a href="#contact">Contato</a></li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Serviços</h4>
              <ul>
                <li>Design de Sobrancelhas</li>
                <li>Micropigmentação</li>
                <li>Henna Premium</li>
                <li>Pacotes Especiais</li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Contato</h4>
              <ul>
                <li>📱 (11) 99999-9999</li>
                <li>📧 contato@giselegalvao.com</li>
                <li>📍 São Paulo, SP</li>
                <li>🕒 Seg-Sab: 9h-18h</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social">
            <a href="https://instagram.com/gisele.galvao" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
          <p>&copy; 2025 Gisele Galvão. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer