import { useEffect, useRef, useState } from 'react';
import { select } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import { Plus, Minus, RotateCcw, MapPin } from 'lucide-react';
export const bases = [
  ['Escavação profunda',690,110], ['Medbay',600,210], ['Silo subterrâneo',370,130], ['Acampamento base 2',390,340], ['Usina de petróleo',620,500], ['Centro de pesquisa',410,520], ['Acampamento base 1',390,625], ['Ponto de pouso',150,570], ['Aeroporto abandonado',130,190], ['Abrigo de emergência',130,300],
] as const;
const island = 'M150 130L290 60 430 80 560 45 740 70 760 190 670 260 720 400 690 540 560 590 500 670 370 660 270 600 90 620 60 500 130 390 80 260Z';
export function IslandMap({ compact = false }: { compact?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const group = useRef<SVGGElement>(null);
  const behavior = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [base, setBase] = useState<string | null>(null);
  useEffect(() => {
    if (!svg.current || !group.current) return;
    const node = svg.current, content = group.current;
    const z = zoom<SVGSVGElement, unknown>().scaleExtent([1,5]).extent([[0,0],[800,700]]).on('zoom', e => select(content).attr('transform', e.transform.toString()));
    behavior.current = z; select(node).call(z);
    return () => { select(node).on('.zoom',null); };
  }, []);
  const scale = (factor: number) => { if (svg.current && behavior.current) select(svg.current).call(behavior.current.scaleBy, factor); };
  return <div className={`island-map ${compact ? 'compact-map' : 'large-map'}`}><div className="map-grid"/><svg ref={svg} viewBox="0 0 800 700" role="img" aria-label="Mapa da ilha com dez bases e instalações"><defs><pattern id={compact ? 'contour-small' : 'contour-large'} patternUnits="userSpaceOnUse" width="35" height="35"><path d="M0 35L35 0M-10 10L10 -10M25 45L45 25" className="terrain-hatch"/></pattern></defs><g ref={group}><path d={island} className="island-outline"/><path d={island} fill={`url(#${compact ? 'contour-small' : 'contour-large'})`} opacity=".5"/><path d="M130 190L370 130 690 110 600 210 390 340 130 300M390 340L410 520 620 500M410 520L390 625 150 570" className="island-trails"/>{bases.map(([name,x,y],i) => <g key={name} role="button" tabIndex={0} aria-label={`Ver ${name}`} className="map-base" onClick={() => setBase(name)} onKeyDown={e => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setBase(name); } }}><circle cx={x} cy={y} r={compact ? 9 : 8}/><circle cx={x} cy={y} r={compact ? 18 : 15} className="base-ring"/>{(!compact || [0,3,5,6,8].includes(i)) && <text x={x} y={y+30} textAnchor="middle">{name}</text>}</g>)}<path d="M295 410l10 -22 10 22Z" className="tower-marker"/><text x="305" y="435" textAnchor="middle" className="tower-label">Torre de sinal</text></g></svg><span className="north-label">N<span>↑</span></span><div className="map-zoom"><button aria-label="Aumentar zoom" title="Aumentar zoom" onClick={() => scale(1.25)}><Plus size={16}/></button><button aria-label="Diminuir zoom" onClick={() => scale(.8)}><Minus size={16}/></button>{!compact && <button aria-label="Restaurar mapa" onClick={() => { if(svg.current && behavior.current) select(svg.current).call(behavior.current.transform,zoomIdentity); }}><RotateCcw size={15}/></button>}</div>{base && <div className="selected-base"><MapPin size={14}/><span>{base}</span><button aria-label="Fechar ponto selecionado" onClick={() => setBase(null)}>×</button></div>}<span className="map-scale">──── 1 km <span>ESQUEMÁTICO</span></span></div>;
}
