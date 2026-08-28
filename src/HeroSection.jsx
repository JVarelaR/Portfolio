
export const HeroSection = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-[var(--bg-primary)] to-[var(--bg-secondary)] flex justify-center items-center px-6 pt-20" id="inicio">
            <div className="flex flex-col md:flex-row justify-around items-center gap-12 max-w-5xl w-full">
                <div className="flex-shrink-0">
                    <img 
                        className="w-64 md:w-80 rounded-2xl shadow-lg border border-[var(--border-color)] object-cover" 
                        src="src/assets/foto.jpeg" 
                        alt="Foto de perfil" 
                    />
                </div>
                <div className="flex flex-col justify-center gap-6 flex-1">
                    <div>
                        <h1 className="heading-lg mb-2">Jhosep Varela R</h1>
                        <div className="h-1 w-20 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full mb-6"></div>
                    </div>
                    <div className="space-y-3">
                        <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                            Estudiante de Ingeniería de Sistemas
                        </h2>
                        <p className="text-secondary-400 text-[var(--text-secondary)] text-lg">
                            Redes • Ciberseguridad • Desarrollo
                        </p>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <a href="#contacto" className="btn btn-primary">
                            Contactar
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}


