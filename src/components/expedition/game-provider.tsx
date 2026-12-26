import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createClient } from "@supabase/supabase-js";
import { renderSheet, type SheetSections } from "./sheet-layout";
import config from "@/game/config.js?raw";
import core from "@/game/core.js?raw";
import texts from "@/game/textos.js?raw";
import sheets from "@/game/fichas.js?raw";
import map from "@/game/mapa.js?raw";
import psycho from "@/game/psico.js?raw";

export interface Member {
  n: string;
  r: string;
  s: string;
  l: string;
  img: string;
}
export interface GameState {
  authenticated: boolean;
  developer: boolean;
  tab: string;
  tower: string | null;
  alerts: number;
  members: Member[];
  research: number;
}
interface GameBridge {
  snapshot: () => GameState;
  navigate: (tab: string) => void;
  logout: () => void;
  map: () => string;
  ready: () => boolean;
}
declare global {
  interface Window {
    LowIsland?: GameBridge;
    OPIUM_BIRD_IMAGE?: string;
    supabase: { createClient: typeof createClient };
    renderSheet: (sections: SheetSections) => string;
  }
}
const initial: GameState = {
  authenticated: false,
  developer: false,
  tab: "painel",
  tower: null,
  alerts: 0,
  members: [],
  research: 0,
};
const GameContext = createContext({ state: initial, ready: false, enter: (tab: string) => {} });
export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);
  useEffect(() => {
    window.OPIUM_BIRD_IMAGE = `${import.meta.env.BASE_URL}opium-bird.jpg`;
    const update = (event: Event) => {
      const detail = (event as CustomEvent<GameState | undefined>).detail;
      if (detail) setState(detail);
    };
    window.addEventListener("low-island:state", update);
    if (!loaded.current && !window.LowIsland) {
      loaded.current = true;
      window.supabase = { createClient };
      window.renderSheet = renderSheet;
      const script = document.createElement("script");
      // Original scripts share lexical bindings. Execute them together, only in the browser.
      const bundledCore = core.replace(
        /if\(CFG.url\)\{const t=document.createElement\("script"\);[\s\S]*?setInterval\(sync,5000\)\}/,
        "if(CFG.url){db=supabase.createClient(CFG.url,CFG.key);db.auth.getSession().then(({data})=>{if(data.session)start(data.session.user)});setInterval(sync,5000)}",
      );
      script.textContent = [config, bundledCore, texts, sheets, map, psycho].join("\n;\n");
      script.id = "low-island-original-engine";
      document.body.appendChild(script);
    }
    if (window.LowIsland) {
      setState(window.LowIsland.snapshot());
      setReady(true);
    }
    return () => window.removeEventListener("low-island:state", update);
  }, []);
  return (
    <GameContext.Provider
      value={{
        state,
        ready,
        enter: (tab) =>
          window.LowIsland?.navigate(
            tab === "sobr" && !window.LowIsland.snapshot().developer ? "alert" : tab,
          ),
      }}
    >
      {children}
    </GameContext.Provider>
  );
}
export const useGame = () => useContext(GameContext);
