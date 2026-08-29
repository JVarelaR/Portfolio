import { useState } from 'react';

export default function ProjectList() {
  // 1. Lista de proyectos con la propiedad condicional 'despliegue'
  const proyectos = [
    {
      id: 1,
      nombre: "Hosting de Paginas Web",
      descripcion: "Despliegue de sitios web desde repositorios Git usando contenedores Docker.",
      imagen: "src/assets/HostingProject.png",
      repositorio: "https://github.com/JVarelaR/HostingProject"
    },
    {
      id: 2,
      nombre: "Calculadora de VLSM",
      descripcion: "Calculadora de subredes VLSM que permite a los usuarios ingresar una dirección IP y una lista de tamaños de subred, y devuelve las subredes calculadas.",
      imagen: "src/assets/VLSMCalculator.png",
      repositorio: "https://github.com/JVarelaR/VLSMCalculator"
    }
  ];

  // 2. Estado para manejar el índice del proyecto actual
  const [indiceActual, setIndiceActual] = useState(0);

  const anteriorProyecto = () => {
    setIndiceActual((prev) => (prev === 0 ? proyectos.length - 1 : prev - 1));
  };

  const siguienteProyecto = () => {
    setIndiceActual((prev) => (prev === proyectos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[var(--bg-secondary)] flex justify-center items-center py-20 min-h-screen" id="inicio">
      <div className="px-6 flex flex-col items-center max-w-5xl w-full gap-8">
        
        <div>
          <h1 className="heading-lg mb-3 px-4" id='proyectos'>Proyectos</h1>
          <div className="h-1 w-20 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full ml-4"></div>
        </div>
        
        {/* Contenedor Principal del carrusel */}
        <div className="relative w-full flex items-center justify-center">
          
          {/* Botón Izquierdo */}
          <button 
            onClick={anteriorProyecto}
            className="btn-icon absolute left-0 z-10 -translate-x-1/2 md:-translate-x-0"
            aria-label="Proyecto anterior"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Tarjeta del Proyecto Actual */}
          <div className="bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-2xl overflow-hidden max-w-2xl w-full flex flex-col md:flex-row transform transition-all duration-500 ease-in-out shadow-lg hover:shadow-xl hover:border-[var(--accent-primary)]">
            
            {/* Imagen del Proyecto */}
            <div className="md:w-1/2 h-52 md:h-auto relative overflow-hidden bg-[var(--bg-primary)]">
              <img 
                src={proyectos[indiceActual].imagen} 
                alt={proyectos[indiceActual].nombre}
                className="w-full h-full object-cover opacity-95 hover:scale-105 transition duration-500"
              />
            </div>

            {/* Información del Proyecto */}
            <div className="p-8 md:w-1/2 flex flex-col justify-between gap-6">
              <div>
                <h2 className="heading-md mb-3">{proyectos[indiceActual].nombre}</h2>
                <p className="text-secondary text-sm leading-relaxed">
                  {proyectos[indiceActual].descripcion}
                </p>
              </div>
              
              {/* Contenedor de Botones (Acciones del Proyecto) */}
              <div className="flex flex-col gap-2 mt-2 w-full">
                
                {/* Enlace Condicional al Sitio Web Desplegado */}
                {proyectos[indiceActual].despliegue && (
                  <a 
                    href={proyectos[indiceActual].despliegue}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary w-full justify-center gap-2"
                  >
                    <span>Ver Sitio Web</span>
                    <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
                    </svg>
                  </a>
                )}

                {/* Enlace al Repositorio */}
                <a 
                  href={proyectos[indiceActual].repositorio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full justify-center gap-2 border border-[var(--border-color)] text-secondary hover:bg-[var(--bg-secondary)]"
                >
                  <span>Ver Repositorio</span>
                  <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              </div>
            </div>

          </div>

          {/* Botón Derecho */}
          <button 
            onClick={siguienteProyecto}
            className="btn-icon absolute right-0 z-10 translate-x-1/2 md:-translate-x-0"
            aria-label="Siguiente proyecto"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

        </div>

        {/* Indicadores de posición (Puntitos inferiores) */}
        <div className="flex gap-3 mt-4">
          {proyectos.map((_, index) => (
            <button
              key={index}
              onClick={() => setIndiceActual(index)}
              className={`rounded-full transition-all duration-300 ${
                index === indiceActual 
                  ? 'w-8 h-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]' 
                  : 'w-2 h-2 bg-[var(--border-color)] hover:bg-[var(--text-tertiary)]'
              }`}
              aria-label={`Ir al proyecto ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
