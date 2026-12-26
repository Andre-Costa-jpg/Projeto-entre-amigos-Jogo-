import { afterEach, describe, expect, it, vi } from "vitest";
import core from "@/game/core.js?raw";
import map from "@/game/mapa.js?raw";

class TestDOMPoint {
  constructor(
    public x: number,
    public y: number,
  ) {}
  matrixTransform() {
    return { x: this.x, y: this.y };
  }
}

const stored = new Map<string, string>();
const storage = {
  get length() {
    return stored.size;
  },
  clear: () => stored.clear(),
  getItem: (key: string) => stored.get(key) ?? null,
  key: (index: number) => [...stored.keys()][index] ?? null,
  removeItem: (key: string) => stored.delete(key),
  setItem: (key: string, value: string) => stored.set(key, String(value)),
};

function setup(developer: boolean) {
  document.body.innerHTML =
    '<div id="dev"><div id="nav"></div><div id="hud"></div><div id="main"></div></div><div id="toast"></div>';
  vi.stubGlobal("localStorage", storage);
  storage.clear();
  Object.assign(window, { SUPA: {}, OPIUM_BIRD_IMAGE: "/opium-bird.jpg" });
  vi.stubGlobal("DOMPoint", TestDOMPoint);
  vi.stubGlobal("crypto", { randomUUID: () => "opium-test-id" });
  const code = `${core}\nuser={id:'test-user'};dev=${developer};\n${map}\nreturn {state:()=>S,navigate:window.LowIsland.navigate,action:A};`;
  const api = new Function("setInterval", "setTimeout", code)(
    () => 0,
    () => 0,
  );
  api.navigate("mapa");
  return api;
}

afterEach(() => vi.unstubAllGlobals());

describe("Avistamentos do Opium Bird", () => {
  it("não oferece marcação para quem não está no modo desenvolvedor", () => {
    const api = setup(false);
    expect(document.querySelector('[data-a="birdmark"]')).toBeNull();
    expect(api.action.birdmark()).toBe(1);
    expect(api.state().birds).toHaveLength(0);
  });

  it("mostra os avistamentos existentes para a equipe", () => {
    const api = setup(false);
    api.state().birds.push({ id: "bird-1", x: 410, y: 520, loc: "Centro de pesquisa" });
    api.navigate("mapa");
    expect(document.querySelector("[data-bird] image")).toHaveAttribute("href", "/opium-bird.jpg");
    expect(document.querySelector("[data-bird] image")).toHaveAttribute("width", "22");
    expect(document.querySelector("[data-bird] image")).toHaveAttribute("height", "22");
    expect(document.querySelector("[data-bird] title")?.textContent).toContain(
      "Centro de pesquisa",
    );
    expect(document.querySelector('[data-a="delbird"]')).toBeNull();
    expect(api.action.delbird("bird-1")).toBe(1);
    expect(api.state().birds).toHaveLength(1);
  });

  it("cria o ícone e a ocorrência de pesquisa ao marcar um local", () => {
    const api = setup(true);
    api.action.birdmark();
    const svg = document.querySelector<SVGSVGElement>("#map");
    if (!svg) throw new Error("Mapa não encontrado");
    Object.defineProperty(svg, "getScreenCTM", { value: () => ({ inverse: () => ({}) }) });
    svg.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 410, clientY: 520 }));

    expect(api.state().birds).toHaveLength(1);
    expect(api.state().birds[0]).toMatchObject({ x: 410, y: 520, loc: "Centro de pesquisa" });
    expect(api.state().al[0]).toMatchObject({
      type: "Opium Bird identificado",
      loc: "Centro de pesquisa",
      desc: "Opium Bird identificado. Chamar equipe para realizar pesquisa.",
    });
    api.navigate("alert");
    expect(document.getElementById("main")?.textContent).toContain("Opium Bird identificado");
    expect(document.getElementById("main")?.textContent).toContain(
      "Chamar equipe para realizar pesquisa.",
    );
  });
});

describe("Remoção de avistamentos", () => {
  it("seleciona um ícone e remove somente após a confirmação do desenvolvedor", () => {
    const api = setup(true);
    api.state().birds.push({ id: "bird-1", x: 410, y: 520, loc: "Centro de pesquisa" });
    api.navigate("mapa");
    document
      .querySelector("[data-bird]")
      ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    const remove = document.querySelector<HTMLButtonElement>('[data-a="delbird"]');
    expect(remove).not.toBeNull();
    remove?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(remove?.textContent).toBe("Toque de novo para confirmar");
    expect(api.state().birds).toHaveLength(1);
    remove?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(api.state().birds).toHaveLength(0);
    expect(document.querySelector("[data-bird]")).toBeNull();
    expect(document.querySelector('[data-a="delbird"]')).toBeNull();
  });
});
