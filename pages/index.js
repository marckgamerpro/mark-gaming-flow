import React, { useState } from 'react';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const eventColorClasses = {
    red: 'text-red-500',
    orange: 'text-orange-500',
    green: 'text-green-500',
    yellow: 'text-yellow-500'
  };

  const viralVideos = [
    { id: 'yt1', platform: 'YouTube', title: 'Sobreviviendo 100 días en Hardcore', views: '1.2M', color: 'bg-red-600', icon: '▶️' },
    { id: 'tk1', platform: 'TikTok', title: 'El mejor loadout para esta temporada', views: '850K', color: 'bg-black border-cyan-500', icon: '📱' },
    { id: 'tw1', platform: 'Twitch', title: 'Clip: La jugada del torneo', views: '200K', color: 'bg-[#9146FF]', icon: '🟣' },
    { id: 'kk1', platform: 'Kick', title: 'Reaccionando a setup de seguidores', views: '150K', color: 'bg-[#53fc18] text-black', icon: '🟩' }
  ];

  const eventsData = [
    {
      id: 'evt1',
      game: 'Arena Breakout Mobile',
      title: 'Cacería en Arena Breakout Mobile',
      status: 'ACTIVO',
      type: 'Principal',
      desc: '¡Encuéntrame en directo, derrótame y mándame tu captura para ganar premios en Arena Breakout Mobile!',
      color: 'red',
      platform: 'Arena Breakout Mobile / PC',
      link: 'https://forms.gle/4Kt6Qm7GVAwHQcwq7'
    },
    {
      id: 'evt2',
      game: 'Arena Breakout Mobile',
      title: 'Evento de Halloween en Arena Breakout Mobile',
      status: 'PRÓXIMAMENTE',
      type: 'Especial',
      desc: 'Retos especiales, partidas personalizadas y sorteos terroríficos en directo en Arena Breakout Mobile. ¡Prepara tu mejor loadout!',
      color: 'orange',
      platform: 'Comunidad — Arena Breakout Mobile',
      link: null
    },
    {
      id: 'evt3',
      game: 'Arena Breakout Mobile',
      title: 'Especial de Navidad en Arena Breakout Mobile',
      status: 'PRÓXIMAMENTE',
      type: 'Sorteo',
      desc: 'Sorpresas, pases de batalla y regalos para los seguidores más activos de la comunidad del juego.',
      color: 'green',
      platform: 'Comunidad — Arena Breakout Mobile',
      link: null
    },
    {
      id: 'evt4',
      game: 'Arena Breakout Mobile',
      title: 'Fin de Año Masivo en Arena Breakout Mobile',
      status: 'PRÓXIMAMENTE',
      type: 'Torneo',
      desc: 'Cerramos el año con broche de oro en Arena Breakout Mobile. Torneo relámpago y sorteos masivos para la comunidad.',
      color: 'yellow',
      platform: 'Comunidad — Arena Breakout Mobile',
      link: null
    }
  ];

  const socialLinks = [
    {
      id: 'youtube', name: 'YouTube', desc: 'Videos largos, tutoriales y gameplays completos.',
      url: 'https://youtube.com/@marckgamerproytoficial8997?si=mUHnc-Cpf8M6T_2P',
      hoverClass: 'hover:border-red-500/50', iconColor: 'text-red-500 bg-red-500/10',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
    },
    {
      id: 'tiktok', name: 'TikTok', desc: 'Clips virales, loadouts y momentos divertidos.',
      url: 'https://www.tiktok.com/@marckgamerproytoficial?_r=1&_t=ZS-98C3WXsVnhS',
      hoverClass: 'hover:border-white/50', iconColor: 'text-white bg-black border border-slate-700',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c-.01 2.35-.91 4.7-2.61 6.37-2.1 2.05-5.26 2.72-8.08 1.83-2.68-.83-4.83-3.15-5.32-5.91-.49-2.73.57-5.59 2.65-7.39 2.21-1.92 5.4-2.43 8.16-1.38v4.13c-1.07-.46-2.33-.5-3.38-.07-1.41.56-2.25 2.1-2.05 3.59.21 1.48 1.42 2.66 2.91 2.87 1.5.21 3.02-.38 3.94-1.53.8-.99 1.11-2.29 1.1-3.55V0h-1.39v.02z"/></svg>
    },
    {
      id: 'twitch', name: 'Twitch', desc: 'Transmisiones de torneos y eventos especiales.',
      url: 'https://m.twitch.tv/mgpyo1/home',
      hoverClass: 'hover:border-[#9146FF]/50', iconColor: 'text-[#9146FF] bg-[#9146FF]/10',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M2.149 0l-1.612 4.119v16.836h5.731v3.045h3.224l3.045-3.045h4.657l6.806-6.806v-14.149h-21.851zm19.344 13.074l-4.657 4.657h-4.657l-3.045 3.045v-3.045h-4.836v-15.045h17.195v10.388zm-10.926-2.686v-4.836h2.149v4.836h-2.149zm4.657 0v-4.836h2.149v4.836h-2.149z"/></svg>
    },
    {
      id: 'kick', name: 'Kick', desc: 'Directos sin censura, charlando y jugando.',
      url: 'https://kick.com/mgpyo',
      hoverClass: 'hover:border-[#53fc18]/50', iconColor: 'text-[#53fc18] bg-[#53fc18]/10',
      icon: <span className="font-black text-2xl">K</span>
    },
    {
      id: 'instagram', name: 'Instagram', desc: 'Fotos, historias y el día a día.',
      url: 'https://www.instagram.com/marckgamerproyt/',
      hoverClass: 'hover:border-pink-500/50', iconColor: 'text-pink-500 bg-pink-500/10',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
    },
    {
      id: 'discord', name: 'Comunidad Discord', desc: 'Nuestra base de operaciones. ¡Únete al server!',
      url: 'https://discord.gg/DsDD9PTNjt',
      hoverClass: 'hover:border-indigo-500/50', iconColor: 'text-indigo-500 bg-indigo-500/10',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>
    },
    {
      id: 'facebook', name: 'Facebook', desc: 'Noticias, memes y comunidad.',
      url: 'https://www.facebook.com/share/18xhR6Fc83/',
      hoverClass: 'hover:border-blue-500/50', iconColor: 'text-blue-500 bg-blue-500/10',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
    },
    {
      id: 'twitter', name: 'X (Twitter)', desc: 'Pensamientos rápidos y avisos de directos.',
      url: 'https://x.com/marckgamerproyt',
      hoverClass: 'hover:border-slate-400/50', iconColor: 'text-slate-200 bg-slate-800',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    }
  ];

  const renderNav = () => (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="flex justify-between items-center p-4 md:p-6 max-w-7xl mx-auto">
        <button onClick={() => setActivePage('home')} className="text-xl md:text-2xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 hover:scale-105 transition-transform flex items-center gap-2">
          MARCKGAMERPROYTOFICIAL
        </button>

        <div className="hidden md:flex space-x-6 text-sm font-bold uppercase tracking-wider items-center">
          <button onClick={() => setActivePage('home')} className={`${activePage === 'home' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'} transition-colors`}>Inicio</button>
          <button onClick={() => setActivePage('events')} className={`${activePage === 'events' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'} transition-colors`}>Eventos</button>
          <button onClick={() => setActivePage('channels')} className={`${activePage === 'channels' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'} transition-colors`}>Canales</button>
          <button onClick={() => setActivePage('projects')} className={`${activePage === 'projects' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'} transition-colors`}>Proyectos</button>
          <button onClick={() => setActivePage('profile')} className={`${activePage === 'profile' ? 'text-slate-500' : 'text-slate-600 hover:text-slate-400'} transition-colors text-xs`}>Perfil</button>
        </div>

        <div className="md:hidden flex gap-3 text-[10px] sm:text-xs font-bold uppercase items-center">
          <button onClick={() => setActivePage('home')} className={activePage === 'home' ? 'text-cyan-400' : 'text-slate-400'}>Home</button>
          <button onClick={() => setActivePage('events')} className={activePage === 'events' ? 'text-cyan-400' : 'text-slate-400'}>Eventos</button>
          <button onClick={() => setActivePage('channels')} className={activePage === 'channels' ? 'text-cyan-400' : 'text-slate-400'}>Redes</button>
        </div>
      </div>
    </nav>
  );

  const renderHome = () => (
    <div className="animate-fade-up">
      <header className="max-w-4xl mx-auto text-center py-20 px-4">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-500 p-1">
          <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-3xl">
            🎮
          </div>
        </div>
        <h2 className="text-4xl md:text-6xl font-black mt-2 tracking-tighter text-white uppercase italic">
          Bienvenido a la <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Comunidad</span>
        </h2>
        <p className="mt-6 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
          Creador de contenido y apasionado por los videojuegos. ¡Únete a los desafíos y eventos en directo!
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button onClick={() => setActivePage('events')} className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-md font-black uppercase tracking-widest transition-colors shadow-lg shadow-red-500/20 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
            Ver Evento Activo
          </button>
          <button onClick={() => setActivePage('channels')} className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-md font-bold uppercase tracking-widest transition-colors">
            Todas mis Redes
          </button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto py-12 px-4 border-t border-slate-800">
        <h3 className="text-2xl md:text-3xl font-black text-white uppercase italic mb-8 border-l-4 border-purple-500 pl-4">Clips &amp; Videos</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {viralVideos.map((video) => (
            <div key={video.id} className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900/50 hover:scale-105 transition-transform cursor-pointer group">
              <div className="aspect-[9/16] bg-slate-800 relative flex items-center justify-center overflow-hidden">
                <span className="text-5xl opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300">{video.icon}</span>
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
    <div className="max-w-5xl mx-auto py-12 px-4 animate-fade-up">
      <h2 className="text-4xl font-black text-white uppercase italic border-l-4 border-red-500 pl-4 mb-10">Panel de Eventos</h2>

      <div className="grid gap-8">
        {eventsData.map((ev) => (
          <div key={ev.id} className={`bg-gradient-to-br ${ev.color === 'red' ? 'from-red-900/40 border-red-500/50' : 'from-slate-800/40 border-slate-700'} to-slate-900 border rounded-2xl p-1 md:p-8 relative overflow-hidden group`}>

            <div className={`absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity ${eventColorClasses[ev.color]}`}>
              {ev.color === 'red' ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="currentColor" viewBox="0 0 256 256"><path d="M224,128a96,96,0,1,1-96-96A96.11,96.11,0,0,1,224,128Z"></path></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="currentColor" viewBox="0 0 24 24"><path d="M19 4h-3V2h-2v2h-4V2H8v2H5c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zM5 20V12h14l.002 8H5zM19 10H5V6h14v4z"/></svg>
              )}
            </div>

            <div className="relative z-10 p-6 md:p-0 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <div className={`inline-block ${ev.color === 'red' ? 'bg-red-600' : 'bg-slate-700'} text-white font-black text-xs px-3 py-1 uppercase tracking-widest rounded-full mb-4`}>
                  {ev.status === 'ACTIVO' ? '🔥' : '⏳'} Evento {ev.type}
                </div>
                <div className="inline-block mb-4 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">
                  {ev.game}
                </div>
                <h3 className="text-3xl md:text-5xl font-black text-white uppercase italic mb-4">{ev.title}</h3>
                <p className="text-slate-300 text-lg mb-8 max-w-2xl">
                  {ev.desc}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6 md:mb-0 max-w-md">
                  <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700 text-center">
                    <div className="text-xs text-slate-400 uppercase font-bold mb-1">Estado</div>
                    <div className={ev.status === 'ACTIVO' ? 'text-green-400 font-black' : 'text-yellow-400 font-black'}>{ev.status}</div>
                  </div>
                  <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700 text-center">
                    <div className="text-xs text-slate-400 uppercase font-bold mb-1">Juego</div>
                    <div className="text-white font-black text-sm">{ev.game}</div>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-auto">
                <button
                  onClick={() => setSelectedEvent(ev)}
                  className={`w-full ${ev.color === 'red' ? 'bg-red-600 hover:bg-red-500 shadow-red-500/20' : 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-500/20'} text-white px-8 py-4 rounded-md font-black uppercase tracking-widest transition-all shadow-lg hover:scale-105`}
                >
                  Ver Detalles
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEventModal = () => {
    if (!selectedEvent) return null;
    return (
      <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up">
        <div className={`bg-slate-900 border ${selectedEvent.color === 'red' ? 'border-red-500' : 'border-cyan-500'} max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl animate-zoom-in`}>
          <div className={`h-2 ${selectedEvent.color === 'red' ? 'bg-red-600' : 'bg-cyan-600'}`}></div>
          <div className="p-8 relative">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 hover:bg-red-500 p-2 rounded-full transition-colors"
            >
              ✕
            </button>
            <div className={`inline-block ${selectedEvent.color === 'red' ? 'text-red-400 bg-red-400/10' : 'text-cyan-400 bg-cyan-400/10'} px-3 py-1 rounded-full text-xs font-black uppercase mb-4`}>
              Detalles del Evento
            </div>
            <div className="inline-block mb-4 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">
              {selectedEvent.game}
            </div>
            <h2 className="text-3xl font-black italic text-white mb-4 uppercase">{selectedEvent.title}</h2>
            <p className="text-slate-300 mb-6">{selectedEvent.desc}</p>

            <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 mb-6 font-mono text-sm">
              <div className="flex justify-between mb-2">
                <span className="text-slate-500">Juego:</span>
                <span className="text-white">{selectedEvent.game}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-500">Estado:</span>
                <span className={selectedEvent.status === 'ACTIVO' ? 'text-green-400 font-bold' : 'text-yellow-400 font-bold'}>{selectedEvent.status}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-500">Plataforma/Ubicación:</span>
                <span className="text-white">{selectedEvent.platform}</span>
              </div>
            </div>

            <div className="flex gap-4">
              {selectedEvent.link ? (
                <a
                  href={selectedEvent.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 text-center ${selectedEvent.color === 'red' ? 'bg-red-600 hover:bg-red-500' : 'bg-cyan-600 hover:bg-cyan-500'} text-white py-3 rounded font-black uppercase tracking-widest transition-colors block`}
                >
                  Participar / Formularios
                </a>
              ) : (
                <button disabled className="flex-1 bg-slate-800 text-slate-500 cursor-not-allowed py-3 rounded font-black uppercase tracking-widest transition-colors">
                  Inscripciones Cerradas
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderChannels = () => (
    <div className="max-w-6xl mx-auto py-12 px-4 animate-fade-up">
      <h2 className="text-4xl font-black text-white uppercase italic mb-10 border-l-4 border-cyan-500 pl-4">Mis Canales &amp; Redes</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {socialLinks.map((link) => (
          <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-6 bg-slate-900 border border-slate-800 p-6 rounded-2xl transition-all ${link.hoverClass} hover:-translate-y-1 hover:shadow-lg hover:bg-slate-800/50 group`}>
            <div className={`w-16 h-16 min-w-[4rem] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform ${link.iconColor}`}>
              {link.icon}
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-black text-white">{link.name}</h3>
              <p className="text-slate-400 text-sm mt-1 leading-tight">{link.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="max-w-6xl mx-auto py-12 px-4 animate-fade-up">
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
          <h3 className="text-xl font-black text-white mb-3 uppercase">App de Sorteos</h3>
          <p className="text-slate-400 text-sm mb-6 line-clamp-3">
            Sistema web personalizado que utilizo en mis directos para realizar sorteos justos y automatizados entre los espectadores y suscriptores.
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
    <div className="max-w-3xl mx-auto py-12 px-4 animate-fade-up">
      <h2 className="text-3xl font-bold text-slate-500 mb-8">Sobre Mí</h2>
      <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-slate-400 space-y-6">
        <p>Bienvenido a la comunidad MGPYO.</p>
        <div className="pl-4 border-l-2 border-cyan-700">
          <h4 className="text-white font-bold mb-1">MarckGamerPro</h4>
          <p className="text-sm">
            Creador de contenido enfocado en crear comunidad, organizar eventos competitivos como Cacerías y disfrutar del gaming junto a los espectadores. Revisa mis redes para no perderte los próximos directos.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-100 font-sans selection:bg-cyan-500/30">
      {renderNav()}

      <main className="min-h-[80vh] relative">
        {activePage === 'home' && renderHome()}
        {activePage === 'events' && renderEvents()}
        {activePage === 'channels' && renderChannels()}
        {activePage === 'projects' && renderProjects()}
        {activePage === 'profile' && renderProfile()}
      </main>

      <footer className="text-center py-10 mt-10 border-t border-slate-900 bg-black/50">
        <p className="text-2xl font-black italic tracking-tighter text-slate-800 uppercase">MARCKGAMERPROYTOFICIAL</p>
        <p className="text-xs text-slate-600 mt-2">© {new Date().getFullYear()} — MGPYO. Todos los derechos reservados.</p>
      </footer>

      {renderEventModal()}
    </div>
  );
}
