import { useState } from 'react';

export default function ProjectList() {
  // TODO llenar proyectos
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
    <div className="bg-gray-200 flex justify-center items-center py-20" id="inicio">
      <div className="px-6 flex flex-col items-center max-w-4xl w-full gap-6">
        
        <h1 className="font-bold text-3xl text-gray-800 tracking-tight self-start px-4" id='proyectos'>Proyectos</h1>
        
        {/* Contenedor Principal de la Ruleta / Carrusel */}
        <div className="relative w-full flex items-center justify-center">
          
          {/* Botón Izquierdo */}
          <button 
            onClick={anteriorProyecto}
            className="absolute left-0 z-10 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg border border-gray-200 transition focus:outline-none -translate-x-1/2 md:-translate-x-0"
            aria-label="Proyecto anterior"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Tarjeta del Proyecto Actual */}
          <div className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-2xl w-full flex flex-col md:flex-row transform transition-all duration-500 ease-in-out border border-gray-100">
            
            {/* Imagen del Proyecto */}
            <div className="md:w-1/2 h-52 md:h-auto relative overflow-hidden bg-gray-900">
              <img 
                src={proyectos[indiceActual].imagen} 
                alt={proyectos[indiceActual].nombre}
                className="w-full h-full object-cover opacity-90 hover:scale-105 transition duration-500"
              />
            </div>

            {/* Información del Proyecto */}
            <div className="p-8 md:w-1/2 flex flex-col justify-between gap-4">
              <div>
                <h2 className="font-bold text-2xl text-gray-800 mb-2">{proyectos[indiceActual].nombre}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {proyectos[indiceActual].descripcion}
                </p>
              </div>
              
              {/* Enlace al Repositorio */}
              <a 
                href={proyectos[indiceActual].repositorio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-blue-500 text-blue-600 rounded-xl px-4 py-2.5 font-medium no-underline hover:bg-blue-50 transition duration-300 w-full mt-2"
              >
                <span>Ver Repositorio</span>
                <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>

          </div>

          {/* Botón Derecho */}
          <button 
            onClick={siguienteProyecto}
            className="absolute right-0 z-10 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg border border-gray-200 transition focus:outline-none translate-x-1/2 md:translate-x-0"
            aria-label="Siguiente proyecto"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

        </div>

        {/* Indicadores de posición (Puntitos inferiores) */}
        <div className="flex gap-2 mt-2">
          {proyectos.map((_, index) => (
            <button
              key={index}
              onClick={() => setIndiceActual(index)}
              className={`h-2 rounded-full transition-all duration-300 ${index === indiceActual ? 'w-6 bg-blue-500' : 'w-2 bg-gray-300'}`}
              aria-label={`Ir al proyecto ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
