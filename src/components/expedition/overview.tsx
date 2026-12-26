import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  ContactRound,
  Map,
  Brain,
  Building2,
  ShieldCheck,
  LockKeyhole,
  ChevronRight,
  Users,
  Circle,
  FlaskConical,
  MountainSnow,
  Compass,
  ScrollText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AmbientLandscape } from "./ambient-landscape";
import { useGame } from "./game-provider";
import { IslandMap } from "./island-map";
import { memberStatusClass } from "./member-status";
const expeditionVideo = `${import.meta.env.BASE_URL}low-island-ambient.mp4`;
export function Overview() {
  const { state } = useGame();
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <span /> ESTAÇÃO DE COMANDO
          </div>
          <h1>Visão geral</h1>
          <p>O essencial da sua expedição, em um só lugar.</p>
        </div>
        <div className="expedition-badge">
          <Compass size={16} />
          <span>LOW ISLAND</span>
          <span className="badge-dot" />
        </div>
      </div>
      <section className="expedition-banner">
        <AmbientLandscape videoUrl={expeditionVideo} />
        <div className="banner-shade" />
        <div className="banner-content">
          <span className="banner-kicker">
            <span className="tiny-line" /> A neve esconde histórias mais antigas do que se
            espera........
          </span>
          <h2>
            O desconhecido
            <br />
            espera por você.
          </h2>
          <Button asChild className="banner-button">
            <Link to="/fichas">
              <ContactRound size={17} />
              Acessar minha ficha
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <div className="banner-caption">
          <span className="status-dot" /> LOW ISLAND <span>EXPEDIÇÃO POLAR</span>
        </div>
        <div className="banner-coordinates">
          <MountainSnow size={20} />
          <span>EM TERRITÓRIO DESCONHECIDO</span>
        </div>
      </section>
      <div className="section-title">
        <h2>Acesso rápido</h2>
        <span>Seu próximo passo começa aqui</span>
      </div>
      <div className="quick-grid">
        {[
          {
            to: "/bases",
            icon: Building2,
            title: "Bases e instalações",
            desc: "Suprimentos, energia e informações de cada instalação.",
            color: "copper",
            label: "Explorar bases",
          },
          {
            to: "/mapa",
            icon: Map,
            title: "Mapa da ilha",
            desc: "Bases, caminhos e pontos de interesse.",
            color: "sage",
            label: "Explorar mapa",
          },
          {
            to: "/psico",
            icon: Brain,
            title: "Psico & sobrevivência",
            desc: "Saúde, moral e cuidado com a equipe.",
            color: "lavender",
            label: "Acessar módulo",
          },
        ].map((c) => (
          <Link to={c.to} key={c.to} className={`quick-card ${c.color}`}>
            <div className="quick-top">
              <div className="feature-icon">
                <c.icon size={23} />
              </div>
              <ArrowUpRight size={17} />
            </div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <span className="quick-link">
              {c.label}
              <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
      <div className="overview-columns">
        <section className="panel team-panel">
          <div className="panel-heading">
            <h2>
              <Users size={17} /> Sua equipe
            </h2>
            <span className="soft-tag">
              {state.authenticated ? `${state.members.length} integrantes` : "EXPEDIÇÃO"}
            </span>
          </div>
          {state.authenticated ? (
            <div className="team-list">
              {state.members.map((m, i) => (
                <div className={`team-row${memberStatusClass(m.s)}`} key={i}>
                  {m.img ? (
                    <img
                      className="member-photo"
                      src={m.img}
                      alt={`Foto de ${m.n}`}
                      width={40}
                      height={40}
                      loading="lazy"
                    />
                  ) : (
                    <div className="member-initial" aria-hidden="true">
                      {m.n.trim().slice(0, 1) || "?"}
                    </div>
                  )}
                  <div className="member-copy">
                    <b>{m.n}</b>
                    <p>{m.r}</p>
                  </div>
                  <span className="soft-tag">{m.s}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="team-empty">
              <div className="empty-illustration">
                <Users size={30} />
                <span>
                  <LockKeyhole size={13} />
                </span>
              </div>
              <h3>Toda história precisa de uma equipe.</h3>
              <p>
                Entre para acompanhar os integrantes,
                <br />
                suas funções e o estado da expedição.
              </p>
              <Button asChild variant="outline">
                <Link to="/fichas">
                  Entrar na expedição
                  <ArrowRight size={15} />
                </Link>
              </Button>
              <span className="private-note">
                <ShieldCheck size={12} /> As informações da equipe são protegidas.
              </span>
            </div>
          )}
          <div className="panel-bottom">
            <span>
              <Circle size={7} fill="currentColor" />{" "}
              {state.authenticated ? "Dados da expedição" : "Aguardando acesso da equipe"}
            </span>
            <Link to="/comunicacoes">
              Comunicações
              <ChevronRight size={13} />
            </Link>
          </div>
        </section>
        <section className="panel map-panel">
          <div className="panel-heading">
            <h2>
              <Map size={17} /> O território
            </h2>
            <Link to="/mapa" className="subtle-link">
              Expandir
              <ArrowUpRight size={14} />
            </Link>
          </div>
          <IslandMap compact />
          <div className="map-caption">
            <span className="map-key">
              <span /> Bases & instalações
            </span>
            <span>10 pontos de interesse</span>
          </div>
        </section>
      </div>
      <section className="research-banner">
        <div className="research-icon">
          <FlaskConical size={24} />
        </div>
        <div>
          <div className="eyebrow">
            PROJETO DE PESQUISA <LockKeyhole size={10} />
          </div>
          <h3>Opium Bird</h3>
          <p>Algumas respostas estão sob o gelo. Outras, nos arquivos.</p>
        </div>
        <Button asChild variant="outline">
          <Link to="/pesquisa">
            Acessar pesquisa
            <ArrowUpRight size={15} />
          </Link>
        </Button>
      </section>
      <div className="session-tip">
        <ScrollText size={16} />
        <p>
          <b>Pronto para a próxima sessão?</b> Sua ficha, suas anotações e sua equipe. Tudo a um
          clique de distância.
        </p>
        <span>BOA EXPEDIÇÃO.</span>
      </div>
    </>
  );
}
