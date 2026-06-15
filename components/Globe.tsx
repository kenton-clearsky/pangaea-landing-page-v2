import React, { useRef, useEffect } from 'react';
import { dinosaurs } from '../constants';

// d3 and topojson are loaded from script tags in index.html
declare const d3: any;
declare const topojson: any;

interface GlobeProps {
  onCountrySelect: (countryName: string) => void;
  selectedCountry: string | null;
  onDeselect: () => void;
  timeAgo: number;
  historicalFrames: Record<number, any>;
  
  // New props for fossils & plate boundaries
  showPlateBoundaries: boolean;
  showDinosaurFossils: boolean;
  plateBoundariesFrames: Record<number, any>;
  dinosaurPositions: Record<number, any>;
  selectedDino: any | null;
  onDinoSelect: (dino: any) => void;
}

const Globe: React.FC<GlobeProps> = ({ 
  onCountrySelect, 
  selectedCountry, 
  onDeselect, 
  timeAgo, 
  historicalFrames,
  showPlateBoundaries,
  showDinosaurFossils,
  plateBoundariesFrames,
  dinosaurPositions,
  selectedDino,
  onDinoSelect
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<any>(null);
  const restartTimeoutRef = useRef<number | null>(null);
  const rotationRef = useRef<[number, number]>([0, -15]);
  const projectionRef = useRef<any>(null);
  const pathRef = useRef<any>(null);

  // Optimization refs to prevent redundant 60fps path recalculations
  const prevTime1Ref = useRef<number | null>(null);
  const prevTime2Ref = useRef<number | null>(null);
  const prevBoundariesEpochRef = useRef<number | null>(null);
  const prevShowPlateBoundariesRef = useRef<boolean | null>(null);

  // Synchronization refs for stable D3 callbacks
  const dinosaurPositionsRef = useRef<any>(null);
  dinosaurPositionsRef.current = dinosaurPositions;

  const showDinosaurFossilsRef = useRef<boolean>(true);
  showDinosaurFossilsRef.current = showDinosaurFossils;

  const selectedDinoRef = useRef<any>(null);
  selectedDinoRef.current = selectedDino;

  const onDinoSelectRef = useRef<any>(null);
  onDinoSelectRef.current = onDinoSelect;

  const timeAgoRef = useRef<number>(250);
  timeAgoRef.current = timeAgo;

  const updateDinos = () => {
    if (!svgRef.current || !projectionRef.current) return;
    const svg = d3.select(svgRef.current);
    const projection = projectionRef.current;
    
    const curTimeAgo = timeAgoRef.current;
    const showFossils = showDinosaurFossilsRef.current && curTimeAgo === 0;
    const selectDino = selectedDinoRef.current;
    const positions = dinosaurPositionsRef.current;
    
    // Compile interpolated positions for dinosaurs
    const interpolatedDinos = dinosaurs.map((dino, idx) => {
      let lat = dino.modernLat;
      let lon = dino.modernLon;

      if (curTimeAgo > 0) {
        const time1 = Math.floor(curTimeAgo / 2) * 2;
        const time2 = Math.ceil(curTimeAgo / 2) * 2;
        const factor = time1 === time2 ? 0 : (curTimeAgo - time1) / 2;

        const frame1 = positions?.[time1];
        const frame2 = positions?.[time2];

        // GPlates reconstruct_points returns a FeatureCollection
        const pt1 = frame1?.features?.[idx]?.geometry?.coordinates;
        const pt2 = frame2?.features?.[idx]?.geometry?.coordinates;

        if (pt1 && pt2) {
          lon = pt1[0] * (1 - factor) + pt2[0] * factor;
          lat = pt1[1] * (1 - factor) + pt2[1] * factor;
        } else if (pt1) {
          lon = pt1[0];
          lat = pt1[1];
        }
      }

      return {
        ...dino,
        lon,
        lat
      };
    });

    const rotate = projection.rotate();
    const center = [-rotate[0], -rotate[1]];

    const pinGroup = svg.selectAll('.dino-pin-group')
      .data(showFossils ? interpolatedDinos : []);

    // Exit
    pinGroup.exit().remove();

    // Enter
    const enter = pinGroup.enter().append('g')
      .attr('class', 'dino-pin-group')
      .style('cursor', 'pointer')
      .on('click', (event: any, d: any) => {
        event.stopPropagation();
        if (onDinoSelectRef.current) {
          onDinoSelectRef.current(d);
        }
      });

    // Outer glow
    enter.append('circle')
      .attr('class', 'dino-glow')
      .attr('r', 12)
      .style('fill', 'none')
      .style('stroke', 'rgba(244, 63, 94, 0.4)') // pink/rose halo
      .style('stroke-width', '1.5px');

    // Inner dot
    enter.append('circle')
      .attr('class', 'dino-dot')
      .attr('r', 5)
      .style('fill', '#f43f5e') // rose-500
      .style('stroke', '#ffffff')
      .style('stroke-width', '1px');

    // Name label
    enter.append('text')
      .attr('class', 'dino-label')
      .attr('dy', -15)
      .attr('text-anchor', 'middle')
      .style('fill', '#fda4af') // rose-300
      .style('font-size', '10px')
      .style('font-family', 'ui-monospace, monospace')
      .style('font-weight', '700')
      .style('text-shadow', '0 0 4px rgba(0,0,0,0.9)')
      .text((d: any) => d.name.split(' ')[0]);

    // Merge & Update positions
    const update = enter.merge(pinGroup);

    update.each(function(d: any) {
      const el = d3.select(this);
      const dist = d3.geoDistance(center, [d.lon, d.lat]);
      const isVisible = dist < Math.PI / 2;

      if (isVisible) {
        const [x, y] = projection([d.lon, d.lat]);
        if (x !== undefined && y !== undefined && !isNaN(x) && !isNaN(y)) {
          el.attr('transform', `translate(${x}, ${y})`)
            .style('display', 'block');
        } else {
          el.style('display', 'none');
        }
        
        const isSelected = selectDino?.id === d.id;
        el.select('.dino-dot')
          .attr('r', isSelected ? 8 : 5)
          .style('fill', isSelected ? '#38bdf8' : '#f43f5e'); // cyan if selected, rose otherwise
          
        el.select('.dino-glow')
          .attr('r', isSelected ? 16 : 12)
          .style('stroke', isSelected ? 'rgba(56, 189, 248, 0.7)' : 'rgba(244, 63, 94, 0.4)');
          
        el.select('.dino-label')
          .style('fill', isSelected ? '#38bdf8' : '#fda4af');
      } else {
        el.style('display', 'none');
      }
    });
  };

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const svg = d3.select(svgRef.current);
    let projection: any;
    let path: any;

    const stopAutoRotation = () => {
      if (timerRef.current) {
        timerRef.current.stop();
        timerRef.current = null;
      }
    };

    const startAutoRotation = () => {
      stopAutoRotation();
      
      const initialAngle = projectionRef.current.rotate()[0];

      timerRef.current = d3.timer((elapsed: number) => {
        // 10 degrees per second auto-rotation
        const newAngle = initialAngle + (elapsed / 1000) * 10;
        rotationRef.current[0] = newAngle;
        projectionRef.current.rotate(rotationRef.current);
        
        // Boost rendering speed: only recalculate visible path projections
        if (timeAgoRef.current > 0) {
          svg.selectAll('.historical-coastline-1, .historical-coastline-2, .plate-boundaries, .water, .graticule, .glow-sphere')
            .attr('d', pathRef.current);
        } else {
          svg.selectAll('.country, .water, .graticule, .glow-sphere')
            .attr('d', pathRef.current);
        }
        updateDinos();
      });
    };
    
    const drag = d3.drag()
        .on('start', (event: any) => {
            event.sourceEvent.stopPropagation();
            stopAutoRotation();
            if (restartTimeoutRef.current) {
                window.clearTimeout(restartTimeoutRef.current);
                restartTimeoutRef.current = null;
            }
        })
        .on('drag', (event: any) => {
            const rotate = projectionRef.current.rotate();
            const sensitivity = 0.25;
            rotationRef.current[0] = rotate[0] + event.dx * sensitivity;
            projectionRef.current.rotate(rotationRef.current);
            
            // Boost rendering speed: only recalculate visible path projections
            if (timeAgoRef.current > 0) {
              svg.selectAll('.historical-coastline-1, .historical-coastline-2, .plate-boundaries, .water, .graticule, .glow-sphere')
                .attr('d', pathRef.current);
            } else {
              svg.selectAll('.country, .water, .graticule, .glow-sphere')
                .attr('d', pathRef.current);
            }
            updateDinos();
        })
        .on('end', () => {
            restartTimeoutRef.current = window.setTimeout(() => {
                startAutoRotation();
            }, 5000);
        });

    const resize = () => {
      stopAutoRotation();
      if (restartTimeoutRef.current) window.clearTimeout(restartTimeoutRef.current);

      const { width, height } = container.getBoundingClientRect();
      svg.attr('width', width).attr('height', height);

      projectionRef.current = d3.geoOrthographic()
        .scale(Math.min(width, height) / 2.2)
        .translate([width / 2, height / 2])
        .clipAngle(90)
        .rotate(rotationRef.current);

      pathRef.current = d3.geoPath().projection(projectionRef.current);

      svg.selectAll('*').remove(); // Clear previous render
      
      // Reset the performance refs to trigger full initial path computation
      prevTime1Ref.current = null;
      prevTime2Ref.current = null;
      prevBoundariesEpochRef.current = null;
      prevShowPlateBoundariesRef.current = null;

      const defs = svg.append("defs");
      const gradient = defs.append("radialGradient")
        .attr("id", "globeGradient")
        .attr("cx", "50%")
        .attr("cy", "50%")
        .attr("r", "50%");
      gradient.append("stop").attr("offset", "0%").attr("stop-color", "#0A5C6F").attr("stop-opacity", 0.6);
      gradient.append("stop").attr("offset", "100%").attr("stop-color", "#001D2C").attr("stop-opacity", 1);
      
      const glow = defs.append("filter")
        .attr("id", "glow");
      glow.append("feGaussianBlur")
        .attr("stdDeviation", "3.5")
        .attr("result", "coloredBlur");
      const feMerge = glow.append("feMerge");
      feMerge.append("feMergeNode").attr("in", "coloredBlur");
      feMerge.append("feMergeNode").attr("in", "SourceGraphic");

      svg.append('path')
        .datum({ type: 'Sphere' })
        .attr('class', 'water')
        .attr('d', pathRef.current)
        .style('fill', 'url(#globeGradient)')
        .on('click', onDeselect);

      const graticule = d3.geoGraticule10();
      svg.append('path')
        .datum(graticule)
        .attr('class', 'graticule')
        .attr('d', pathRef.current)
        .style('fill', 'none')
        .style('stroke', 'rgba(0, 255, 255, 0.15)')
        .style('pointer-events', 'none');

      fetch('https://unpkg.com/world-atlas@2/countries-110m.json')
        .then(response => response.json())
        .then(world => {
          const landFeatures = topojson.feature(world, world.objects.countries).features;
          
          svg.selectAll('.country')
            .data(landFeatures)
            .enter().append('path')
            .attr('class', 'country')
            .attr('d', pathRef.current)
            .style('fill', 'rgba(0, 255, 255, 0.1)')
            .style('stroke', 'rgba(0, 255, 255, 0.5)')
            .style('stroke-width', '0.5px')
            .on('mouseover', function(event: any, d: any) {
              if (d.properties.name !== selectedCountry) {
                d3.select(this).style('fill', 'rgba(0, 255, 255, 0.3)');
              }
            })
            .on('mouseout', function(event: any, d: any) {
              if (d.properties.name !== selectedCountry) {
                d3.select(this).style('fill', 'rgba(0, 255, 255, 0.1)');
              }
            })
            .on('click', (event: any, d: any) => {
              event.stopPropagation();
              if (d.properties && d.properties.name) {
                onCountrySelect(d.properties.name);
              }
            });
            
          svg.append('path')
            .datum({ type: 'Sphere' })
            .attr('class', 'glow-sphere')
            .attr('d', pathRef.current)
            .style('fill', 'none')
            .style('stroke', '#00ffff')
            .style('stroke-width', '1.5px')
            .style('filter', 'url(#glow)')
            .style('pointer-events', 'none');

          updateDinos();
        });

      startAutoRotation();
    };

    resize();
    svg.call(drag);
    window.addEventListener('resize', resize);
    
    return () => {
      stopAutoRotation();
      if (restartTimeoutRef.current) window.clearTimeout(restartTimeoutRef.current);
      window.removeEventListener('resize', resize);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update coastlines and plate boundaries
  useEffect(() => {
    if (!svgRef.current || !pathRef.current) return;
    const svg = d3.select(svgRef.current);
    
    // Update modern countries visibility
    svg.selectAll('.country')
      .style('opacity', timeAgo === 0 ? 1 : 0)
      .style('pointer-events', timeAgo === 0 ? 'auto' : 'none');

    // Coastlines drawing & interpolation
    if (timeAgo > 0) {
      const time1 = Math.floor(timeAgo / 2) * 2;
      const time2 = Math.ceil(timeAgo / 2) * 2;
      
      const frame1 = historicalFrames[time1];
      const frame2 = historicalFrames[time2];
      
      const factor = time1 === time2 ? 0 : (timeAgo - time1) / 2;
      
      let path1 = svg.select('.historical-coastline-1');
      if (path1.empty()) {
        path1 = svg.insert('path', '.glow-sphere')
          .attr('class', 'historical-coastline-1')
          .style('fill', 'rgba(0, 255, 255, 0.1)')
          .style('stroke', 'rgba(0, 255, 255, 0.5)')
          .style('stroke-width', '0.5px')
          .style('pointer-events', 'none');
      }
      
      let path2 = svg.select('.historical-coastline-2');
      if (path2.empty()) {
        path2 = svg.insert('path', '.glow-sphere')
          .attr('class', 'historical-coastline-2')
          .style('fill', 'rgba(0, 255, 255, 0.1)')
          .style('stroke', 'rgba(0, 255, 255, 0.5)')
          .style('stroke-width', '0.5px')
          .style('pointer-events', 'none');
      }
      
      // Highly Optimized: Only bind datum and projects path if epoch data actually changes
      if (prevTime1Ref.current !== time1) {
        if (frame1) {
          path1.datum(frame1).attr('d', pathRef.current);
        }
        prevTime1Ref.current = time1;
      }
      path1.style('opacity', frame1 ? 1 - factor : 0);
      
      if (prevTime2Ref.current !== time2) {
        if (frame2 && time1 !== time2) {
          path2.datum(frame2).attr('d', pathRef.current);
        }
        prevTime2Ref.current = time2;
      }
      path2.style('opacity', (frame2 && time1 !== time2) ? factor : 0);
    } else {
      svg.select('.historical-coastline-1').style('opacity', 0);
      svg.select('.historical-coastline-2').style('opacity', 0);
    }

    // Plate Boundaries rendering (glowing amber borders)
    let boundariesPath = svg.select('.plate-boundaries');
    if (boundariesPath.empty()) {
      boundariesPath = svg.insert('path', '.glow-sphere')
        .attr('class', 'plate-boundaries')
        .style('fill', 'none')
        .style('stroke', 'rgba(245, 158, 11, 0.55)') // glowing amber
        .style('stroke-width', '1.25px')
        .style('stroke-dasharray', '4,3')
        .style('pointer-events', 'none');
    }

    const currentEpoch = Math.round(timeAgo / 2) * 2;
    const boundariesData = plateBoundariesFrames[currentEpoch];

    if (showPlateBoundaries && boundariesData && timeAgo > 0) {
      if (prevBoundariesEpochRef.current !== currentEpoch || prevShowPlateBoundariesRef.current !== showPlateBoundaries) {
        boundariesPath.datum(boundariesData).attr('d', pathRef.current);
        prevBoundariesEpochRef.current = currentEpoch;
        prevShowPlateBoundariesRef.current = showPlateBoundaries;
      }
      boundariesPath.style('opacity', 1);
    } else {
      boundariesPath.style('opacity', 0);
    }
  }, [timeAgo, historicalFrames, showPlateBoundaries, plateBoundariesFrames]);

  // Selected modern country highlight
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll('.country')
      .transition().duration(200)
      .style('fill', (d: any) => d.properties.name === selectedCountry ? 'rgba(0, 255, 255, 0.4)' : 'rgba(0, 255, 255, 0.1)');
  }, [selectedCountry]);

  // Handle dino position/state updates
  useEffect(() => {
    updateDinos();
  }, [timeAgo, showDinosaurFossils, selectedDino, dinosaurPositions]);

  return (
    <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing">
      <svg ref={svgRef} />
    </div>
  );
};

export default Globe;
