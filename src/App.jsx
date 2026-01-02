import React from 'react';

// Componente mejorado para las tarjetas
const MenuCard = ({ title, description, icon, color, href }) => (
  <a 
    href={href}
    target="_blank" // Abre en pestaña nueva para no perder el portal
    rel="noopener noreferrer"
    className={`flex flex-col items-center p-8 bg-white rounded-[2rem] shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-b-[10px] ${color} group active:scale-95`}
  >
    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-gray-800 tracking-tight">{title}</h3>
    <p className="text-sm text-gray-500 mt-3 text-center leading-relaxed">
      {description}
    </p>
  </a>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 selection:bg-blue-100">
      
      {/* Header con Degradado sutil */}
      <header className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16 px-6 rounded-b-[4rem] shadow-xl mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1 bg-blue-500/30 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
            ¡Bienvenido!
          </div>
          <h1 className="text-5xl font-black mb-3 tracking-tighter italic">Seed Web</h1>
          <p className="text-blue-100 text-lg font-light">Plataforma de aprendizaje offline.</p>
        </div>
      </header>

      {/* Grid de Botones - Ajustado a 2x2 */}
      <main className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-xl font-semibold text-gray-500 mb-10 text-center uppercase tracking-widest">
          Selecciona una herramienta
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          
          <MenuCard 
            title="Moodle" 
            description="Revisa el material del curso, entrega tareas y realiza examenes." 
            icon="📝" 
            color="border-orange-400"
            href="http://136.113.106.122:PORT_MOODLE" 
          />

          <MenuCard 
            title="NextCloud" 
            description="Sube archivos y colabora con tus compañeros en la nube local." 
            icon="🌱" 
            color="border-yellow-400"
            href="http://136.113.106.122:7580"
          />
          
          <MenuCard 
            title="JellyFin" 
            description="Mira videos educativos y documentales." 
            icon="🎥" 
            color="border-purple-500"
            href="http://136.113.106.122:8097"
          />

          <MenuCard 
            title="Kiwix" 
            description="Explora la Wikipedia para realizar investigaciones." 
            icon="📚" 
            color="border-green-500"
            href="http://136.113.106.122:8080"
          />

        </div>
      </main>

      <footer className="text-center py-10 text-gray-400 text-xs font-mono tracking-widest uppercase">
        &bull; - - - &bull;
      </footer>
    </div>
  );
}