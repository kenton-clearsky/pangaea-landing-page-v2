import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Globe from './components/Globe';
import InfoPanel from './components/InfoPanel';
import FeatureShowcase from './components/FeatureShowcase';
import TimelineSlider from './components/TimelineSlider';
import LayersControl from './components/LayersControl';
import DinosaurPanel from './components/DinosaurPanel';
import FeaturesSection from './components/FeaturesSection';
import IntegrationsSection from './components/IntegrationsSection';
import MetricsSection from './components/MetricsSection';
import Footer from './components/Footer';
import { GoogleGenAI } from '@google/genai';
import { dinosaurs } from './constants';
import { getFallbackMinerals } from './utils/mineralDb';
import { fetchWithRetryAndCache } from './utils/gplates';

const gplatesBaseUrl = (process.env.GPLATES_DATA_URL || '').replace(/\/$/, '') || '/gplates-data';

const App: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [mineralData, setMineralData] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Time Machine State
  const [timeAgo, setTimeAgo] = useState<number>(250);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [historicalFrames, setHistoricalFrames] = useState<Record<number, any>>({});
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const totalCount = 126; // 250 to 0 in steps of 2

  // Layers & Fossils & Boundaries state
  const [showPlateBoundaries, setShowPlateBoundaries] = useState<boolean>(true);
  const [showDinosaurFossils, setShowDinosaurFossils] = useState<boolean>(true);
  const [plateBoundariesFrames, setPlateBoundariesFrames] = useState<Record<number, any>>({});
  const [dinosaurPositions, setDinosaurPositions] = useState<Record<number, any>>({});
  const [selectedDino, setSelectedDino] = useState<any | null>(null);
  const [isLoadingBoundaries, setIsLoadingBoundaries] = useState<boolean>(false);

  const displayTimeAgo = Math.max(0, timeAgo);

  useEffect(() => {
    const fetchFrames = async () => {
      // Points string for reconstructing dinosaurs: "lon,lat,lon,lat..."
      const pointsString = dinosaurs.map(d => `${d.modernLon},${d.modernLat}`).join(',');

      // Create a list of all times we need to fetch (steps of 2 Ma)
      const times: number[] = [];
      for (let t = 250; t >= 0; t -= 2) {
        times.push(t);
      }

      // We process requests in chunks of 15 to balance speed and avoid browser rate/socket limiting
      const chunkSize = 15;
      for (let i = 0; i < times.length; i += chunkSize) {
        const chunk = times.slice(i, i + chunkSize);
        await Promise.all(chunk.map(async (t) => {
          if (t === 0) {
            setLoadedCount(prev => prev + 1);
            return; // Modern data is handled by TopoJSON
          }

          // Fetch Coastlines
          const fetchCoast = fetchWithRetryAndCache(`${gplatesBaseUrl}/coastlines/${t}.json`)
            .then(data => {
              setHistoricalFrames(prev => ({ ...prev, [t]: data }));
            })
            .catch(e => {
              console.error(`Failed to fetch coastlines frame ${t}`, e);
            });

          // Fetch Reconstructed Dinosaur Points
          const fetchDino = fetchWithRetryAndCache(`${gplatesBaseUrl}/dinos/${t}.json`)
            .then(data => {
              setDinosaurPositions(prev => ({ ...prev, [t]: data }));
            })
            .catch(e => {
              console.error(`Failed to fetch dinosaur coordinates for frame ${t}`, e);
            });

          // Wait for both to settle for this time tick
          await Promise.allSettled([fetchCoast, fetchDino]);
          setLoadedCount(prev => prev + 1);
        }));
      }
    };
    fetchFrames();
  }, []);

  // Lazy load plate boundaries on-demand as time progresses (matched to steps of 2 Ma)
  useEffect(() => {
    if (!showPlateBoundaries) return;
    const epoch = Math.round(displayTimeAgo / 2) * 2;
    if (epoch === 0) return; // Custom boundaries not needed on modern day

    if (!plateBoundariesFrames[epoch]) {
      setIsLoadingBoundaries(true);
      fetchWithRetryAndCache(`${gplatesBaseUrl}/plates/${epoch}.json`)
        .then(data => {
          setPlateBoundariesFrames(prev => ({ ...prev, [epoch]: data }));
        })
        .catch(err => {
          console.error(`Failed to fetch plate boundaries for ${epoch} Ma`, err);
          // Gently prevent infinite retry loops by storing an empty object or null if it fails
          setPlateBoundariesFrames(prev => ({ ...prev, [epoch]: { type: "FeatureCollection", features: [] } }));
        })
        .finally(() => setIsLoadingBoundaries(false));
    }
  }, [displayTimeAgo, showPlateBoundaries, plateBoundariesFrames]);

  useEffect(() => {
    if (!isPlaying) return;
    
    let lastTime = performance.now();
    let animationFrameId: number;

    const animate = (time: number) => {
      const deltaTime = time - lastTime;
      lastTime = time;

      setTimeAgo(prev => {
        // 36 seconds at 10 Ma/sec = 360 Ma
        if (prev <= -360) {
          return 250; // Loop back to Pangaea
        }
        // 250 Ma over ~25 seconds = 10 Ma per second = 0.01 Ma per ms
        return prev - (deltaTime * 0.01);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying]);

  const handlePanelClose = useCallback(() => {
    setSelectedCountry(null);
    setMineralData(null);
    setError(null);
  }, []);

  const handleDinoSelect = useCallback((dino: any) => {
    setSelectedCountry(null);
    setMineralData(null);
    setSelectedDino(dino);
  }, []);

  const handleDinoClose = useCallback(() => {
    setSelectedDino(null);
  }, []);

  const handleCountrySelect = useCallback(async (countryName: string) => {
    if (displayTimeAgo > 0) return; // Disable country selection in the past

    setSelectedDino(null); // Close dinosaur panel when country is selected

    if (selectedCountry === countryName) {
      handlePanelClose();
      return;
    }

    setSelectedCountry(countryName);
    setIsLoading(true);
    setError(null);
    setMineralData(null);

    // Local lookup helper
    const loadLocalFallback = () => {
      const localData = getFallbackMinerals(countryName);
      if (localData) {
        setMineralData(localData);
        return true;
      }
      return false;
    };

    const apiKey = process.env.API_KEY;
    const hasKey = apiKey && apiKey !== 'undefined' && apiKey.trim() !== '';

    if (!hasKey) {
      const loaded = loadLocalFallback();
      if (!loaded) {
        setError('No geological resource database records found for this country.');
      }
      setIsLoading(false);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey: apiKey as string });
      const prompt = `List the top mineral resources for ${countryName}. Respond with only a JSON array of strings containing up to 5 of the most significant resources. For example: ["Coal", "Iron Ore", "Gold"]`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text.trim();
      // Clean the response to ensure it's valid JSON
      const jsonString = text.replace(/```json|```/g, '').trim();
      const data = JSON.parse(jsonString);
      
      if (Array.isArray(data)) {
        setMineralData(data);
      } else {
        throw new Error('Invalid data format received.');
      }

    } catch (e) {
      console.warn("Gemini API retrieval failed. Utilizing offline fallback database.", e);
      const loaded = loadLocalFallback();
      if (!loaded) {
        setError('Failed to fetch mineral data. Please try again later.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [selectedCountry, handlePanelClose, displayTimeAgo]);

  return (
    <div className="bg-[#0a0f1f] text-gray-200 min-h-screen font-sans">
      <Header />
      <main>
        {/* Hero Section */}
        <section id="explore" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
          <div className="absolute inset-0">
            <Globe 
              onCountrySelect={handleCountrySelect}
              selectedCountry={selectedCountry}
              onDeselect={handlePanelClose}
              timeAgo={displayTimeAgo}
              historicalFrames={historicalFrames}
              showPlateBoundaries={showPlateBoundaries}
              showDinosaurFossils={showDinosaurFossils}
              plateBoundariesFrames={plateBoundariesFrames}
              dinosaurPositions={dinosaurPositions}
              selectedDino={selectedDino}
              onDinoSelect={handleDinoSelect}
            />
          </div>
          <div className="absolute inset-0 bg-black bg-opacity-40 pointer-events-none"></div>
          <FeatureShowcase />
          <TimelineSlider
            timeAgo={displayTimeAgo}
            onChange={(val) => {
              setTimeAgo(val);
              setIsPlaying(false);
            }}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            loadedCount={loadedCount}
            totalCount={totalCount}
          />
          <LayersControl
            showPlateBoundaries={showPlateBoundaries}
            setShowPlateBoundaries={setShowPlateBoundaries}
            showDinosaurFossils={showDinosaurFossils}
            setShowDinosaurFossils={setShowDinosaurFossils}
            isLoadingBoundaries={isLoadingBoundaries}
            timeAgo={displayTimeAgo}
          />
          <div className="relative z-10 px-4 pointer-events-none">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white uppercase" style={{ textShadow: '0 0 15px rgba(0, 255, 255, 0.5)' }}>
              PANGAEA
            </h1>
            <p className="mt-4 text-lg md:text-2xl text-cyan-200 max-w-3xl mx-auto">
              A unified geophysical AI ecosystem merging multi-modal search, advanced analytics, and a robust microservice architecture.
            </p>
          </div>
          <InfoPanel 
            country={selectedCountry}
            data={mineralData}
            isLoading={isLoading}
            error={error}
            onClose={handlePanelClose}
          />
          <DinosaurPanel
            dino={selectedDino}
            onClose={handleDinoClose}
          />
        </section>

        {/* Feature Cards Grid Section */}
        <FeaturesSection />

        {/* System Integration Section */}
        <IntegrationsSection />

        {/* Performance Metrics Section */}
        <MetricsSection />
      </main>
      
      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default App;
