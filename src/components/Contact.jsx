import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório'
    if (!formData.email.trim()) newErrors.email = 'Email é obrigatório'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido'
    if (!formData.phone.trim()) newErrors.phone = 'Telefone é obrigatório'
    if (!formData.service) newErrors.service = 'Selecione um serviço'
    if (!formData.message.trim()) newErrors.message = 'Mensagem é obrigatória'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    
    // Simulating API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSubmitMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.')
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      })
    } catch (error) {
      setSubmitMessage(`Erro ao enviar mensagem. Tente novamente. ${error}`)
    }
    
    setIsSubmitting(false)
  }

  const whatsappNumber = "5511999999999" // Replace with actual number
  const instagramHandle = "gisele.galvao" // Replace with actual handle

  const openWhatsApp = () => {
    const message = encodeURIComponent("Olá! Gostaria de agendar uma consulta para design de sobrancelhas.")
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
  }

  const openInstagram = () => {
    window.open(`https://instagram.com/${instagramHandle}`, '_blank')
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Entre em Contato</h2>
        <p className="section-description">
          Agende sua consulta e transforme seu olhar
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <h3>Atendimento Personalizado</h3>
              <p>Cada cliente é única, por isso oferecemos um atendimento completamente personalizado para suas necessidades.</p>
            </div>

            <div className="info-card">
              <h3>Localização</h3>
              <p>Atendimento em studio próprio no centro de São Paulo, com toda segurança e conforto que você merece.</p>
            </div>

            <div className="info-card">
              <h3>Horários</h3>
              <p>Segunda a Sábado: 9h às 18h<br />Domingo: Mediante agendamento</p>
            </div>

            <div className="social-links">
              <button onClick={openWhatsApp} className="social-btn whatsapp">
                <span className="icon">📱</span>
                WhatsApp
              </button>
              <button onClick={openInstagram} className="social-btn instagram">
                <span className="icon">📸</span>
                Instagram
              </button>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nome Completo *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Telefone/WhatsApp *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="service">Serviço de Interesse *</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={errors.service ? 'error' : ''}
              >
                <option value="">Selecione um serviço</option>
                <option value="design">Design de Sobrancelhas</option>
                <option value="micropigmentacao">Micropigmentação</option>
                <option value="henna">Henna Premium</option>
                <option value="pacote">Pacote Completo</option>
              </select>
              {errors.service && <span className="error-message">{errors.service}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensagem *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className={errors.message ? 'error' : ''}
                placeholder="Conte-me sobre suas expectativas e preferências..."
              ></textarea>
              {errors.message && <span className="error-message">{errors.message}</span>}
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Agendar Consulta'}
            </button>

            {submitMessage && (
              <div className={`submit-message ${submitMessage.includes('sucesso') ? 'success' : 'error'}`}>
                {submitMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact