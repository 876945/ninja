import React, { useState } from 'react';
import profilePic from "../assets/profile.jpg";

export const Hero = () => {
  // Managing local form state dynamically
  const [formData, setFormData] = useState({
    name: '',
    ffId: '',
    node: '',
    message: ''
  });

  // State update handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // WhatsApp Redirect Handler
  const handleWhatsAppClick = () => {
    const phoneNumber = "9779700909821"; // Cleaned standard prefix
    const baseMessage = `Hello Ninja, I am *${formData.name || "a Legit Player"}*.\n\n`;
    const idInfo = formData.ffId ? `🎮 *My Free Fire ID:* ${formData.ffId}\n` : '';
    const nodeInfo = formData.node ? `📱 *Contact Node:* ${formData.node}\n` : '';
    const extraMsg = formData.message ? `📝 *Message:* ${formData.message}` : 'Let\'s match up and play fair together!';
    
    const finalCompiledText = encodeURIComponent(`${baseMessage}${idInfo}${nodeInfo}${extraMsg}`);
    window.open(`https://wa.me/${phoneNumber}?text=${finalCompiledText}`, '_blank');
  };

  // Direct Mailto Redirect Handler
  const handleEmailClick = () => {
    const targetEmail = "saugatbha775@gmail.com";
    const subjectLine = encodeURIComponent(`Free Fire Connection // ${formData.name || "Legit Player"}`);
    const bodyContent = encodeURIComponent(
      `Player Name: ${formData.name || 'Not Provided'}\n` +
      `Free Fire ID: ${formData.ffId || 'Not Provided'}\n` +
      `Contact Node: ${formData.node || 'Not Provided'}\n\n` +
      `Message:\n${formData.message || 'No additional details provided.'}`
    );
    window.location.href = `mailto:${targetEmail}?subject=${subjectLine}&body=${bodyContent}`;
  };

  return (
    // ID matched directly to the Navbar Home item
    <div id="home" className="bg-black text-white min-h-screen flex flex-col items-center justify-center font-mono relative overflow-hidden scroll-mt-24">
      
      {/* --- HERO MAIN SECTION --- */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-16 flex flex-col md:flex-row items-center gap-8 md:gap-24 w-full">
        
        {/* Profile Image & Status */}
        <div className="relative group flex-shrink-0 order-1 md:order-1 my-4 md:my-0">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-500 via-emerald-400 to-lime-400 blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 scale-105"></div>
          
          <div className="relative w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 aspect-square rounded-full border-4 border-green-500 overflow-hidden shadow-[0_0_20px_rgba(34,197,94,0.3)] p-1 bg-black">
            <img 
              src={profilePic} 
              alt="N1NJA-404 Profile" 
              className="w-full h-full object-cover rounded-full filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>

          <div className="absolute -bottom-1 -right-1 sm:-bottom-3 sm:-right-3 flex items-center gap-2 bg-black/80 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-green-500/30">
            <div className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-green-500"></span>
            </div>
            <p className="text-[10px] sm:text-xs font-bold text-green-400 uppercase tracking-widest drop-shadow-[0_0_8px_#4ade80]">LIVE CLIPS</p>
          </div>
        </div>

        {/* Channel Info & Actions - ID mapped directly to the Navbar About item */}
        <div id="about" className="flex-1 flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-2 w-full scroll-mt-24">
          <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-lime-400 uppercase tracking-widest mb-4 py-1 px-3 bg-lime-500/10 rounded-full border border-lime-500/30 max-w-max">
            Free Fire Battleground // <span className="text-green-300 font-extrabold shadow-[0_0_5px_#a3e635]">N1NJA-404</span>
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 drop-shadow-[0_0_15px_rgba(74,222,128,0.3)] mb-4 uppercase leading-none">
            // FairPlay.Only
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed max-w-xl md:max-w-2xl mb-8 px-2 sm:px-0">
            Welcome to the ultimate hub for authentic <strong className="text-green-300 font-bold">Free Fire</strong> players. We celebrate raw mechanical precision, strategic rushes, and pristine headshot accuracy. This platform is strictly dedicated to legit survival tactics. Cheaters, script users, and wall-hacks are heavily prohibited here.
          </p>

          {/* Dynamic Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
            <a 
              href="#projects" 
              className="flex items-center justify-center gap-3 px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl border-2 border-dashed border-emerald-500/50 bg-emerald-500/10 text-emerald-400 text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:bg-emerald-500/20 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all duration-300"
            >
              <div className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              Join Legitimate Squad [OPEN]
            </a>

            <a 
              href="#contact" 
              className="flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl border border-zinc-700 bg-zinc-950 text-zinc-300 text-xs sm:text-sm font-bold uppercase tracking-widest hover:border-lime-500 hover:bg-lime-950/20 hover:text-lime-400 hover:shadow-[0_0_15px_rgba(163,230,53,0.2)] transition-all duration-300"
            >
              Direct Link: Contact.sys
            </a>
          </div>

          {/* Anti-Cheat Disclaimer Banner */}
          <div className="mt-12 md:mt-16 w-full flex flex-col sm:flex-row items-center gap-4 p-4 sm:p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-zinc-800/50 text-2xl sm:text-3xl font-black text-red-500 border border-red-900/50 shadow-[0_0_15px_rgba(220,38,38,0.15)]">
              🚫
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-sm sm:text-base font-bold text-red-400 mb-1 uppercase tracking-wide">Anti-Hack Protocol Active</h3>
              <p className="text-xs text-zinc-500 leading-tight">We maintain a clean playground. Third-party configurations, exploits, or automated aiming assists result in instant bans. Legit players only.</p>
            </div>
          </div>
        </div>

      </div>

      {/* --- RESPONSIVE CONTACT SECTOR WITH TWIN ROUTING PROTOCOLS --- */}
      <div 
        id="contact" 
        className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 my-12 border-t border-zinc-900 scroll-mt-24"
      >
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 sm:p-10 backdrop-blur-md relative">
          
          <div className="flex flex-col items-center text-center mb-8">
            <span className="text-[10px] sm:text-xs font-bold text-green-400 tracking-widest bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20 uppercase mb-2">
              Secure Channel
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 tracking-tight uppercase">
              // Connect.Squad
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-2 max-w-md">
              Fill out your statistics below. Choose your preferred terminal transmission method to launch the secure data pipeline directly.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Game Nickname Input */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">IGN / Player Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., NINJA_X" 
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 text-zinc-200 transition-all"
                />
              </div>

              {/* Free Fire ID Input */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Free Fire Player ID</label>
                <input 
                  type="text" 
                  name="ffId"
                  value={formData.ffId}
                  onChange={handleInputChange}
                  placeholder="e.g., 1234567890" 
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 text-zinc-200 transition-all"
                />
              </div>
            </div>

            {/* Email/Discord field */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Communication Node (Email or Discord)</label>
              <input 
                type="text" 
                name="node"
                value={formData.node}
                onChange={handleInputChange}
                placeholder="ninja404#0001 or contact@domain.com" 
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 text-zinc-200 transition-all"
              />
            </div>

            {/* Message Area */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Transmission Details (Message)</label>
              <textarea 
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Let's link up for custom matches, squad rushes, or content collabs..." 
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 text-zinc-200 resize-none transition-all"
              ></textarea>
            </div>

            {/* Dual Smart Submission Gateways */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* WhatsApp Live Route */}
              <button 
                type="button"
                onClick={handleWhatsAppClick}
                className="w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs text-white bg-emerald-600 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:bg-emerald-500 hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all duration-300"
              >
                💬 Launch WhatsApp Telegram
              </button>

              {/* Direct Mail Route */}
              <button 
                type="button"
                onClick={handleEmailClick}
                className="w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs text-black bg-gradient-to-r from-green-400 to-lime-400 shadow-[0_0_15px_rgba(74,222,128,0.15)] hover:shadow-[0_0_25px_rgba(74,222,128,0.35)] transition-all duration-300"
              >
                ✉️ Secure Mail: saugatbha775
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};