import './Navbar.css';

export function Navbar({ theme, onToggleTheme }) {
  const isLight = theme === 'light';

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container" aria-label="Navegación principal">
        <a href="#inicio" className="navbar__brand">
          Juan David Carvajal
        </a>

        <div className="navbar__actions">
          <a href="#contacto" className="navbar__link">
            Contacto
          </a>
          <a href="#proyectos" className="navbar__link">
            Proyectos
          </a>

          <button
            type="button"
            className="navbar__theme-btn"
            onClick={onToggleTheme}
            aria-label={isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            title={isLight ? 'Modo oscuro' : 'Modo claro'}
          >
            {isLight ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            )}
          </button>

          <button type="button" className="navbar__lang" aria-label="Cambiar idioma">
            <svg
              className="navbar__globe"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>ES</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
