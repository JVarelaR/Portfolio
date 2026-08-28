

export const Navbar = () => {

  return (
    <nav className="bg-gray-900 text-white px-16 py-4 shadow-md flex justify-center items-center gap-32">
      <a href="#inicio" className="border border-blue-500 rounded px-4 py-2 no-underline hover:bg-blue-500/20 transition duration-300">
        Inicio
      </a>
      <a href="#proyectos" className="border border-blue-500 rounded px-4 py-2 no-underline hover:bg-blue-500/20 transition duration-300">
        Proyectos
      </a>
      <a href="#contacto" className="border border-blue-500 rounded px-4 py-2 no-underline hover:bg-blue-500/20 transition duration-300">
        Contacto
      </a>
    </nav>
  );
}
