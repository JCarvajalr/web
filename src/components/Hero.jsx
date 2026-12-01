import { useEffect, useRef } from 'react';
import './Hero.css';

export function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let frameId = 0;

    const updateParallax = () => {
      frameId = 0;
      if (!heroRef.current) return;
      const y = window.scrollY;
      heroRef.current.style.setProperty('--hero-scroll', `${Math.min(y, 700)}px`);
      heroRef.current.style.setProperty(
        '--hero-fade',
        `${Math.max(0, 1 - y / 420).toFixed(3)}`
      );
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section id="inicio" ref={heroRef} className="hero container">
      <div className="hero__center">
        {/* Título principal + Cápsula Glassmorphism */}
        <div className="hero__headline-group">
          <h1 className="hero__portfolio">Portfolio</h1>
          <div className="hero__role-glass">
            <span className="hero__role-script">Desarrollador Software</span>
          </div>
        </div>

        {/* Saludo */}
        <h2 className="hero__greeting">Hola! Soy Juan David</h2>

        {/* Descripción */}
        <p className="hero__bio">
          Estudiante de último semestre de <b>Ingeniería de Sistemas e informática</b> y desarrollador con experiencia
          profesional en aplicaciones web y móviles. Experiencia en APIs RESTful, bases de datos
          SQL/NoSQL, funcionalidades en tiempo real (WebSockets) e integración de IA/ML (NLP, OCR,
          voz a texto). Trabajo en equipo, código limpio y patrones de diseño priorizando siempre la
          calidad de código. Apasionado por el diseño y el buen acabado de mis productos.
        </p>

        {/* Contacto rápido */}
        <div id="contacto" className="hero__contact-row">
          <a
            href="https://github.com/JCarvajalr"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__github-link"
            aria-label="GitHub de Juan David"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <a href="mailto:juandacr25@gmail.com" className="hero__email-pill">
            <svg
              className="hero__mail-icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6zm2.4.5L12 11.75 19.6 6.5H4.4zM20 8.6l-7.43 5.14a1 1 0 0 1-1.14 0L4 8.6V18h16V8.6z" />
            </svg>
            <span>juandacr25@gmail.com</span>
          </a>
        </div>
      </div>

      {/* Indicador inferior */}
      <a href="#proyectos" className="hero__scroll-hint">
        <span aria-hidden="true">&darr;</span> Ver proyectos
      </a>
    </section>
  );
}
