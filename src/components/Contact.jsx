import { useState } from 'react';

function Contact({ onContactSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    onContactSubmit({
      name: name.trim(),
      email: email.trim(),
      message: message.trim()
    });

    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="fade-in">
      {/* View Header */}
      <div className="view-header">
        <div className="view-title-area">
          <h2>Ponte en Contacto</h2>
          <p>Estamos aquí para ayudarte a encontrar el auto de tus sueños o resolver tus dudas</p>
        </div>
      </div>

      <div className="contact-grid">
        {/* Contact info side */}
        <section className="contact-info-cards">
          <div className="contact-info-card">
            <div className="contact-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '22px', height: '22px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1 1 15 0Z" />
              </svg>
            </div>
            <div className="contact-info-details">
              <h4>Nuestra Sucursal Principal</h4>
              <p>Coronado 1136<br />Durango,DGO, CP 34030</p>
            </div>
          </div>

          <div className="contact-info-card cyan">
            <div className="contact-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '22px', height: '22px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.127-4.1-6.929-6.927l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>
            </div>
            <div className="contact-info-details">
              <h4>Línea de Atención Telefónica</h4>
              <p>Tel: +52 (618) 1289176<br />Lunes a Sábado: 9:00 AM - 7:00 PM</p>
            </div>
          </div>

          <div className="contact-info-card amber">
            <div className="contact-info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '22px', height: '22px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </div>
            <div className="contact-info-details">
              <h4>Correo de Soporte y Ventas</h4>
              <p>contacto@fastdrive.com<br />Respuesta garantizada en menos de 24 horas hábiles.</p>
            </div>
          </div>
        </section>

        {/* Contact form side */}
        <section className="contact-form-panel">
          <h3>Envíanos un Mensaje</h3>
          <p>Si tienes alguna solicitud especial o cotización específica, escríbenos y un ejecutivo se pondrá en contacto contigo.</p>
          <form onSubmit={handleSubmit} style={{ margin: 0, gap: '16px' }}>
            
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="contactName">Nombre Completo</label>
              <div className="input-container">
                <input
                  id="contactName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre completo"
                  className="input-premium"
                  style={{ paddingLeft: '16px' }}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="contactEmail">Correo Electrónico</label>
              <div className="input-container">
                <input
                  id="contactEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@correo.com"
                  className="input-premium"
                  style={{ paddingLeft: '16px' }}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="contactMessage">Mensaje</label>
              <textarea
                id="contactMessage"
                required
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe aquí tu consulta o propuesta..."
                className="input-premium"
                style={{ padding: '12px 16px', borderRadius: '14px', resize: 'vertical', minHeight: '100px' }}
              />
            </div>

            <button type="submit" className="btn-premium" style={{ marginTop: '8px' }}>
              Enviar Mensaje
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '16px', height: '16px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
              </svg>
            </button>

          </form>
        </section>
      </div>
    </div>
  );
}

export default Contact;
