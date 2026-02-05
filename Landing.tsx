
import React, { useEffect, useState, useMemo } from 'react';

interface LandingProps {
  onGetStarted: () => void;
  onExplorePresets: () => void;
  onLearnTechnique: () => void;
  t: any;
}

const Landing: React.FC<LandingProps> = ({ onGetStarted, onExplorePresets, onLearnTechnique, t }) => {
  const [typedText, setTypedText] = useState('');
  const fullText = "Digital Creator | Coffee Addict ☕ | Turning pixels into dreams ✨";

  const socialIconsConfig = [
    { name: 'Instagram', color: 'from-pink-500 via-purple-500 to-orange-500', icon: '📸' },
    { name: 'TikTok', color: 'from-black via-gray-900 to-red-500', icon: '🎵' },
    { name: 'LinkedIn', color: 'from-blue-600 to-blue-400', icon: '💼' },
    { name: 'Twitter', color: 'from-sky-500 to-blue-500', icon: '🐦' },
  ];

  // Pre-generate random stars
  const stars = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: 2 + Math.random() * 4,
    }));
  }, []);

  // Pre-generate orbiting social icons
  const orbitingIcons = useMemo(() => {
    const icons = [
        ...socialIconsConfig,
        { name: 'Youtube', color: 'from-red-600 to-red-500', icon: '▶️' }, 
        { name: 'Snapchat', color: 'from-yellow-400 to-yellow-300', icon: '👻' },
        { name: 'Facebook', color: 'from-blue-600 to-blue-500', icon: '👍' },
        { name: 'Threads', color: 'from-black to-slate-800', icon: '🧵' }
    ];
    return icons.map((item, i) => ({
      id: i,
      ...item,
      radius: 250 + Math.random() * 120, // Radius between 250px and 370px
      duration: 25 + Math.random() * 25, // Duration between 25s and 50s for slow orbit
      delay: Math.random() * -50, // Random start time
      reverse: Math.random() > 0.5, // Clockwise or Counter-clockwise
      size: 0.8 + Math.random() * 0.4, // Size multiplier
    }));
  }, []);

  // Typing effect logic
  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timeout: NodeJS.Timeout;

    const type = () => {
      setTypedText(current => {
        if (!isDeleting && current.length < fullText.length) {
          return fullText.slice(0, current.length + 1);
        } else if (isDeleting && current.length > 0) {
          return fullText.slice(0, current.length - 1);
        } else if (!isDeleting && current.length === fullText.length) {
          isDeleting = true;
          timeout = setTimeout(type, 2000); // Pause at end
          return current;
        } else if (isDeleting && current.length === 0) {
          isDeleting = false;
          timeout = setTimeout(type, 500); // Pause before restarting
          return current;
        }
        return current;
      });
      
      if (!timeout) {
        timeout = setTimeout(type, isDeleting ? 30 : 50);
      }
    };

    timeout = setTimeout(type, 100);
    return () => clearTimeout(timeout);
  }, []);

  const reactions = ['❤️', '🔥', '😍', '👏', '🚀', '💯'];

  return (
    <div className="overflow-hidden bg-custom-bg relative flex flex-col min-h-screen">
      {/* Background Ambience & Twinkling Stars */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Large Ambience Blobs */}
        <div className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[100px] animate-float-delayed" />
        
        {/* Twinkling Star Field */}
        <div className="absolute inset-0">
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute bg-white rounded-full animate-twinkle opacity-0"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: `${star.delay}s`,
                animationDuration: `${star.duration}s`,
                boxShadow: star.size > 2 ? '0 0 10px rgba(255,255,255,0.8)' : 'none'
              }}
            />
          ))}
        </div>
        
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col justify-center w-full max-w-7xl mx-auto px-6 pt-16 lg:pt-24 pb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-center">
          
          {/* LEFT: Text Content */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start relative z-20">
             <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-fade-in-up" style={{ animationDelay: '0ms' }}>
               <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
               <span className="text-[11px] font-black uppercase tracking-[0.2em] text-custom-muted">AI Neural Engine v2.0 Live</span>
             </div>

             <h1 className="text-5xl sm:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.95] mb-8 text-custom-text animate-fade-in-up" style={{ animationDelay: '100ms' }}>
               GO <span className="gradient-text">VIRAL</span><br />
               BY DESIGN.
             </h1>

             <p className="text-lg md:text-xl text-custom-muted font-medium leading-relaxed max-w-xl mb-10 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
               Stop guessing. Start growing. Use military-grade AI to engineer the perfect social bio that converts visitors into followers instantly.
             </p>

             <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto animate-fade-in-up" style={{ animationDelay: '300ms' }}>
               <button onClick={onGetStarted} className="px-10 py-5 rounded-2xl premium-gradient text-white font-black uppercase tracking-widest shadow-[0_0_30px_-5px_rgba(168,85,247,0.5)] hover:shadow-[0_0_50px_-5px_rgba(168,85,247,0.7)] hover:scale-105 transition-all duration-300">
                 Generate
               </button>
               <button onClick={onExplorePresets} className="px-10 py-5 rounded-2xl glass border-custom-glass text-custom-text font-bold uppercase tracking-widest hover:bg-white/5 transition-all duration-300">
                 View Gallery
               </button>
             </div>

             <div className="mt-16 flex flex-col sm:flex-row items-center gap-6 opacity-70 hover:opacity-100 transition-opacity duration-500 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                <span className="text-xs font-black uppercase tracking-widest text-custom-muted">Trusted by creators on</span>
                <div className="flex gap-6 text-2xl grayscale hover:grayscale-0 transition-all">
                   <span title="Instagram">📸</span><span title="TikTok">🎵</span><span title="Twitter">🐦</span><span title="LinkedIn">💼</span>
                </div>
             </div>
          </div>

          {/* RIGHT: Visual Mockup */}
          <div className="relative perspective-1000 hidden lg:flex justify-center items-center h-[800px] z-10 w-full">
             
             {/* Orbiting Social Media Icons Layer */}
             <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
                {orbitingIcons.map((item) => (
                   <div
                      key={`orbit-${item.id}`}
                      className={`absolute flex items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-[0_0_15px_rgba(0,0,0,0.3)] backdrop-blur-sm bg-opacity-90`}
                      style={{
                         width: `${item.size * 2.8}rem`,
                         height: `${item.size * 2.8}rem`,
                         fontSize: `${item.size * 1.4}rem`,
                         opacity: 0.9,
                         '--orbit-radius': `${item.radius}px`,
                         animation: `${item.reverse ? 'orbit-motion-reverse' : 'orbit-motion'} ${item.duration}s linear infinite`,
                         animationDelay: `${item.delay}s`
                      } as React.CSSProperties}
                   >
                      <span className="drop-shadow-md">{item.icon}</span>
                   </div>
                ))}
             </div>

             {/* Sparkle Field specifically around the phone */}
             <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div
                    key={`hero-sparkle-${i}`}
                    className="absolute bg-purple-400 rounded-full animate-twinkle opacity-0"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${20 + Math.random() * 60}%`,
                      width: `${Math.random() * 4 + 2}px`,
                      height: `${Math.random() * 4 + 2}px`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${1.5 + Math.random() * 2}s`,
                      boxShadow: '0 0 15px rgba(168,85,247,0.6)'
                    }}
                  />
                ))}
             </div>

             {/* 3D Container */}
             <div className="relative w-[340px] xl:w-[380px] animate-float transform preserve-3d z-20">
                
                {/* Phone Body */}
                <div className="relative bg-[#0f172a] rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden z-20">
                  
                   {/* Notch/Camera Area */}
                   <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 z-50 rounded-b-xl w-40 mx-auto" />

                   {/* Screen Content */}
                   <div className="h-[680px] bg-custom-bg relative overflow-hidden flex flex-col">
                      
                      {/* Floating Reactions - Inside phone screen */}
                      <div className="absolute inset-0 pointer-events-none z-0">
                          {Array.from({ length: 8 }).map((_, i) => (
                             <div 
                               key={i}
                               className="absolute text-3xl animate-float-up opacity-0"
                               style={{
                                  left: `${10 + Math.random() * 80}%`,
                                  animationDelay: `${Math.random() * 4}s`,
                                  animationDuration: `${3 + Math.random() * 2}s`
                               }}
                             >
                                {reactions[Math.floor(Math.random() * reactions.length)]}
                             </div>
                          ))}
                       </div>

                      {/* Header Image */}
                      <div className="h-36 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative shrink-0">
                         <div className="absolute -bottom-12 left-6">
                            <div className="w-24 h-24 rounded-full border-4 border-custom-bg bg-slate-200 overflow-hidden shadow-lg">
                               <img src="https://i.pravatar.cc/300?u=biogen" alt="Profile" className="w-full h-full object-cover" />
                            </div>
                         </div>
                      </div>
                      
                      {/* Profile Info */}
                      <div className="pt-14 px-6 pb-6 relative z-10">
                         <div className="flex justify-between items-start mb-4">
                            <div>
                               <h3 className="text-xl font-black text-custom-text">Alex Creator</h3>
                               <p className="text-xs text-custom-muted font-medium">@alex_viral</p>
                            </div>
                            <button className="px-5 py-2 rounded-full bg-custom-text text-custom-bg text-xs font-black uppercase tracking-wide hover:scale-105 transition-transform">Follow</button>
                         </div>

                         {/* Dynamic Bio Area */}
                         <div className="p-4 rounded-2xl glass border-custom-glass bg-white/5 mb-6 min-h-[100px] flex items-center">
                            <p className="text-sm font-medium text-custom-text leading-relaxed">
                               {typedText}<span className="animate-pulse ml-0.5 w-1 h-4 bg-purple-500 inline-block align-middle" />
                            </p>
                         </div>

                         {/* Stats */}
                         <div className="flex justify-between px-2 mb-6 border-b border-white/10 pb-6">
                            <div className="text-center">
                               <p className="text-lg font-black text-custom-text">125K</p>
                               <p className="text-[9px] text-custom-muted uppercase font-bold tracking-wider">Followers</p>
                            </div>
                            <div className="text-center">
                               <p className="text-lg font-black text-custom-text">1.2M</p>
                               <p className="text-[9px] text-custom-muted uppercase font-bold tracking-wider">Likes</p>
                            </div>
                            <div className="text-center">
                               <p className="text-lg font-black text-custom-text">450</p>
                               <p className="text-[9px] text-custom-muted uppercase font-bold tracking-wider">Posts</p>
                            </div>
                         </div>

                         {/* Mock Feed Grid */}
                         <div className="grid grid-cols-3 gap-2 overflow-y-auto max-h-[260px] pr-1 scrollbar-hide">
                            {[1,2,3,4,5,6,7,8,9].map(i => (
                               <div key={i} className="aspect-square rounded-lg bg-white/5 border border-white/5 animate-pulse relative overflow-hidden group">
                                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                               </div>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>

                {/* Floating Badge: Engagement */}
                <div className="absolute top-[15%] -right-12 glass p-4 rounded-2xl animate-float-side z-30 shadow-xl border border-purple-500/30 bg-[#0f172a]/80 backdrop-blur-xl">
                   <div className="flex items-center gap-3">
                      <span className="text-2xl">🚀</span>
                      <div>
                         <p className="text-sm font-black text-custom-text">+450%</p>
                         <p className="text-[8px] uppercase tracking-widest text-custom-muted">Engagement</p>
                      </div>
                   </div>
                </div>

                {/* Floating Badge: Verified */}
                <div className="absolute bottom-[20%] -left-12 glass p-4 rounded-2xl animate-float z-30 shadow-xl border border-green-500/30 bg-[#0f172a]/80 backdrop-blur-xl" style={{ animationDelay: '1s' }}>
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs shadow-[0_0_15px_rgba(34,197,94,0.5)]">✓</div>
                      <div>
                         <p className="text-sm font-black text-custom-text">Verified</p>
                         <p className="text-[8px] uppercase tracking-widest text-custom-muted">Identity</p>
                      </div>
                   </div>
                </div>

             </div>
          </div>
        </div>
      </div>

      {/* Infinite Marquee Section */}
      <div className="border-t border-custom-glass bg-custom-card/30 py-6 overflow-hidden relative mt-auto z-20">
         <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-custom-bg to-transparent z-10 pointer-events-none" />
         <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-custom-bg to-transparent z-10 pointer-events-none" />
         
         <div className="flex w-[200%] animate-marquee hover:[animation-play-state:paused]">
            {[0, 1].map((set) => (
              <div key={set} className="flex justify-around min-w-[50%] px-4 gap-12 md:gap-20 items-center">
                 {socialIconsConfig.map((s, i) => (
                    <div key={`${set}-${i}`} className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity cursor-default group">
                       <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          <span className="text-sm md:text-base">{s.icon}</span>
                       </div>
                       <span className="text-xs md:text-sm font-black uppercase tracking-widest text-custom-muted hidden sm:block">{s.name}</span>
                    </div>
                 ))}
                 <span className="text-xl opacity-10 font-thin">///</span>
                 <div className="text-xs md:text-sm font-black uppercase tracking-widest text-custom-muted opacity-40">Influencers</div>
                 <span className="text-xl opacity-10 font-thin">///</span>
                 <div className="text-xs md:text-sm font-black uppercase tracking-widest text-custom-muted opacity-40">Brands</div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default Landing;
