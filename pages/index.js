import React, { useState } from 'react';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const viralVideos = [
    { id: 'yt1', platform: 'YouTube', title: 'Sobreviviendo 100 días en Hardcore', views: '1.2M', color: 'bg-red-600', icon: '▶️' },
    { id: 'tk1', platform: 'TikTok', title: 'El mejor loadout para esta temporada', views: '850K', color: 'bg-black border-cyan-500', icon: '📱' },
    { id: 'tw1', platform: 'Twitch', title: 'Clip: La jugada del torneo', views: '200K', color: 'bg-[#9146FF]', icon: '🟣' },
    { id: 'kk1', platform: 'Kick', title: 'Reaccionando a setup de seguidores', views: '150K', color: 'bg-[#53fc18] text-black', icon: '🟩' }
  ];

  const renderNav = () => (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="flex justify-between items-center p-4 md:p-6 max-w-6xl mx-auto">
        <button onClick={() => setActivePage('home')} className="text-2xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 hover:scale-105 transition-transform">
          MARK GAMING FLOW
        </button>

        <div className="hidden md:flex space-x-6 text-sm font-bold uppercase tracking-wider">
          <button onClick={() => setActivePage('home')} className={`${activePage === 'home' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'} transition-colors`}>Inicio</button>
          <button onClick={() => setActivePage('events')} className={`${activePage === 'events' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'} transition-colors`}>Eventos</button>
          <button onClick={() => setActivePage('channels')} className={`${activePage === 'channels' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'} transition-colors`}>Canales</button>
          <button onClick={() => setActivePage('projects')} className={`${activePage === 'projects' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'} transition-colors`}>Proyectos</button>
          <button onClick={() => setActivePage('profile')} className={`${activePage === 'profile' ? 'text-slate-500' : 'text-slate-600 hover:text-slate-400'} transition-colors text-xs`}>Perfil</button>
        </div>

        <div className="md:hidden flex gap-3 text-xs font-bold uppercase">
          <button onClick={() => setActivePage('home')} className={activePage === 'home' ? 'text-cyan-400' : 'text-slate-400'}>Home</button>
          <button onClick={() => setActivePage('events')} className={activePage === 'events' ? 'text-cyan-400' : 'text-slate-400'}>Eventos</button>
          <button onClick={() => setActivePage('channels')} className={activePage === 'channels' ? 'text-cyan-400' : 'text-slate-400'}>Canales</button>
        </div>
      </div>
    </nav>
  );

  const renderHome = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="max-w-4xl mx-auto text-center py-20 px-4">
        <h2 className="text-5xl md:text-7xl font-black mt-2 tracking-tighter text-white uppercase italic">
          Bienvenidos al <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Flow</span>
        </h2>
        <p className="mt-6 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
          Gaming, desarrollo, eventos y creación de contenido en un solo lugar.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button onClick={() => setActivePage('events')} className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-md font-black uppercase tracking-widest transition-colors shadow-lg shadow-cyan-500/20">
            Ver Evento Cacería
          </button>
          <button onClick={() => setActivePage('channels')} className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-md font-bold uppercase tracking-widest transition-colors">
            Mis Redes
          </button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto py-12 px-4 border-t border-slate-800">
        <h3 className="text-3xl font-black text-white uppercase italic mb-8 border-l-4 border-purple-500 pl-4">Clips &amp; Videos Virales</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {viralVideos.map((video) => (
            <div key={video.id} className={`rounded-xl overflow-hidden border border-slate-700 bg-slate-900/50 hover:scale-105 transition-transform cursor-pointer group`}>
              <div className="aspect-[9/16] bg-slate-800 relative flex items-center justify-center">
                <span className="text-5xl opacity-50 group-hover:opacity-100 transition-opacity">{video.icon}</span>
                <div className={`absolute top-2 left-2 px-2 py-1 rounded text-[10px] font-black uppercase ${video.color}`}>
                  {video.platform}
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-slate-200 line-clamp-2 text-sm">{video.title}</h4>
                <p className="text-cyan-400 text-xs font-bold mt-2">🔥 {video.views} vistas</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderEvents = () => (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-4xl font-black text-white uppercase italic mb-10 border-l-4 border-red-500 pl-4">Eventos Activos</h2>

      <div className="bg-gradient-to-br from-red-900/40 to-slate-900 border border-red-500/30 rounded-2xl p-1 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="currentColor" viewBox="0 0 256 256"><path d="M224,128a96,96,0,1,1-96-96A96.11,96.11,0,0,1,224,128Z"></path></svg>
        </div>

        <div className="relative z-10 p-6 md:p-0">
          <div className="inline-block bg-red-600 text-white font-black text-xs px-3 py-1 uppercase tracking-widest rounded-full mb-4">
            🔥 Evento Principal
          </div>
          <h3 className="text-4xl md:text-5xl font-black text-white uppercase italic mb-4">Evento Cacería</h3>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl">
            Únete al evento más grande de la temporada. Recompensas exclusivas, torneos de clanes y drops para los espectadores en directo. ¡No te quedes fuera!
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700 text-center">
              <div className="text-xs text-slate-400 uppercase font-bold mb-1">Estado</div>
              <div className="text-green-400 font-black">ACTIVO</div>
            </div>
            <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700 text-center">
              <div className="text-xs text-slate-400 uppercase font-bold mb-1">Plataforma</div>
              <div className="text-white font-black">Multiplataforma</div>
            </div>
          </div>

          <button className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-md font-black uppercase tracking-widest w-full md:w-auto transition-colors">
            Inscribirse / Participar
          </button>
        </div>
      </div>
    </div>
  );

  const renderChannels = () => (
    <div className="max-w-5xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-4xl font-black text-white uppercase italic mb-10 border-l-4 border-cyan-500 pl-4">Mis Canales &amp; Redes</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a href="#" className="flex items-center gap-6 bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-red-500/50 transition-colors group">
          <div className="w-16 h-16 bg-red-600/10 text-red-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">YouTube</h3>
            <p className="text-slate-400 text-sm mt-1">Videos largos, tutoriales y gameplays completos.</p>
          </div>
        </a>

        <a href="#" className="flex items-center gap-6 bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/50 transition-colors group">
          <div className="w-16 h-16 bg-black text-white border border-slate-700 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c-.01 2.35-.91 4.7-2.61 6.37-2.1 2.05-5.26 2.72-8.08 1.83-2.68-.83-4.83-3.15-5.32-5.91-.49-2.73.57-5.59 2.65-7.39 2.21-1.92 5.4-2.43 8.16-1.38v4.13c-1.07-.46-2.33-.5-3.38-.07-1.41.56-2.25 2.1-2.05 3.59.21 1.48 1.42 2.66 2.91 2.87 1.5.21 3.02-.38 3.94-1.53.8-.99 1.11-2.29 1.1-3.55V0h-1.39v.02z"/></svg>
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">TikTok</h3>
            <p className="text-slate-400 text-sm mt-1">Clips virales, loadouts y momentos divertidos.</p>
          </div>
        </a>

        <a href="#" className="flex items-center gap-6 bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-[#53fc18]/50 transition-colors group">
          <div className="w-16 h-16 bg-[#53fc18]/10 text-[#53fc18] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="font-black text-2xl">K</span>
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">Kick</h3>
            <p className="text-slate-400 text-sm mt-1">Directos sin censura, charlando y jugando.</p>
          </div>
        </a>

        <a href="#" className="flex items-center gap-6 bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-[#9146FF]/50 transition-colors group">
          <div className="w-16 h-16 bg-[#9146FF]/10 text-[#9146FF] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 24 24"><path d="M2.149 0l-1.612 4.119v16.836h5.731v3.045h3.224l3.045-3.045h4.657l6.806-6.806v-14.149h-21.851zm19.344 13.074l-4.657 4.657h-4.657l-3.045 3.045v-3.045h-4.836v-15.045h17.195v10.388zm-10.926-2.686v-4.836h2.149v4.836h-2.149zm4.657 0v-4.836h2.149v4.836h-2.149z"/></svg>
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">Twitch</h3>
            <p className="text-slate-400 text-sm mt-1">Transmisiones de torneos y eventos especiales.</p>
          </div>
        </a>
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="max-w-6xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-4xl font-black text-white uppercase italic mb-10 border-l-4 border-purple-500 pl-4">Mis Proyectos &amp; Apps</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-purple-500/50 transition-colors">
          <div className="bg-purple-500/20 text-purple-400 inline-block px-3 py-1 rounded text-xs font-black uppercase mb-4">En Desarrollo</div>
          <h3 className="text-xl font-black text-white mb-3 uppercase">App Gestión de Clanes</h3>
          <p className="text-slate-400 text-sm mb-6 line-clamp-3">
            Aplicación orientada a juegos móviles con dos roles: administradores de clanes y jugadores. Permite gestionar estadísticas, miembros, torneos y comunicación interna.
          </p>
          <div className="flex gap-2 font-mono text-xs text-slate-500">
            <span className="bg-slate-950 px-2 py-1 rounded">App Móvil</span>
            <span className="bg-slate-950 px-2 py-1 rounded">Backend</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-pink-500/50 transition-colors">
          <div className="bg-pink-500/20 text-pink-400 inline-block px-3 py-1 rounded text-xs font-black uppercase mb-4">Videojuego</div>
          <h3 className="text-xl font-black text-white mb-3 uppercase">Proyecto Unicornio</h3>
          <p className="text-slate-400 text-sm mb-6 line-clamp-3">
            Nombre en clave de un videojuego en desarrollo activo. Mecánicas secretas por ahora, pero se documenta el proceso en el canal para la comunidad.
          </p>
          <div className="flex gap-2 font-mono text-xs text-slate-500">
            <span className="bg-slate-950 px-2 py-1 rounded">GameDev</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/50 transition-colors">
          <div className="bg-cyan-500/20 text-cyan-400 inline-block px-3 py-1 rounded text-xs font-black uppercase mb-4">Herramienta web</div>
          <h3 className="text-xl font-black text-white mb-3 uppercase">App de Sorteos del Canal</h3>
          <p className="text-slate-400 text-sm mb-6 line-clamp-3">
            Sistema web personalizado que utilizo en mis directos para realizar sorteos justos y automatizados entre los espectadores y suscriptores del canal.
          </p>
          <div className="flex gap-2 font-mono text-xs text-slate-500">
            <span className="bg-slate-950 px-2 py-1 rounded">Web App</span>
            <span className="bg-slate-950 px-2 py-1 rounded">Streaming</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="max-w-3xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold text-slate-500 mb-8">Sobre el Administrador</h2>
      <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-slate-400 space-y-6">
        <p>
          Si llegaste hasta aquí, esta es la sección un poco más técnica sobre mí.
        </p>
        <div className="pl-4 border-l-2 border-slate-700">
          <h4 className="text-white font-bold mb-1">Ingeniería &amp; Freelance</h4>
          <p className="text-sm">
            Actualmente me dedico al desarrollo freelance de aplicaciones, herramientas web y gamedev (como el Proyecto Unicornio). Me enfoco en crear soluciones para mi propia comunidad y para clientes específicos.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-100 font-sans selection:bg-purple-500/30">
      {renderNav()}

      <main className="min-h-[80vh]">
        {activePage === 'home' && renderHome()}
        {activePage === 'events' && renderEvents()}
        {activePage === 'channels' && renderChannels()}
        {activePage === 'projects' && renderProjects()}
        {activePage === 'profile' && renderProfile()}
      </main>

      <footer className="text-center py-10 mt-10 border-t border-slate-900 bg-black/50">
        <p className="text-2xl font-black italic tracking-tighter text-slate-800 uppercase">Mark Gaming Flow</p>
        <p className="text-xs text-slate-600 mt-2">© {new Date().getFullYear()} — Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
