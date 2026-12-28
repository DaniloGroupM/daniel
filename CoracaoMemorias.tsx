import type { CSSProperties } from "react";
import "./coracao.css";

const CORACAO = "M0.0 -53.2C4.1 -53.6 6.9 -59.6 9.3 -62.8C16.6 -72.4 25.5 -79.4 37.2 -82.9C53.9 -87.6 72.9 -83.7 85.5 -71.5C99.9 -57.3 102.4 -36.7 98.0 -17.7C88.8 20.2 48.9 53.6 18.7 75.8C12.8 80.1 7.6 84.6 0.0 84.8C-7.6 84.6 -12.8 80.1 -18.7 75.8C-48.9 53.6 -88.8 20.2 -98.0 -17.7C-102.4 -36.7 -99.9 -57.3 -85.5 -71.5C-72.9 -83.7 -53.9 -87.6 -37.2 -82.9C-25.5 -79.4 -16.6 -72.4 -9.3 -62.8C-6.9 -59.6 -4.1 -53.6 -0.0 -53.2Z";
const SORRISO = "M-31.9 17.0A38.5 38.5 0 0 0 31.9 17.0";

type Carta = "foto1" | "foto2" | "video";
type Props = {
  /** Caminhos das três cartas da ocasião (webp com alfa, quadro quadrado). */
  cartas: Record<Carta, string>;
  /** 0 fechado, 1 aberto. Anime este número (rolagem, entrada ou missão). */
  abertura: number;
  /** Cartas já guardadas. As outras ficam invisíveis. Padrão: todas. */
  visiveis?: Carta[];
  /** Use "branco" sobre fundo roxo. */
  tinta?: "roxo" | "branco";
  piscar?: boolean;
  flutuar?: boolean;
  prioridade?: boolean;
  className?: string;
};

function Desenho({ fundo, rosto }: { fundo: string; rosto?: boolean }) {
  return (
    <svg viewBox="-112 -112 224 224" aria-hidden="true" focusable="false">
      <g fill="none" stroke="var(--traco)" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round">
        <path d={CORACAO} fill={fundo} />
        {rosto && (
          <>
            <path d={SORRISO} />
            <circle cx={-37} cy={-21.5} r={13.2} fill="var(--traco)" stroke="none" />
            <path className="cm-olho" d="M28.2 -34.4L49.8 -21.5 28.2 -8.6Z" fill="var(--traco)" strokeWidth={11} />
          </>
        )}
      </g>
    </svg>
  );
}

export function CoracaoMemorias({
  cartas, abertura, visiveis = ["foto1", "foto2", "video"], tinta = "roxo",
  piscar = true, flutuar = false, prioridade = false, className = "",
}: Props) {
  const a = Math.min(1, Math.max(0, abertura));
  return (
    <div className={`cm ${piscar ? "cm-pisca" : ""} ${flutuar ? "cm-flutua" : ""} ${className}`}
      data-tinta={tinta} style={{ "--a": a } as CSSProperties} aria-hidden="true">
      <div className="cm-sombra" />
      <div className="cm-peca cm-fundo"><Desenho fundo="var(--dentro)" /></div>
      {(["foto1", "foto2", "video"] as Carta[]).map((c) => (
        <img key={c} src={cartas[c]} alt="" width={800} height={800} decoding="async"
          loading={prioridade ? "eager" : "lazy"} className={`cm-carta cm-${c}`}
          data-fora={visiveis.includes(c) ? undefined : ""} />
      ))}
      <div className="cm-peca cm-tampa" style={{ zIndex: a > 0.5 ? 1 : 3 }}>
        <div className="cm-face"><Desenho fundo="var(--frente)" rosto /></div>
        <div className="cm-face cm-verso"><Desenho fundo="var(--costas)" /></div>
      </div>
    </div>
  );
}
