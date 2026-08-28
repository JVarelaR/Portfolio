
export const Navbar = () => {
  return (
    <nav className="bg-[var(--bg-primary)] border-b border-[var(--border-color)] backdrop-blur-sm sticky top-0 z-50">
      <div className="px-6 md:px-16 py-5 flex justify-center items-center gap-8 md:gap-32">
        <a 
          href="#inicio" 
          className="btn"
        >
          Inicio
        </a>
        <a 
          href="#proyectos" 
          className="btn"
        >
          Proyectos
        </a>
        <a 
          href="#contacto" 
          className="btn"
        >
          Contacto
        </a>
      </div>
    </nav>
  );
}
