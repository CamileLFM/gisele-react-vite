import React from 'react'

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Design de Sobrancelhas',
      description: 'Modelagem personalizada com base no formato do seu rosto',
      price: 'A partir de R$ 80',
      features: ['Análise facial completa', 'Design personalizado', 'Remoção de pelos', 'Finalização com pinça']
    },
    {
      id: 2,
      title: 'Micropigmentação',
      description: 'Técnica semi-permanente para preenchimento natural',
      price: 'A partir de R$ 300',
      features: ['Duração de 1-2 anos', 'Aspecto natural', 'Técnica fio a fio', 'Retoque incluso']
    },
    {
      id: 3,
      title: 'Henna Premium',
      description: 'Coloração natural com henna de alta qualidade',
      price: 'A partir de R$ 120',
      features: ['Henna importada', 'Duração 15-20 dias', 'Cores naturais', 'Hidratação inclusa']
    },
    {
      id: 4,
      title: 'Pacote Completo',
      description: 'Design + micropigmentação + manutenção',
      price: 'A partir de R$ 450',
      features: ['3 sessões inclusas', 'Design personalizado', 'Micropigmentação', '1 retoque gratuito']
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Meus Serviços</h2>
        <p className="section-description">
          Técnicas especializadas para realçar sua beleza natural
        </p>
        
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-header">
                <h3 className="service-title">{service.title}</h3>
                <span className="service-price">{service.price}</span>
              </div>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <button className="service-cta">Agendar Agora</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services