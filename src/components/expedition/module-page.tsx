import { useEffect, useRef } from 'react';
import { LockKeyhole, ShieldCheck, Map as MapIcon } from 'lucide-react';
import { select } from 'd3-selection';
import { zoom } from 'd3-zoom';
import { useGame } from './game-provider';
import { SheetTabs } from './sheet-tabs';
import { IslandMap } from './island-map';
export function ModulePage({ title, description, tab }: { title: string; description: string; tab: string }) {
  const { state, ready, enter } = useGame();
  const prevTab = useRef('');
  useEffect(() => { if (ready && prevTab.current !== tab) { prevTab.current = tab; enter(tab); } }, [ready, tab]);
  useEffect(() => {
    if(tab !== 'mapa' || !state.authenticated) return;
    const host = document.getElementById('main'); if(!host) return;
    const attach = () => { const svg=host.querySelector<SVGSVGElement>('#map'); if(!svg || svg.dataset['zoomReady']) return; svg.dataset['zoomReady']='true'; const group=document.createElementNS('http://www.w3.org/2000/svg','g'); while(svg.firstChild) group.appendChild(svg.firstChild); svg.appendChild(group); select(svg).call(zoom<SVGSVGElement,unknown>().extent([[0,0],[800,700]]).scaleExtent([1,5]).on('zoom',e=>select(group).attr('transform',e.transform.toString()))); };
    attach(); const observer=new MutationObserver(attach); observer.observe(host,{childList:true}); return ()=>observer.disconnect();
  }, [tab, state.authenticated]);
  return <>{tab === "ficha" && <SheetTabs/>}<div className="page-heading"><div><div className="eyebrow"><span/> TERMINAL DE EXPEDIÇÃO</div><h1>{title}</h1><p>{description}</p></div><span className="protected-label"><ShieldCheck size={15}/> {state.authenticated ? 'Acesso da equipe' : 'Área da equipe'}</span></div>{tab === 'mapa' && !state.authenticated && <section className="panel territory-preview"><div className="panel-heading"><h2><MapIcon size={17}/> Explore o território</h2><span className="soft-tag">MAPA ESQUEMÁTICO</span></div><IslandMap/><p className="preview-map-note">Use a roda do mouse ou dois dedos para explorar. Entre abaixo para ver a posição da equipe e o estado das instalações.</p></section>}{!state.authenticated && <div className="access-intro"><span className="access-icon"><LockKeyhole size={22}/></span><h2>Sua expedição continua aqui.</h2><p>Use o mesmo e-mail e senha da equipe para acessar<br/>suas fichas e as informações da sessão.</p></div>}</>;
}
