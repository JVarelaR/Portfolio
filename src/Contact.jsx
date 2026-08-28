
export const Contact = () => {
    return (
        <div className="container-section bg-[var(--bg-secondary)]" id="contacto">
            <div className="container-card max-w-4xl">

                <div className="flex flex-col gap-3">
                    <h1 className="heading-lg">Contacto</h1>
                    <p className="text-secondary">
                        ¿Tienes alguna pregunta o interés en colaborar? No dudes en contactarme.
                    </p>
                </div>

                <div className="divider"></div>

                {/* Métodos de contacto */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* Correo Electrónico */}
                    <a 
                        href="mailto:jhosepvarela2211@gmail.com" 
                        className="flex flex-col items-center gap-4 bg-[var(--bg-hover)] border border-[var(--border-color)] px-6 py-8 rounded-xl shadow-md hover:border-[var(--accent-primary)] hover:shadow-lg transition-all duration-300 no-underline"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[var(--accent-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <div className="text-center">
                            <p className="font-semibold text-[var(--text-primary)] mb-1">Correo</p>
                            <p className="text-sm text-[var(--text-secondary)]">jhosepvarela2211@gmail.com</p>
                        </div>
                    </a>

                    {/* LinkedIn */}
                    <a 
                        href="https://linkedin.com/in/jvarelasyseng/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex flex-col items-center gap-4 bg-[var(--bg-hover)] border border-[var(--border-color)] px-6 py-8 rounded-xl shadow-md hover:border-[var(--accent-primary)] hover:shadow-lg transition-all duration-300 no-underline"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[var(--accent-primary)]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                        <div className="text-center">
                            <p className="font-semibold text-[var(--text-primary)] mb-1">LinkedIn</p>
                            <p className="text-sm text-[var(--text-secondary)]">@jvarelasyseng</p>
                        </div>
                    </a>

                    {/* GitHub */}
                    <a 
                        href="https://github.com/JVarelaR" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex flex-col items-center gap-4 bg-[var(--bg-hover)] border border-[var(--border-color)] px-6 py-8 rounded-xl shadow-md hover:border-[var(--accent-primary)] hover:shadow-lg transition-all duration-300 no-underline"
                    >
                        <svg xmlns="http://w3.org" className="h-8 w-8 text-[var(--accent-primary)]" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.48.01-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.161 22 14.418 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                        <div className="text-center">
                            <p className="font-semibold text-[var(--text-primary)] mb-1">GitHub</p>
                            <p className="text-sm text-[var(--text-secondary)]">@JVarelaR</p>
                        </div>
                    </a>

                </div>

            </div>
        </div>
    );
}


