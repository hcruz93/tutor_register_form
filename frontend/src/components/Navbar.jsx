import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light" style={{ backgroundColor: '#eadb12' }}>
      <div className="container-fluid">

        {/* Logo + título */}
        <div className="d-flex align-items-center">
          <img src={logo} alt="Logo" className="me-2" width="160" height="150" />
        </div>

        <div className="d-flex flex-column align-items-center text-center lex-grow-1">
          <span className="fw-bold" style={{ lineHeight: '3', fontSize: '1.5rem' }}>UNIVERSIDAD METROPOLITANA DE SABERES</span>
          <small className="fw-bold" style={{ lineHeight: '1', fontSize: '1.1rem' }}>Dirección de Servicios Académicos</small>
        </div>
      
        {/* Botón toggle para móvil */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu" 
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menú de navegación */}
        <div className="collapse navbar-collapse flex-grow-0" id="navbarMenu">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item">
              <Link className="nav-link active bg-dark bg-opacity-25 rounded px-3" to="/">
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/#">
                Ayuda
              </Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle px-3"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Humberto Cruz
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><Link className="dropdown-item" to="/perfil">Mi perfil</Link></li>
                <li><Link className="dropdown-item" to="/logout">Cerrar sesión</Link></li>
              </ul>
            </li>
            
          </ul>
        </div>


      </div>
    </nav>
  )
}

export default Navbar