
import React from 'react';

interface InfoPanelProps {
  country: string | null;
  data: string[] | null;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ country, data, isLoading, error, onClose }) => {
  if (!country) return null;

  return (
    <div
      className="absolute top-24 left-6 md:left-12 z-20 w-full max-w-sm p-6 bg-gray-900/80 backdrop-blur-md rounded-xl border border-cyan-500/30 shadow-2xl shadow-[0_0_30px_rgba(34,211,238,0.15)] text-left animate-fade-in"
      style={{ animation: 'fade-in 0.5s ease-out' }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-white">{country}</h2>
          <p className="text-sm text-cyan-300 mb-4">Primary Mineral Resources</p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
          aria-label="Close panel"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="h-40 overflow-y-auto pr-2">
        {isLoading && (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
          </div>
        )}
        {error && (
            <div className="text-red-400 bg-red-900/30 p-3 rounded-lg text-sm">
                <p className="font-semibold">Error</p>
                <p>{error}</p>
            </div>
        )}
        {data && (
          <ul className="space-y-2">
            {data.map((item, index) => (
              <li key={index} className="flex items-center text-gray-300 animate-fade-in-item" style={{ animationDelay: `${index * 100}ms`}}>
                <svg className="w-4 h-4 mr-3 text-cyan-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-item {
            from { opacity: 0; transform: translateX(-10px); }
            to { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .animate-fade-in-item { opacity: 0; animation: fade-in-item 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default InfoPanel;
