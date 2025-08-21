import React from 'react'

export default function Topbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <a className="navbar-brand fw-semibold" href="#">Portal Empresa</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navBarMain" aria-controls="navBarMain" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navBarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Inicio</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Reportes</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Histórico</a>
            </li>
          </ul>
          <span className="navbar-text small">
            Demo Dashboard · React + Bootstrap
          </span>
        </div>
      </div>
    </nav>
  )
}