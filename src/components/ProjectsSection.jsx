import { useEffect, useRef, useState } from 'react';
import './ProjectsSection.css';

const PROJECTS = [
  {
    id: 'bounsic',
    layout: 'featured',
    name: 'BOUNSIC',
    stack:
      'Python, Angular, Tailwind, Typescript, MySQL, MongoDB, Bert AI, TensorFlow, Suit Adobe.',
    summary:
      'Aplicación web para streaming de música con diferentes algoritmos de recomendación y UI personalizable para destacar y diferenciarse de los aplicativos convencionales.',
    videoEmbedUrl: 'https://www.youtube.com/embed/EWtBTfPVWO8',
    details:
      'Renovar la experiencia de descubrimiento musical mediante el uso de algoritmos con bases de inteligencia artificial, metadata y análisis de frecuencias, con el fin de conectar a los consumidores del medio con las obras de artistas establecidos, desconocidos y emergentes, según su contexto y preferencias auditivas.',
    uiImages: [
      { src: '/assets/images/bounsicBlue.png', alt: 'Bounsic UI tema azul' },
      { src: '/assets/images/bounsicGreen.png', alt: 'Bounsic UI tema verde' },
      { src: '/assets/images/bounsicDark.png', alt: 'Bounsic UI tema oscuro' },
      { src: '/assets/images/bounsicWhite.png', alt: 'Bounsic UI tema claro' },
    ],
  },
  {
    id: 'tongi',
    layout: 'split',
    name: 'TONGI',
    stack: 'Flutter, Google ML Kit, Python, STT, TTS, OCR.',
    summary:
      'Aplicación móvil de traducción con 3 modos distintos, cámara, voz y texto para proveer la mayor accesibilidad posible incluso sin internet.',
    videoEmbedUrl: 'https://www.youtube.com/embed/kc1yOzwG4b0',
    bannerImage: {
      src: '/assets/images/bannerTongi.png',
      alt: 'Banner promocional de Tongi',
    },
  },
  {
    id: 'sanavit',
    layout: 'video-only',
    name: 'SANAVIT',
    stack: 'React, Tailwind, Typescript, MySQL, MVC, SCRUM.',
    summary:
      'Sistema web para la gestión y manejo de una IPS, con acceso público a pacientes y acceso privado a módulos especializados para la roles administrativos con implementación de sistemas CRUD y CRM.',
    videoEmbedUrl: 'https://www.youtube.com/embed/GafSSWSVHFY',
  },
];

function UiCarousel({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = images.length;

  const getRelativeOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="ui-carousel" aria-label="Carrusel de interfaces de usuario">
      <div className="ui-carousel__stage">
        {images.map((img, index) => {
          const offset = getRelativeOffset(index);
          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isVisible = isCenter || isLeft || isRight;

          let positionClass = 'ui-carousel__item--hidden';
          if (isCenter) positionClass = 'ui-carousel__item--center';
          else if (isLeft) positionClass = 'ui-carousel__item--left';
          else if (isRight) positionClass = 'ui-carousel__item--right';

          return (
            <button
              key={img.src}
              type="button"
              className={`ui-carousel__item ${positionClass}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Ver ${img.alt}`}
              aria-hidden={!isVisible}
              tabIndex={isVisible ? 0 : -1}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </button>
          );
        })}
      </div>

      <div className="ui-carousel__dots" role="tablist" aria-label="Seleccionar vista">
        {images.map((img, index) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Ir a ${img.alt}`}
            className={`ui-carousel__dot ${index === activeIndex ? 'is-active' : ''}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let frameId = 0;

    const updateParallax = () => {
      frameId = 0;
      if (!sectionRef.current) return;
      const threshold = Math.max(window.innerHeight * 0.45, 1);
      const progress = Math.min(1, Math.max(0, window.scrollY / threshold));
      sectionRef.current.style.setProperty('--projects-progress', progress.toFixed(3));
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section id="proyectos" ref={sectionRef} className="projects-section">
      <div className="projects-container">
        <header className="projects-header">
          <span className="projects-header__code" aria-hidden="true">
            &lt;/&gt;
          </span>
          <h2 className="projects-header__title">Proyectos</h2>
        </header>

        <div className="projects-list">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-showcase">
              {project.layout === 'split' ? (
                <div className="project-showcase__split">
                  <div className="project-showcase__split-left">
                    <h3 className="project-showcase__name">{project.name}</h3>
                    <p className="project-showcase__stack">{project.stack}</p>
                    <p className="project-showcase__summary">{project.summary}</p>
                    <div className="project-showcase__banner-wrap">
                      <img
                        src={project.bannerImage.src}
                        alt={project.bannerImage.alt}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="project-showcase__short-wrap">
                    <iframe
                      src={project.videoEmbedUrl}
                      title={`Video demostración de ${project.name}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="project-showcase__name">{project.name}</h3>
                  <p className="project-showcase__stack">{project.stack}</p>
                  <p className="project-showcase__summary">{project.summary}</p>

                  <div className="project-showcase__video-wrap">
                    <iframe
                      src={project.videoEmbedUrl}
                      title={`Video demostración de ${project.name}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  {project.details && (
                    <p className="project-showcase__details">{project.details}</p>
                  )}

                  {project.uiImages && <UiCarousel images={project.uiImages} />}
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
