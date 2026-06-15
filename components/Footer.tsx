import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#04060f] border-t border-cyan-500/10 py-16 relative overflow-hidden text-gray-500 text-xs">
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,rgba(0,255,255,0.015),transparent)] pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pb-12 border-b border-gray-900">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center border border-cyan-400/20">
                <svg className="w-4.5 h-4.5 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18M12 3a9 9 0 0 1 9 9m-9-9a9 9 0 0 0-9 9m9 9a9 9 0 0 1 9-9m-9 9a9 9 0 0 0-9-9" />
                </svg>
              </div>
              <span className="text-sm font-black uppercase tracking-widest text-white">
                Pangaea <span className="text-cyan-400 font-light">AI</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              A unified geophysical AI ecosystem merging multi-modal search, advanced analytics, and a robust microservice architecture.
            </p>
            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {['Vite', 'React', 'Tailwind CSS', 'D3.js', 'Framer Motion'].map((tech, i) => (
                <span key={i} className="px-2.5 py-0.5 rounded-full bg-gray-950/80 border border-gray-800 text-[9px] font-mono text-cyan-500/70 hover:text-cyan-400 transition-colors">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links Col 1 */}
          <div className="col-span-2 md:col-span-2 text-left">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-white mb-4">Platform</h5>
            <ul className="space-y-2.5">
              <li><a href="#explore" className="hover:text-cyan-400 transition-colors">Interactive Globe</a></li>
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">Core Features</a></li>
              <li><a href="#architecture" className="hover:text-cyan-400 transition-colors">Architecture</a></li>
              <li><a href="#metrics" className="hover:text-cyan-400 transition-colors">Metrics</a></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div className="col-span-2 md:col-span-2 text-left">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-white mb-4">Integrations</h5>
            <ul className="space-y-2.5 text-gray-500">
              <li><a href="https://gws.gplates.org" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">GPlates API</a></li>
              <li><a href="https://d3js.org" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">D3.js Geo</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">GitHub Repository</a></li>
            </ul>
          </div>

          {/* Legal Col */}
          <div className="col-span-2 md:col-span-3 text-left">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-white mb-4">Legal</h5>
            <ul className="space-y-2.5">
              <li><a href="#terms" className="hover:text-cyan-400 transition-colors">Terms of Service</a></li>
              <li><a href="#privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#security" className="hover:text-cyan-400 transition-colors">Security Policy</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Pangaea AI Project. All rights reserved.</p>
          <div className="flex space-x-6 text-[10px]">
            <span className="text-gray-600">Secure Network mTLS Active</span>
            <span className="text-gray-600">v1.0.0 Stable</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
