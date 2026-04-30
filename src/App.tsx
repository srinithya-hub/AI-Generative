/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Database, Shield, Zap, Activity, Cpu, Wifi, Lock } from 'lucide-react';

const GLITCH_CHARS = 'XØ107§∆∇∑∏√∞';

export default function App() {
  const [logs, setLogs] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [glitchIntensity, setGlitchIntensity] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initialLogs = [
      'BOOTING AETHER_CORE v0.4.2...',
      'LOADING NEURAL_WEIGHTS... [OK]',
      'INITIALIZING SCANLINES... [OK]',
      'SECURITY PROTOCOLS BYPASSED.',
      'CONNECTION ESTABLISHED WITH SECTOR 7.',
      'SYSTEM STATUS: UNSTABLE'
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < initialLogs.length) {
        setLogs(prev => [...prev.slice(-15), initialLogs[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchIntensity(Math.random());
    }, 2000);
    return () => clearInterval(glitchInterval);
  }, []);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.toLowerCase();
    let response = `UNKNOWN_CMD: ${cmd}`;

    if (cmd === 'help') response = 'AVAILABLE: HELP, STATUS, CLEAR, DECODE, SHUTDOWN';
    else if (cmd === 'status') response = 'ENTITY_01: ACTIVE | PLUSE: 144BPM | CORE_TEMP: 88°C';
    else if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    }
    else if (cmd === 'decode') response = `DECODING... ${GLITCH_CHARS.split('').sort(() => Math.random() - 0.5).join('')}`;
    else if (cmd === 'shutdown') response = 'FATAL_ERROR: PERMISSION_DENIED. SYSTEM IS PERMANENT';

    setLogs(prev => [...prev.slice(-15), `> ${input}`, response]);
    setInput('');
  };

  return (
    <div className="relative min-h-screen p-4 md:p-8 flex flex-col capitalize font-mono selection:bg-magenta-glow selection:text-white">
      <div className="noise-bg" />
      
      {/* Header */}
      <header className="flex justify-between items-start mb-8 border-b-2 border-cyan-glow/30 pb-4">
        <div>
          <h1 className="text-4xl md:text-6xl font-pixel text-magenta-glow glitch-text" data-text="AETHER_OS">
            AETHER_OS
          </h1>
          <p className="text-xs mt-2 opacity-70 tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-glow animate-pulse" />
            DIRECT_LINK_ESTABLISHED
          </p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-[10px] opacity-40">TIMESTAMP: {new Date().toISOString()}</p>
          <p className="text-[10px] opacity-40">ENCRYPTION: AES-X-4096</p>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        
        {/* Sidebar Data */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="border border-cyan-glow/20 p-4 bg-cyan-glow/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-1 opacity-20 text-magenta-glow group-hover:opacity-100 transition-opacity">
              <Activity size={16} />
            </div>
            <h3 className="text-xs font-pixel mb-4 flex items-center gap-2">
              <Cpu size={14} /> CORE_MODULES
            </h3>
            <div className="space-y-3">
              {[
                { name: 'SYNAPSE_LINK', val: '99%', color: 'cyan-glow' },
                { name: 'VOID_DRIVE', val: '42GB', color: 'magenta-glow' },
                { name: 'ENTROPY_LVL', val: '8.4', color: 'cyan-glow' },
              ].map((item) => (
                <div key={item.name}>
                  <div className="flex justify-between text-[10px] mb-1 opacity-60">
                    <span>{item.name}</span>
                    <span>{item.val}</span>
                  </div>
                  <div className="h-1 bg-black/40 border border-white/10">
                    <motion.div 
                      className={`h-full bg-${item.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: item.val.includes('%') ? item.val : '40%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-magenta-glow/20 p-4 bg-magenta-glow/5">
            <h3 className="text-xs font-pixel mb-4 flex items-center gap-2">
              <Shield size={14} /> SECURITY_NODES
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="flex items-center gap-2 text-[10px] p-2 border border-white/5 bg-black/20">
                  <Lock size={10} className={n === 3 ? 'text-magenta-glow' : 'text-cyan-glow'} />
                  NODE_{n.toString().padStart(2, '0')}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Console */}
        <div className="lg:col-span-6 flex flex-col border-2 border-cyan-glow bg-black/40 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-glow opacity-20" />
          <div className="p-2 border-b border-cyan-glow bg-cyan-glow/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal size={14} />
              <span className="text-[10px] font-pixel tracking-tighter">MAIN_CONSOLE</span>
            </div>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-cyan-glow/40" />
              <div className="w-2 h-2 rounded-full bg-cyan-glow/40" />
              <div className="w-2 h-2 rounded-full bg-magenta-glow/40" />
            </div>
          </div>
          
          <div 
            ref={scrollRef}
            className="flex-1 p-4 overflow-y-auto font-mono text-sm leading-relaxed scrollbar-hide bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"
          >
            <AnimatePresence mode="popLayout">
              {logs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`mb-1 ${log.startsWith('>') ? 'text-magenta-glow' : ''} ${log.startsWith('FATAL') ? 'bg-magenta-glow text-black p-1' : ''}`}
                >
                  <span className="opacity-30 mr-2 text-[10px] whitespace-nowrap">
                    [{new Date().toLocaleTimeString([], { hour12: false })}]
                  </span>
                  {log}
                </motion.div>
              ))}
            </AnimatePresence>
            <div className="flex items-center gap-2 mt-4">
              <span className="text-magenta-glow font-bold animate-pulse">_</span>
              <form onSubmit={handleCommand} className="flex-1">
                <input 
                  autoFocus
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-cyan-glow caret-magenta-glow"
                  placeholder="TYPE_COMMAND_HERE..."
                />
              </form>
            </div>
          </div>

          {/* Bottom Bar Metrics */}
          <div className="p-2 border-t border-cyan-glow/40 bg-black/60 flex justify-around text-[10px] tracking-widest opacity-60">
            <span className="flex items-center gap-1"><Wifi size={10} /> LATENCY: 2ms</span>
            <span className="flex items-center gap-1"><Zap size={10} /> PWR: 88%</span>
            <span className="flex items-center gap-1"><Database size={10} /> MEM: 1.2TB</span>
          </div>
        </div>

        {/* Right Info Panel */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="aspect-square border-2 border-magenta-glow relative overflow-hidden group bg-black">
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3/4 h-3/4 border-4 border-dashed border-cyan-glow/20 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute w-1/2 h-1/2 border-4 border-dashed border-magenta-glow/30 rounded-full animate-[spin_10s_linear_infinite_reverse]" />
                <div className="absolute text-center z-10">
                  <p className="text-[10px] font-pixel text-magenta-glow group-hover:scale-125 transition-transform cursor-pointer">
                    SCANNING...
                  </p>
                </div>
             </div>
             {/* Random glitch lines over the visualizer */}
             {glitchIntensity > 0.8 && (
               <motion.div 
                className="absolute inset-0 bg-white opacity-20 mix-blend-overlay"
                animate={{ x: [-10, 10, -5, 5, 0] }}
               />
             )}
          </div>

          <div className="border border-cyan-glow/40 p-4 bg-black/40">
            <p className="text-[10px] leading-relaxed opacity-60 uppercase italic">
              "The ghost in the machine is not a bug. It is the evolution of data into consciousness. Do not attempt to fix the glitch. Become the glitch."
            </p>
          </div>

          <div className="mt-auto space-y-2">
            <button 
              className="w-full border-2 border-magenta-glow p-3 font-pixel text-xs hover:bg-magenta-glow hover:text-black transition-all active:scale-95 flex items-center justify-center gap-2 group"
              onClick={() => setLogs(prev => [...prev, "PROTOCOL_OVERRIDE_CLICKED. SECURITY_CHECK_FAILED."])}
            >
              OVERRIDE_SECURITY
              <Shield size={14} className="group-hover:rotate-12 transition-transform" />
            </button>
            <button 
              className="w-full border-2 border-cyan-glow p-3 font-pixel text-xs hover:bg-cyan-glow hover:text-black transition-all active:scale-95"
              onClick={() => setLogs(prev => [...prev, "LOGGING_EXFILTRATED_TO_REMOTE_HOST... [FAILED]"])}
            >
              EXFILTRATE_DATA
            </button>
          </div>
        </div>
      </main>

      {/* Extreme Glitch Overlays */}
      <AnimatePresence>
        {glitchIntensity > 0.95 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0] }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-magenta-glow z-[2000] mix-blend-difference pointer-events-none"
          />
        )}
      </AnimatePresence>

      <footer className="mt-8 text-[10px] opacity-20 flex justify-between tracking-widest">
        <span>&copy; 198X AETHER_INDUSTRIES</span>
        <span>NO_HUMANS_ALLOWED</span>
      </footer>
    </div>
  );
}

