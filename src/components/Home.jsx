import { useState } from 'react';

function Home({ username, cars, onDeleteCar, onScheduleTestDrive }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState('none');
  const [selectedCar, setSelectedCar] = useState(null);
  
  // Test drive booking form state
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingDate, setBookingDate] = useState('');

  // Enviar el formulario de prueba de manejo
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim() || !bookingDate) return;
    
    onScheduleTestDrive({
      carModel: `${selectedCar.brand} ${selectedCar.model}`,
      date: bookingDate,
      name: bookingName
    });

    // Reset fields & close modal
    setBookingName('');
    setBookingEmail('');
    setBookingDate('');
    setSelectedCar(null);
  };

  // Filtrado y Ordenamiento
  const filteredCars = cars.filter((car) => {
    const matchesSearch = 
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (car.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || car.type.toLowerCase() === selectedType.toLowerCase();
    const matchesBrand = selectedBrand === 'all' || car.brand.toLowerCase() === selectedBrand.toLowerCase();
    return matchesSearch && matchesType && matchesBrand;
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'year-desc') return b.year - a.year;
    return 0;
  });

  // Lista única de marcas para el filtro selector
  const availableBrands = Array.from(new Set(cars.map(c => c.brand)));

  return (
    <div className="fade-in">
      {/* View Header */}
      <div className="view-header">
        <div className="view-title-area">
          <h2>Catálogo de Vehículos</h2>
          <p>Bienvenido de nuevo, <strong>{username || 'Asesor'}</strong>. Administra y oferta los mejores autos del mercado.</p>
        </div>
      </div>

      {/* Filters bar */}
      <section className="filters-bar">
        <div className="search-filter">
          <input 
            type="text" 
            placeholder="Buscar por marca, modelo o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
          </svg>
        </div>

        <div className="dropdown-filters">
          <select 
            className="select-premium"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="all">Todos los tipos</option>
            <option value="deportivo">Deportivos</option>
            <option value="electrico">Eléctricos</option>
            <option value="suv">SUVs</option>
            <option value="sedan">Sedanes</option>
          </select>

          <select 
            className="select-premium"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
          >
            <option value="all">Todas las marcas</option>
            {availableBrands.map((brand, i) => (
              <option key={i} value={brand.toLowerCase()}>{brand}</option>
            ))}
          </select>

          <select 
            className="select-premium"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="none">Ordenar por</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="year-desc">Año: Más Reciente</option>
          </select>
        </div>
      </section>

      {/* Grid of Cars */}
      {sortedCars.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 24px', background: 'var(--bg-card)', borderRadius: '22px', border: '1px solid var(--border-color)' }}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" style={{ width: '48px', height: '48px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
          <h3>No se encontraron vehículos</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', fontSize: '0.9rem' }}>Intenta ajustar tus filtros o buscar con otro término.</p>
        </div>
      ) : (
        <section className="cars-grid">
          {sortedCars.map((car) => (
            <article className="car-card" key={car.id}>
              <div className="car-image-container">
                <span className={`car-badge ${car.type.toLowerCase()}`}>{car.type}</span>
                <div className="car-image-fallback">
                  <div className="car-image-glow" style={{ background: car.type.toLowerCase() === 'deportivo' ? 'rgba(244,63,94,0.2)' : car.type.toLowerCase() === 'electrico' ? 'rgba(6,182,212,0.2)' : 'rgba(59,130,246,0.2)' }}></div>
                  
                  {/* Inline Car Vector Illustrations tailored to type */}
                  <svg className="car-svg-icon" viewBox="0 0 24 24" fill="currentColor">
                    {car.type.toLowerCase() === 'deportivo' ? (
                      <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-6c0-1.66-1.34-3-3-3zm-12 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm11 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zM5 12h14v-2c0-.55-.45-1-1-1H6c-.55 0-1 .45-1 1v2z" />
                    ) : car.type.toLowerCase() === 'electrico' ? (
                      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.27-3.82c.08-.24.3-.41.56-.41h10.33c.26 0 .48.17.56.41L19 11H5zm6.5-1h1v3h-1zM9.5 9h1v3h-1zm4 0h1v3h-1z" />
                    ) : car.type.toLowerCase() === 'suv' ? (
                      <path d="M17 5H7a3 3 0 0 0-3 3v7H2v2h2a3 3 0 0 0 6 0h4a3 3 0 0 0 6 0h2v-2h-2V8a3 3 0 0 0-3-3zm-9 12c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm8 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2.5-5H5.5V8.5C5.5 7.67 6.17 7 7 7h10c.83 0 1.5.67 1.5 1.5V12z" />
                    ) : (
                      <path d="M21 10.12h-1.68V8.65c0-.91-.74-1.65-1.65-1.65H6.33c-.91 0-1.65.74-1.65 1.65v1.47H3c-1.1 0-2 .9-2 2v4.88h1.8c0 1.22.99 2.21 2.21 2.21s2.21-.99 2.21-2.21h7.56c0 1.22.99 2.21 2.21 2.21s2.21-.99 2.21-2.21H23v-4.88c0-1.1-.9-2-2-2zM5.01 18.06c-.5 0-.91-.41-.91-.91s.41-.91.91-.91.91.41.91.91-.41.91-.91.91zm13.98 0c-.5 0-.91-.41-.91-.91s.41-.91.91-.91.91.41.91.91-.41.91-.91.91zM4.32 11.12v-2.47c0-.36.29-.65.65-.65h14.06c.36 0 .65.29.65.65v2.47H4.32z" />
                    )}
                  </svg>
                </div>
              </div>

              <div className="car-card-content">
                <div className="car-brand-model">
                  <div>
                    <span className="car-brand">{car.brand}</span>
                    <h3 className="car-model">{car.model}</h3>
                  </div>
                  <span className="car-year">{car.year}</span>
                </div>

                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineBreak: 'strict', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '36px', marginBottom: '14px' }}>
                  {car.description || 'Vehículo de altas prestaciones, confort inigualable y tecnología de última generación.'}
                </p>

                <div className="car-specs">
                  <div className="spec-item">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
                    </svg>
                    <span className="spec-value">{car.hp || 'N/A'} HP</span>
                  </div>
                  <div className="spec-item">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                    <span className="spec-value">{car.transmision || 'Aut.'}</span>
                  </div>
                  <div className="spec-item">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                    </svg>
                    <span className="spec-value">{car.fuel || 'Gasolina'}</span>
                  </div>
                </div>

                <div className="car-price-row">
                  <div className="car-price">
                    <span className="price-label">Precio</span>
                    <span className="price-value">${car.price.toLocaleString()}</span>
                  </div>
                  <div className="car-card-actions">
                    <button 
                      onClick={() => setSelectedCar(car)}
                      className="btn-card-action btn-card-details"
                    >
                      Ver Detalles
                    </button>
                    {/* Delete button (only dynamic for added or all depending on requirement, let's keep all editable) */}
                    <button 
                      onClick={() => onDeleteCar(car.id)}
                      className="btn-card-action btn-card-delete"
                      title="Eliminar vehículo"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '15px', height: '15px' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Details Sheet Modal */}
      {selectedCar && (
        <div className="modal-overlay" onClick={() => setSelectedCar(null)}>
          <div className="modal-content-premium" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close-btn"
              onClick={() => setSelectedCar(null)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '18px', height: '18px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="modal-body-scroll">
              <div className="modal-hero">
                <div className="car-image-glow" style={{ background: selectedCar.type.toLowerCase() === 'deportivo' ? 'rgba(244,63,94,0.3)' : selectedCar.type.toLowerCase() === 'electrico' ? 'rgba(6,182,212,0.3)' : 'rgba(59,130,246,0.3)' }}></div>
                
                {/* SVG Car Render tailored to details */}
                <svg className="modal-hero-icon" viewBox="0 0 24 24" fill="currentColor">
                  {selectedCar.type.toLowerCase() === 'deportivo' ? (
                    <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-6c0-1.66-1.34-3-3-3zm-12 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm11 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zM5 12h14v-2c0-.55-.45-1-1-1H6c-.55 0-1 .45-1 1v2z" />
                  ) : selectedCar.type.toLowerCase() === 'electrico' ? (
                    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.27-3.82c.08-.24.3-.41.56-.41h10.33c.26 0 .48.17.56.41L19 11H5zm6.5-1h1v3h-1zM9.5 9h1v3h-1zm4 0h1v3h-1z" />
                  ) : selectedCar.type.toLowerCase() === 'suv' ? (
                    <path d="M17 5H7a3 3 0 0 0-3 3v7H2v2h2a3 3 0 0 0 6 0h4a3 3 0 0 0 6 0h2v-2h-2V8a3 3 0 0 0-3-3zm-9 12c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm8 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2.5-5H5.5V8.5C5.5 7.67 6.17 7 7 7h10c.83 0 1.5.67 1.5 1.5V12z" />
                  ) : (
                    <path d="M21 10.12h-1.68V8.65c0-.91-.74-1.65-1.65-1.65H6.33c-.91 0-1.65.74-1.65 1.65v1.47H3c-1.1 0-2 .9-2 2v4.88h1.8c0 1.22.99 2.21 2.21 2.21s2.21-.99 2.21-2.21h7.56c0 1.22.99 2.21 2.21 2.21s2.21-.99 2.21-2.21H23v-4.88c0-1.1-.9-2-2-2zM5.01 18.06c-.5 0-.91-.41-.91-.91s.41-.91.91-.91.91.41.91.91-.41.91-.91.91zm13.98 0c-.5 0-.91-.41-.91-.91s.41-.91.91-.91.91.41.91.91-.41.91-.91.91zM4.32 11.12v-2.47c0-.36.29-.65.65-.65h14.06c.36 0 .65.29.65.65v2.47H4.32z" />
                  )}
                </svg>
              </div>

              <div className="modal-details-grid">
                {/* Details column */}
                <div className="modal-info-col">
                  <span className="brand">{selectedCar.brand}</span>
                  <h3>{selectedCar.model}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 0 16px' }}>
                    <span className="car-year">{selectedCar.year}</span>
                    <span className={`car-badge ${selectedCar.type.toLowerCase()}`} style={{ position: 'static', boxShadow: 'none' }}>
                      {selectedCar.type}
                    </span>
                  </div>
                  <p className="modal-description">
                    {selectedCar.description || 'Vehículo de rendimiento de vanguardia, diseñado con los más altos estándares de calidad, confort superior y tecnología automotriz de última generación para brindar una experiencia de manejo inolvidable.'}
                  </p>

                  <div className="specs-grid-details">
                    <div className="spec-detail-box">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                      </svg>
                      <div className="spec-detail-info">
                        <span className="spec-detail-label">Potencia</span>
                        <span className="spec-detail-val">{selectedCar.hp || '300'} HP</span>
                      </div>
                    </div>
                    <div className="spec-detail-box">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                      </svg>
                      <div className="spec-detail-info">
                        <span className="spec-detail-label">Transmisión</span>
                        <span className="spec-detail-val">{selectedCar.transmision || 'Aut.'}</span>
                      </div>
                    </div>
                    <div className="spec-detail-box">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
                      </svg>
                      <div className="spec-detail-info">
                        <span className="spec-detail-label">Combustible</span>
                        <span className="spec-detail-val">{selectedCar.fuel || 'Gasolina'}</span>
                      </div>
                    </div>
                    <div className="spec-detail-box">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6c-2.485 0-4.5 2.015-4.5 4.5S9.515 15 12 15s4.5-2.015 4.5-4.5S14.485 6 12 6zm0 0V3m0 12v3m0-9H9m6 0h-3" />
                      </svg>
                      <div className="spec-detail-info">
                        <span className="spec-detail-label">Precio Final</span>
                        <span className="spec-detail-val" style={{ color: 'var(--accent-emerald)', fontWeight: '800' }}>
                          ${selectedCar.price.toLocaleString()} USD
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Booking column */}
                <div className="modal-scheduler-col">
                  <h4>Agenda una Prueba</h4>
                  <p>Completa tus datos para programar un test drive personalizado con un asesor de FastDrive.</p>
                  <form onSubmit={handleBookingSubmit} style={{ margin: 0, gap: '12px' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label htmlFor="bookingName">Nombre Completo</label>
                      <div className="input-container">
                        <input
                          id="bookingName"
                          type="text"
                          required
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          placeholder="Tu nombre completo"
                          className="input-premium"
                          style={{ padding: '10px 12px 10px 38px', fontSize: '0.85rem' }}
                        />
                        <svg className="input-icon" style={{ left: '12px', width: '15px', height: '15px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                        </svg>
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label htmlFor="bookingEmail">Email</label>
                      <div className="input-container">
                        <input
                          id="bookingEmail"
                          type="email"
                          required
                          value={bookingEmail}
                          onChange={(e) => setBookingEmail(e.target.value)}
                          placeholder="ejemplo@correo.com"
                          className="input-premium"
                          style={{ padding: '10px 12px 10px 38px', fontSize: '0.85rem' }}
                        />
                        <svg className="input-icon" style={{ left: '12px', width: '15px', height: '15px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                        </svg>
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label htmlFor="bookingDate">Fecha Preferida</label>
                      <div className="input-container">
                        <input
                          id="bookingDate"
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="input-premium"
                          style={{ padding: '10px 12px 10px 38px', fontSize: '0.85rem' }}
                        />
                        <svg className="input-icon" style={{ left: '12px', width: '15px', height: '15px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Z" />
                        </svg>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="btn-premium" 
                      style={{ padding: '10px', fontSize: '0.85rem', marginTop: '10px' }}
                    >
                      Programar Cita
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
