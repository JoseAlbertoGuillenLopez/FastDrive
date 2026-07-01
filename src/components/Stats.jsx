import { useState } from 'react';

function Stats({ cars }) {
  const [hoveredDot, setHoveredDot] = useState(null);

  // Calcular distribución de categorías dinámicamente
  const counts = {
    deportivo: 0,
    electrico: 0,
    suv: 0,
    sedan: 0
  };

  cars.forEach(car => {
    const category = (car.type || '').toLowerCase();
    if (counts[category] !== undefined) {
      counts[category]++;
    } else {
      counts.sedan++; // fallback
    }
  });

  const totalCars = cars.length;

  const categoryData = [
    { label: 'Deportivo', count: counts.deportivo, color: '#f43f5e', class: 'deportivo' },
    { label: 'Eléctrico', count: counts.electrico, color: '#06b6d4', class: 'electrico' },
    { label: 'SUV', count: counts.suv, color: '#f59e0b', class: 'suv' },
    { label: 'Sedán', count: counts.sedan, color: '#10b981', class: 'sedan' }
  ].filter(c => c.count > 0);

  // Calcular las porciones del gráfico de dona
  let accumulatedPercent = 0;
  const radius = 40;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius; // ~251.32

  const donutSegments = categoryData.map((cat) => {
    const percent = totalCars > 0 ? cat.count / totalCars : 0;
    const strokeLength = percent * circumference;
    const strokeOffset = circumference - (accumulatedPercent * circumference);
    accumulatedPercent += percent;
    return {
      ...cat,
      strokeLength,
      strokeOffset,
      percentLabel: `${Math.round(percent * 100)}%`
    };
  });

  // Ventas de los últimos 6 meses (datos simulados interactivos)
  const salesData = [
    { month: 'Ene', sales: 4, revenue: 145000 },
    { month: 'Feb', sales: 5, revenue: 198000 },
    { month: 'Mar', sales: 3, revenue: 110000 },
    { month: 'Abr', sales: 7, revenue: 265000 },
    { month: 'May', sales: 9, revenue: 380000 },
    { month: 'Jun', sales: 11, revenue: 475000 }
  ];

  // Coordenadas para el gráfico de línea
  // SVG tiene width 500, height 200
  // Margen: x: 40-460, y: 30-170
  const width = 500;
  const height = 200;
  const minX = 50;
  const maxX = 450;
  const minY = 160; // 0 sales en Y=160
  const maxY = 30;  // max sales (12) en Y=30

  const maxVal = 12;
  const getX = (index) => minX + (index * (maxX - minX)) / (salesData.length - 1);
  const getY = (value) => minY - (value * (minY - maxY)) / maxVal;

  const points = salesData.map((d, i) => ({ x: getX(i), y: getY(d.sales), ...d }));
  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  // Cerrar el path para el área debajo de la curva
  const areaD = totalCars > 0 
    ? `${pathD} L ${points[points.length - 1].x} ${minY} L ${points[0].x} ${minY} Z`
    : '';

  return (
    <div className="fade-in">
      <div className="view-header">
        <div className="view-title-area">
          <h2>Panel de Estadísticas</h2>
          <p>Análisis en tiempo real de rendimiento del concesionario</p>
        </div>
      </div>

      {/* KPI Cards */}
      <section className="stats-kpis">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Ventas (Este Año)</span>
            <div className="kpi-icon-wrapper primary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5 2.25 6m0 0 1.5 1.5M2.25 6h18M3.75 9v.75m0 0a9.75 9.75 0 0 1 5.062 5.062m-5.062-5.062a9.75 9.75 0 0 0 5.062 5.062m0 0h.75m-1.5 0h-.75m.75 0V9m0 6.75h.75m-1.5 0h-.75m.75 0V9M12 9h.75m-1.5 0h-.75m.75 0V9m0 6.75h.75m-1.5 0h-.75m.75 0V9" />
              </svg>
            </div>
          </div>
          <span className="kpi-value">$1,568,000</span>
          <div className="kpi-trend up">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '14px', height: '14px' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
            </svg>
            <span>+14.2% vs mes anterior</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Autos en Inventario</span>
            <div className="kpi-icon-wrapper emerald">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.32-5.126c-.035-.557-.506-.983-1.063-.983H15m-1.875 3h-1.5a1.125 1.125 0 0 1-1.125-1.125V9.75m0 0h5.25c.621 0 1.129.504 1.09 1.124l-.32 5.126c-.035.557-.506.983-1.063.983H12" />
              </svg>
            </div>
          </div>
          <span className="kpi-value">{totalCars}</span>
          <div className="kpi-trend up">
            <span>Activos y disponibles</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Pruebas Agendadas</span>
            <div className="kpi-icon-wrapper cyan">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
              </svg>
            </div>
          </div>
          <span className="kpi-value">42</span>
          <div className="kpi-trend up">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '14px', height: '14px' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
            </svg>
            <span>+28% esta semana</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Visitas Hoy</span>
            <div className="kpi-icon-wrapper amber">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A12.018 12.018 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632v-.109m0-1.118a9.38 9.38 0 0 1 2.625-.372 9.337 9.337 0 0 1 4.121.952 4.125 4.125 0 0 1-7.533 2.493M3.75 18v-.003c0-1.113.285-2.16.786-3.07M12 15.75a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5Z" />
              </svg>
            </div>
          </div>
          <span className="kpi-value">1,894</span>
          <div className="kpi-trend up">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '14px', height: '14px' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
            </svg>
            <span>+8.3% tráfico activo</span>
          </div>
        </div>
      </section>

      {/* Charts section */}
      <div className="stats-charts-row">
        {/* Trend Area Chart */}
        <article className="chart-card">
          <div className="chart-header">
            <h3>Tendencias de Ventas (Mensual)</h3>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Vehículos vendidos</span>
          </div>
          <div className="chart-content">
            <div className="chart-container-svg" style={{ position: 'relative' }}>
              <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid lines */}
                {[0, 3, 6, 9, 12].map((val, idx) => (
                  <g key={idx}>
                    <line x1={minX} y1={getY(val)} x2={maxX} y2={getY(val)} className="grid-line" />
                    <text x={minX - 15} y={getY(val) + 4} className="chart-axis-text" textAnchor="end">
                      {val}
                    </text>
                  </g>
                ))}

                {/* Area under the line */}
                {totalCars > 0 && <path d={areaD} className="chart-area" />}

                {/* Main line */}
                {totalCars > 0 && <path d={pathD} className="chart-line" />}

                {/* Dots and interactive hover triggers */}
                {totalCars > 0 && points.map((p, idx) => (
                  <circle
                    key={idx}
                    cx={p.x}
                    cy={p.y}
                    r={hoveredDot === idx ? 7 : 4}
                    className="chart-dot"
                    onMouseEnter={() => setHoveredDot(idx)}
                    onMouseLeave={() => setHoveredDot(null)}
                  />
                ))}

                {/* Month labels */}
                {salesData.map((d, idx) => (
                  <text key={idx} x={getX(idx)} y={minY + 18} className="chart-axis-text" textAnchor="middle">
                    {d.month}
                  </text>
                ))}
              </svg>

              {/* Tooltip Overlay */}
              {hoveredDot !== null && (
                <div
                  className="chart-tooltip"
                  style={{
                    position: 'absolute',
                    left: `${(points[hoveredDot].x / width) * 100}%`,
                    top: `${(points[hoveredDot].y / height) * 100 - 30}%`,
                    transform: 'translate(-50%, -100%)',
                    zIndex: 10
                  }}
                >
                  <strong>{salesData[hoveredDot].month}:</strong> {salesData[hoveredDot].sales} autos sold (${(salesData[hoveredDot].revenue / 1000)}k USD)
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Categories Donut Chart */}
        <article className="chart-card">
          <div className="chart-header">
            <h3>Distribución por Tipo</h3>
          </div>
          <div className="chart-content" style={{ flexDirection: 'column' }}>
            {totalCars === 0 ? (
              <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                No hay autos en el inventario para graficar.
              </div>
            ) : (
              <>
                <svg width="180" height="180" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                  {donutSegments.map((seg, idx) => (
                    <circle
                      key={idx}
                      cx="50"
                      cy="50"
                      r={radius}
                      className="donut-segment"
                      stroke={seg.color}
                      strokeDasharray={`${seg.strokeLength} ${circumference}`}
                      strokeDashoffset={seg.strokeOffset}
                      strokeLinecap="round"
                    />
                  ))}
                  {/* Center Text */}
                  <g style={{ transform: 'rotate(90deg) translate(0px, -100px)' }}>
                    <text x="50" y="47" className="donut-center-text-1">{totalCars}</text>
                    <text x="50" y="62" className="donut-center-text-2">Autos Totales</text>
                  </g>
                </svg>

                {/* Custom Legend */}
                <div className="donut-legend">
                  {donutSegments.map((seg, idx) => (
                    <div key={idx} className="legend-item">
                      <div className="legend-color" style={{ backgroundColor: seg.color }}></div>
                      <span>
                        <strong>{seg.label}:</strong> {seg.count} ({seg.percentLabel})
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

export default Stats;
