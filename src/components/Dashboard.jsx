import React from 'react'

function StatCard({ title, value, subtitle, variant='primary' }) {
  return (
    <div className="col-sm-6 col-lg-3">
      <div className={`card border-0 shadow-sm mb-4`}>
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="text-muted mb-1">{title}</h6>
            <span className={`badge bg-${variant}`}>Hoy</span>
          </div>
          <div className="display-6 fw-semibold">{value}</div>
          <div className="text-muted small">{subtitle}</div>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  // Datos de ejemplo
  const stats = [
    { title: 'Ventas', value: '$ 24.8K', subtitle: '↑ 12.4% vs ayer', variant: 'success' },
    { title: 'Usuarios', value: '1,245', subtitle: '↑ 2.1% sem.', variant: 'info' },
    { title: 'Conversión', value: '3.5%', subtitle: '↓ 0.2% vs semana pasada', variant: 'warning' },
    { title: 'Tickets', value: '87', subtitle: 'Pendientes: 12', variant: 'danger' },
  ]

  const rows = [
    { id: 1, producto: 'Plan Básico', region: 'LatAm', ingresos: 8250, crecimiento: 0.12 },
    { id: 2, producto: 'Plan Pro', region: 'NA', ingresos: 11040, crecimiento: 0.07 },
    { id: 3, producto: 'Servicios', region: 'EU', ingresos: 5520, crecimiento: -0.03 },
    { id: 4, producto: 'Soporte', region: 'APAC', ingresos: 1990, crecimiento: 0.15 },
  ]

  return (
    <div className="container-fluid px-0">
      {/* Fila de KPIs */}
      <div className="row">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* Grillas inferiores */}
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 py-3">
              <h5 className="mb-0">Actividad</h5>
              <small className="text-muted">Resumen semanal</small>
            </div>
            <div className="card-body">
              {/* Un gráfico ligero hecho a mano con SVG */}
              <svg viewBox="0 0 600 240" width="100%" height="240" role="img" aria-label="Mini gráfico de líneas">
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  points="0,200 60,180 120,150 180,170 240,140 300,120 360,130 420,90 480,110 540,80 600,100"
                />
                {/* Ejes */}
                <line x1="0" y1="200" x2="600" y2="200" stroke="#ced4da" />
                <line x1="0" y1="0" x2="0" y2="200" stroke="#ced4da" />
              </svg>
              <div className="mt-3">
                <div className="progress" role="progressbar" aria-label="Progreso objetivo" aria-valuenow="67" aria-valuemin="0" aria-valuemax="100">
                  <div className="progress-bar" style={{width: '67%'}}>67%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 py-3">
              <h5 className="mb-0">Top productos</h5>
              <small className="text-muted">Ingresos del mes (demo)</small>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-sm align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Producto</th>
                      <th>Región</th>
                      <th className="text-end">Ingresos</th>
                      <th className="text-end">Crec.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(r => (
                      <tr key={r.id}>
                        <td>{r.id}</td>
                        <td>{r.producto}</td>
                        <td>{r.region}</td>
                        <td className="text-end">${r.ingresos.toLocaleString()}</td>
                        <td className="text-end">
                          <span className={r.crecimiento >= 0 ? 'text-success' : 'text-danger'}>
                            {r.crecimiento >= 0 ? '▲' : '▼'} {Math.abs(r.crecimiento*100).toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}