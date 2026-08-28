

export const AboutMe = () => {
    return (
        <div className="bg-gray-300 min-h-screen flex justify-center items-center p-6">
            <div className="bg-white shadow-xl rounded-2xl p-10 md:p-14 max-w-3xl w-full flex flex-col gap-8">

                {/* Sección Sobre Mí */}
                <div className="flex flex-col gap-3">
                    <h1 className="font-bold text-3xl text-gray-800 tracking-tight">Sobre mí</h1>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Soy un estudiante de Ingeniería de Sistemas. Tengo pasión por la tecnología y me gusta resolver problemas complejos. Actualmente estoy enfocado en aprender más sobre redes, ciberseguridad y desarrollo de software. Me considero una persona proactiva, con habilidades para trabajar en equipo y siempre dispuesto a aprender cosas nuevas.
                    </p>
                </div>

                {/* Sección Tecnologías */}
                <div className="flex flex-col gap-4">
                    <h2 className="font-semibold text-xl text-gray-700">Tecnologías</h2>
                    <div className="flex flex-wrap gap-2">
                        <span className="bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-200 shadow-sm">HTML</span>
                        <span className="bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-200 shadow-sm">CSS</span>
                        <span className="bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-200 shadow-sm">JavaScript</span>
                        <span className="bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-200 shadow-sm">React</span>
                        <span className="bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-200 shadow-sm">Node.js</span>
                        <span className="bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-200 shadow-sm">Python</span>
                        <span className="bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-200 shadow-sm">SQL</span>
                    </div>
                </div>

            </div>
        </div>

    );
}


