import { useState } from 'react';

function AddCar({ onAddCar }) {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [price, setPrice] = useState('');
  const [type, setType] = useState('Deportivo');
  const [hp, setHp] = useState('');
  const [transmision, setTransmision] = useState('Automático');
  const [fuel, setFuel] = useState('Eléctrico');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!brand.trim() || !model.trim() || !price || !hp) return;

    const newCar = {
      id: Date.now(),
      brand: brand.trim(),
      model: model.trim(),
      year: parseInt(year),
      price: parseFloat(price),
      type,
      hp: parseInt(hp),
      transmision,
      fuel,
      description: description.trim()
    };

    onAddCar(newCar);

    // Reset fields
    setBrand('');
    setModel('');
    setYear(new Date().getFullYear());
    setPrice('');
    setType('Deportivo');
    setHp('');
    setTransmision('Automático');
    setFuel('Eléctrico');
    setDescription('');
  };

  return (
    <div className="fade-in">
      {/* View Header */}
      <div className="view-header">
        <div className="view-title-area">
          <h2>Registrar Nuevo Vehículo</h2>
          <p>Añade un auto premium al inventario de FastDrive disponible para la venta</p>
        </div>
      </div>

      <div style={{ maxWidth: '680px', margin: '0 auto', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '36px', boxShadow: 'var(--shadow-lg)' }}>
        <form onSubmit={handleSubmit} style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="brand">Marca</label>
            <div className="input-container">
              <input
                id="brand"
                type="text"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="ej. Porsche"
                className="input-premium"
                style={{ paddingLeft: '16px' }}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="model">Modelo</label>
            <div className="input-container">
              <input
                id="model"
                type="text"
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="ej. Taycan S"
                className="input-premium"
                style={{ paddingLeft: '16px' }}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="year">Año</label>
            <div className="input-container">
              <input
                id="year"
                type="number"
                required
                min="1900"
                max={new Date().getFullYear() + 2}
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="input-premium"
                style={{ paddingLeft: '16px' }}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="price">Precio (USD)</label>
            <div className="input-container">
              <input
                id="price"
                type="number"
                required
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="ej. 85000"
                className="input-premium"
                style={{ paddingLeft: '16px' }}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="type">Categoría</label>
            <select
              id="type"
              className="select-premium"
              value={type}
              onChange={(e) => setType(e.target.value)}
              style={{ paddingLeft: '16px', backgroundPosition: 'right 16px center' }}
            >
              <option value="Deportivo">Deportivo</option>
              <option value="Eléctrico">Eléctrico</option>
              <option value="SUV">SUV</option>
              <option value="Sedán">Sedán</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="hp">Caballos de Fuerza (HP)</label>
            <div className="input-container">
              <input
                id="hp"
                type="number"
                required
                min="10"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
                placeholder="ej. 450"
                className="input-premium"
                style={{ paddingLeft: '16px' }}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="transmision">Transmisión</label>
            <select
              id="transmision"
              className="select-premium"
              value={transmision}
              onChange={(e) => setTransmision(e.target.value)}
              style={{ paddingLeft: '16px', backgroundPosition: 'right 16px center' }}
            >
              <option value="Automático">Automático</option>
              <option value="Manual">Manual</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="fuel">Combustible</label>
            <select
              id="fuel"
              className="select-premium"
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              style={{ paddingLeft: '16px', backgroundPosition: 'right 16px center' }}
            >
              <option value="Eléctrico">Eléctrico</option>
              <option value="Gasolina">Gasolina</option>
              <option value="Híbrido">Híbrido</option>
            </select>
          </div>

          <div className="form-group" style={{ gridColumn: 'span 2', marginBottom: 0 }}>
            <label htmlFor="description">Descripción Técnica / Resumen</label>
            <textarea
              id="description"
              required
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Escribe detalles sobre la aceleración, rendimiento de batería/combustible, equipamiento interior, etc."
              className="input-premium"
              style={{ paddingLeft: '16px', borderRadius: '14px', resize: 'vertical', minHeight: '80px' }}
            />
          </div>

          <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
            <button type="submit" className="btn-premium" style={{ width: 'auto', padding: '12px 32px' }}>
              Agregar al Inventario
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '16px', height: '16px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddCar;
