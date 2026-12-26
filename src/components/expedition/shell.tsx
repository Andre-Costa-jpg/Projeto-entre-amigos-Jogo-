import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Menu, Radio, LogIn, LogOut, ChevronRight, Moon, MountainSnow } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GameProvider, useGame } from './game-provider';
import { Navigation, navigation } from './navigation';
export function ExpeditionShell({ children }: { children: ReactNode }) { return <GameProvider><Shell>{children}</Shell></GameProvider>; }
function Shell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });
  const item = navigation.find(n => n.to === path);
  const { state, ready, enter } = useGame();
  const home = path === '/';
  useEffect(() => { if (ready && item) enter(item.tab); }, [ready, item?.tab]);
  const showEngine = !home;
  return <div className={`expedition-app ${collapsed ? 'menu-collapsed' : ''}`}>
    {mobile && <button className="mobile-scrim" aria-label="Fechar navegação" onClick={() => setMobile(false)}/>}
    <Navigation collapsed={collapsed} toggle={() => setCollapsed(v => !v)} mobile={mobile} close={() => setMobile(false)}/>
    <div className="workspace">
      <header className="topbar"><div className="breadcrumbs"><button className="mobile-menu icon-button" aria-label="Abrir menu" onClick={() => setMobile(true)}><Menu size={20}/></button><MountainSnow size={15}/><span>Expedição Low Island</span><ChevronRight size={13}/><b>{item?.label ?? 'Página'}</b></div><div className="topbar-actions"><span className={`connection ${state.authenticated ? 'connected' : ''}`}><span className="status-dot"/>{state.authenticated ? 'Equipe conectada' : 'Acesso da equipe'}</span><span className="topbar-divider"/><Moon size={16} className="mode-icon"/>{state.authenticated ? <Button variant="ghost" size="sm" onClick={() => window.LowIsland?.logout()}><LogOut/>Sair</Button> : <Button asChild variant="outline" size="sm"><Link to="/fichas"><LogIn/>Entrar</Link></Button>}</div></header>
      <main className="workspace-main" id="content">{children}<div id="dev" className={`legacy-area ${showEngine ? '' : 'engine-hidden'} ${state.authenticated ? '' : 'locked-area'}`}><div id="nav" hidden/><div id="hud" hidden/><div id="main"/></div></main>
      <footer className="workspace-footer"><span><MountainSnow size={14}/> LOW ISLAND <i>·</i> Cada escolha deixa uma marca.</span><span><Radio size={13}/> Terminal de expedição <i>·</i> Tema de conforto visual</span></footer>
    </div><div id="toast" role="status"/>
    <nav className="mobile-bottom" aria-label="Navegação rápida">{navigation.slice(0,4).map(n => <Link key={n.to} to={n.to} activeProps={{ className: 'active' }} activeOptions={{ exact: true }}><n.icon size={19}/><span>{n.to === '/fichas' ? 'Fichas' : n.to === '/mapa' ? 'Mapa' : n.to === '/psico' ? 'Psico' : 'Início'}</span></Link>)}<button onClick={() => setMobile(true)}><Menu size={19}/><span>Mais</span></button></nav>
  </div>;
}
