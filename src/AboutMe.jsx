
export const AboutMe = () => {
    return (
        <div className="container-section bg-[var(--bg-secondary)]">
            <div className="container-card max-w-4xl">

                {/* Sección Sobre Mí */}
                <div className="flex flex-col gap-3">
                    <h1 className="heading-lg">Sobre mí</h1>
                    <p className="text-secondary leading-relaxed">
                        Soy un estudiante de Ingeniería de Sistemas. Tengo pasión por la tecnología y me gusta resolver problemas complejos. Actualmente estoy enfocado en aprender más sobre redes, ciberseguridad y desarrollo de software. Me considero una persona proactiva, con habilidades para trabajar en equipo y siempre dispuesto a aprender cosas nuevas.
                    </p>
                </div>

                <div className="divider"></div>

                {/* Sección Tecnologías */}
                <div className="flex flex-col gap-4">
                    <h2 className="heading-md">Tecnologías</h2>
                    <div className="grid-items">
                        <span className="badge">HTML</span>
                        <span className="badge">CSS</span>
                        <span className="badge">JavaScript</span>
                        <span className="badge">React</span>
                        <span className="badge">Node.js</span>
                        <span className="badge">Python</span>
                        <span className="badge">SQL</span>
                    </div>
                </div>

            </div>
        </div>

    );
}


