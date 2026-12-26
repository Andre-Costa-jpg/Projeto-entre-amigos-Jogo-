import { Link } from '@tanstack/react-router';
import { LayoutDashboard, ContactRound, Map, Brain, FlaskConical, Tent, Radio, ScrollText, Settings2, ChevronLeft, ChevronRight, MountainSnow, CircleHelp, ShieldCheck, Bell, Users, HeartPulse, X } from 'lucide-react';
import { useGame } from './game-provider';
export const navigation = [
  { to: '/', label: 'Visão geral', icon: LayoutDashboard, tab: 'painel' },
  { to: '/fichas', label: 'Fichas de personagem', icon: ContactRound, tab: 'ficha' },
  { to: '/mapa', label: 'Mapa da ilha', icon: Map, tab: 'mapa' },
  { to: '/psico', label: 'Psico & sobrevivência', icon: Brain, tab: 'sobr' },
  { to: '/pesquisa', label: 'Opium Bird', icon: FlaskConical, tab: 'bird' },
  { to: '/bases', label: 'Bases & instalações', icon: Tent, tab: 'bases' },
  { to: '/alertas', label: 'Ocorrências', icon: Bell, tab: 'alert' },
  { to: '/comunicacoes', label: 'Comunicações', icon: Radio, tab: 'com' },
  { to: '/relatorios', label: 'Relatórios & textos', icon: ScrollText, tab: 'rel' },
  { to: '/sistema', label: 'Sistema', icon: Settings2, tab: 'sys' },
  { to: '/equipe', label: 'Equipe', icon: Users, tab: 'equipe' },
  { to: '/sobreviventes', label: 'Sobreviventes', icon: HeartPulse, tab: 'sobr' },
] as const;
export function Navigation({ collapsed, toggle, mobile, close }: { collapsed: boolean; toggle: () => void; mobile: boolean; close: () => void }) {
  const { state } = useGame();
  return <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobile ? 'mobile-open' : ''}`}>
    <Link to="/" className="brand" onClick={close}><div className="brand-mark"><MountainSnow size={26}/></div><div className="brand-copy"><strong>LOW ISLAND</strong><span>TERMINAL DE EXPEDIÇÃO</span></div></Link>
    <button className="mobile-close icon-button" onClick={close} aria-label="Fechar menu"><X size={20}/></button>
    <div className="campaign-label">SUA EXPEDIÇÃO</div>
    <nav aria-label="Menu principal">{navigation.filter(n => state.developer || !['/equipe','/sobreviventes'].includes(n.to)).map((item, i) => <Link key={item.to} to={item.to} title={collapsed ? item.label : undefined} className={`nav-item ${i === 4 ? 'research-nav' : ''} ${i === 9 ? 'settings-nav' : ''}`} activeProps={{ className: 'active' }} activeOptions={{ exact: item.to === '/' }} onClick={close}><item.icon size={18}/><span>{item.label}</span>{item.to === '/pesquisa' && <span className="nav-restricted">RESTRITO</span>}{item.to === '/alertas' && state.alerts > 0 && <span className="nav-count">{state.alerts}</span>}</Link>)}</nav>
    <div className="sidebar-bottom"><div className="session-note"><ShieldCheck size={18}/><div><b>Seu espaço de jogo</b><p>Menos distrações.<br/>Mais imersão.</p></div></div><Link to="/sistema" className="help-link"><CircleHelp size={17}/><span>Ajuda & acesso</span><ChevronRight size={14}/></Link><button className="collapse-button" onClick={toggle} aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}>{collapsed ? <ChevronRight size={17}/> : <ChevronLeft size={17}/>}<span>Recolher menu</span></button></div>
  </aside>;
}
