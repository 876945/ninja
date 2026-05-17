import React from 'react';

export const Links = () => {
  // Centralized Data Matrix for easy maintenance
  const linkCards = [
    {
      name: "YouTube // Clips & Streams",
      platform: "YouTube",
      description: "Prastine headshots, mechanical precision highlight tapes, and competitive survival matches.",
      url: "https://youtube.com/@404-s-b?si=DZqOfA8M5bH7eD9u", // Paste your YouTube link here
      borderColor: "group-hover:border-red-500",
      textColor: "text-red-400",
      glowColor: "group-hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]",
      icon: "📺"
    },
    {
      name: "Discord // Clan HQ",
      platform: "Discord",
      description: "Join the verified community server. Team up for customized scrims and safe zones.",
      url: "https://discord.gg/KF9E5xsvf", // Paste your Discord link here
      borderColor: "group-hover:border-indigo-500",
      textColor: "text-indigo-400",
      glowColor: "group-hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]",
      icon: "💬"
    },
    {
      name: "Instagram // Highlights",
      platform: "Instagram",
      description: "Daily short-form clutch moments, setup reveals, and quick strategic updates.",
      url: "https://www.instagram.com/n1nja404.exe/", // Paste your Instagram link here
      borderColor: "group-hover:border-pink-500",
      textColor: "text-pink-400",
      glowColor: "group-hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]",
      icon: "📸"
    },
    {
      name: "GitHub // Source Codes",
      platform: "GitHub",
      description: "Review config mechanics, open-source terminal assets, and fair-play engine repositories.",
      url: "https://github.com/876945", // Paste your GitHub link here
      borderColor: "group-hover:border-purple-500",
      textColor: "text-purple-400",
      glowColor: "group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]",
      icon: "💻"
    }
  ];

  return (
    <div className="bg-black text-white py-16 px-4 sm:px-6 font-mono border-t border-zinc-900 relative overflow-hidden">
      
      {/* Background Grid Pattern for Cyber Atmosphere */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#080808_1px,transparent_1px),linear-gradient(to_bottom,#080808_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[10px] sm:text-xs font-bold text-lime-400 tracking-widest bg-lime-500/10 px-3 py-1 rounded-full border border-lime-500/20 uppercase mb-3">
            External Matrix Nodes
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-400 tracking-tighter uppercase">
            // Access.Center
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-2 max-w-md px-4">
            Connect across secondary platforms. Intercept direct uploads, public code repositories, and secure social rooms.
          </p>
        </div>

        {/* Responsive Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {linkCards.map((card, index) => (
            <a
              key={index}
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-start gap-4 p-5 sm:p-6 bg-zinc-950/40 border border-zinc-900 rounded-2xl hover:bg-zinc-900/20 ${card.borderColor} transition-all duration-300 ${card.glowColor}`}
            >
              {/* Terminal Icon Node */}
              <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 text-xl group-hover:scale-105 transition-transform duration-300">
                {card.icon}
              </div>

              {/* Dynamic Information Block */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm sm:text-base font-bold text-zinc-200 tracking-wide uppercase truncate group-hover:text-white transition-colors">
                    {card.name}
                  </h3>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 ${card.textColor} tracking-widest uppercase`}>
                    Link
                  </span>
                </div>
                <p className="text-xs text-zinc-500 leading-normal line-clamp-2 sm:line-clamp-none">
                  {card.description}
                </p>
                <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest group-hover:text-lime-400 transition-colors">
                  Establish Connection <span>&rarr;</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </div>
  );
};