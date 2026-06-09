function Home({ username }) {
  return (
    <section>
      <h2>Bienvenido a FastDrive</h2>
      <p>Hola, <strong>{username || 'cliente'}</strong>. Explora las mejores ofertas de carros disponibles hoy.</p>
      <div className="feature-grid">
        <article>
          <h3>Autos nuevos</h3>
          <p>Modelos modernos con financiamiento y entrega rápida.</p>
        </article>
        <article>
          <h3>Promociones</h3>
          <p>Descuentos exclusivos y planes especiales para compradores.</p>
        </article>
        <article>
          <h3>Soporte 24/7</h3>
          <p>Asistencia personalizada para elegir el auto ideal.</p>
        </article>
      </div>
      <p>Usa esta pantalla principal para navegar entre vehículos, revisar ofertas y gestionar tus pedidos.</p>
    </section>
  );
}

export default Home;
