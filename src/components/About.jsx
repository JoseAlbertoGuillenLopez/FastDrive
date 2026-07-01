function About() {
  return (
    <div className="fade-in">
      {/* View Header */}
      <div className="view-header">
        <div className="view-title-area">
          <h2>Sobre FastDrive</h2>
          <p>Líderes en comercialización de vehículos premium y de alto rendimiento</p>
        </div>
      </div>

      <div className="about-grid">
        {/* Story & Core values */}
        <section className="about-text-panel">
          <h3>Nuestra Historia</h3>
          <p>
            Fundado en 2018, **FastDrive** nació con el propósito de simplificar y elevar la experiencia de adquirir un automóvil de alta gama. Seleccionamos cuidadosamente cada pieza de nuestro inventario para garantizar calidad certificada, innovación tecnológica y rendimiento superior.
          </p>
          <p>
            Hoy en día, somos referentes nacionales en la venta de autos deportivos y eléctricos, ofreciendo un servicio de asesoramiento exclusivo, financiamiento a la medida y soporte integral post-venta las 24 horas del día.
          </p>

          <h3 style={{ marginTop: '28px' }}>¿Por qué elegirnos?</h3>
          <div className="about-features">
            <div className="about-feature-box">
              <div className="about-feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '22px', height: '22px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
              </div>
              <div>
                <span className="about-feature-title">Garantía Certificada</span>
                <p className="about-feature-desc">Cada vehículo pasa por una inspección rigurosa de 150 puntos clave antes de exhibirse.</p>
              </div>
            </div>

            <div className="about-feature-box">
              <div className="about-feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '22px', height: '22px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <div>
                <span className="about-feature-title">Líderes en Electrificación</span>
                <p className="about-feature-desc">Contamos con la gama más amplia de autos eléctricos con entrega inmediata y cargador de regalo.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team profiles */}
        <section className="about-team-panel">
          <h3>Nuestro Liderazgo</h3>
          
          <div className="about-team-card">
            <div className="team-avatar">JG</div>
            <div className="team-info">
              <h4>Jose Guillen</h4>
              <span className="role">CEO & Fundador</span>
              <p>Visionario del sector automotriz con más de 15 años de trayectoria liderando concesionarios de lujo.</p>
            </div>
          </div>

          <div className="about-team-card">
            <div className="team-avatar">LJ</div>
            <div className="team-info">
              <h4>Luis Jimenez</h4>
              <span className="role">Director de Operaciones</span>
              <p>Especialista en logística internacional, asegurando que cada vehículo importado llegue en perfectas condiciones.</p>
            </div>
          </div>

          <div className="about-team-card">
            <div className="team-avatar">EL</div>
            <div className="team-info">
              <h4>Edson Lomas</h4>
              <span className="role">Jefe de Servicio Técnico</span>
              <p>Ingeniero electromecánico experto en trenes motrices eléctricos y calibración de vehículos deportivos.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
