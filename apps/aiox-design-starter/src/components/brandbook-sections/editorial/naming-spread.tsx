import { cn } from "@/lib/utils"
import {
  SpreadSection,
  Page,
  SectionNumber,
  HugeNumber,
} from "./spread-section"

/* ═══════════════════════════════════════════════════════════════════════════
   NAMING SPREAD // Brand name breakdown + tribe definition
   Server component. Left page shows A-I-O-X flow, right page shows tribe.
   ═══════════════════════════════════════════════════════════════════════════ */

interface NamingSpreadProps {
  className?: string
}

const namingItems = [
  {
    letter: "E",
    title: "ESTUDO",
    desc: "A base do conhecimento medico. Conteudo organizado por especialidade, banca e nivel de dificuldade.",
    highlight: true,
  },
  {
    letter: "M",
    title: "METODO",
    desc: "A camada estrategica. Planos de estudo, revisoes espacadas e simulados que otimizam o aprendizado.",
    highlight: false,
  },
  {
    letter: "R",
    title: "RESULTADO",
    desc: "O destino final. A aprovacao na residencia medica como consequencia de um processo bem estruturado.",
    highlight: true,
  },
]

const tribeSegments = [
  { name: "Estudante de Medicina", pct: 35, desc: "Alunos de medicina nos ultimos anos que buscam preparacao estruturada para residencia." },
  { name: "Recem-Formado", pct: 25, desc: "Medicos recem-formados focados exclusivamente na aprovacao em processos seletivos." },
  { name: "Residente em Transicao", pct: 15, desc: "Profissionais que buscam mudar de especialidade ou complementar formacao." },
  { name: "Coordenador Academico", pct: 12, desc: "Liderancas que precisam estruturar metodologia de preparacao para seus alunos." },
  { name: "Mentor Medico", pct: 8, desc: "Profissionais experientes que orientam estudantes e precisam de ferramentas de acompanhamento." },
  { name: "Instituicao de Ensino", pct: 5, desc: "Faculdades e cursinhos que precisam de uma plataforma completa de preparacao." },
]

export function NamingSpread({ className }: NamingSpreadProps) {
  return (
    <SpreadSection className={cn(className)}>
      {/* LEFT PAGE // Naming Flow A->IO->X */}
      <Page side="left" pageNumber={9} sectionName="Naming">
        <SectionNumber>10. NAMING & CONCEITO.</SectionNumber>

        {/* Letter flow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            marginBottom: "2rem",
            padding: "1.5rem 0",
            borderBottom: "2px solid var(--bb-dark)",
          }}
        >
          {namingItems.map((item, i) => (
            <span key={item.letter} style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "3.5rem",
                  fontWeight: 800,
                  color: item.highlight ? "var(--bb-dark)" : "rgba(5, 5, 5, 0.25)",
                  lineHeight: 1,
                }}
              >
                {item.letter}
              </span>
              {i < namingItems.length - 1 && (
                <span
                  style={{
                    fontSize: "1.5rem",
                    color: "rgba(5, 5, 5, 0.25)",
                    margin: "0 0.25rem",
                  }}
                >
                  →
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Descriptions */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {namingItems.map((item) => (
            <div
              key={item.letter}
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
                padding: "0.75rem",
                background: item.highlight ? "var(--bb-accent)" : "transparent",
                border: item.highlight ? "none" : "1px solid var(--bb-dark)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  color: item.highlight ? "var(--bb-dark)" : "var(--bb-dark)",
                  minWidth: "2rem",
                }}
              >
                {item.letter}
              </span>
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-bb-sans)",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    color: "var(--bb-dark)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-bb-sans)",
                    fontSize: "0.7rem",
                    lineHeight: 1.5,
                    color: item.highlight ? "var(--bb-dark)" : "rgba(5, 5, 5, 0.6)",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Hidden Layers — wordplay easter eggs */}
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            background: "var(--bb-dark)",
            color: "var(--bb-cream)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.55rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--bb-dim)",
              marginBottom: "0.75rem",
            }}
          >
            CAMADAS OCULTAS DO NOME
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {/* E → R: Do Estudo ao Resultado */}
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "baseline" }}>
              <span
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "0.85rem",
                  fontWeight: 800,
                  color: "var(--bb-accent)",
                  whiteSpace: "nowrap",
                }}
              >
                E → R
              </span>
              <p style={{ fontFamily: "var(--font-bb-sans)", fontSize: "0.65rem", lineHeight: 1.5 }}>
                Do estudo ao resultado. O sistema existe para encurtar o caminho ate a aprovacao.
              </p>
            </div>

            {/* M: Metodo */}
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "baseline" }}>
              <span
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "0.85rem",
                  fontWeight: 800,
                  color: "var(--bb-accent)",
                  whiteSpace: "nowrap",
                }}
              >
                M
              </span>
              <p style={{ fontFamily: "var(--font-bb-sans)", fontSize: "0.65rem", lineHeight: 1.5 }}>
                Metodo. Sem metodo, volume de estudo nao garante resultado.
              </p>
            </div>

            {/* EMR: Sistema */}
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "baseline" }}>
              <span
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "0.85rem",
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                  display: "inline-flex",
                }}
              >
                <span style={{ color: "var(--bb-accent)" }}>E</span>
                <span style={{ color: "var(--bb-cream)" }}>M</span>
                <span style={{ color: "var(--bb-accent)" }}>R</span>
              </span>
              <p style={{ fontFamily: "var(--font-bb-sans)", fontSize: "0.65rem", lineHeight: 1.5 }}>
                Um sistema para transformar dedicacao em aprovacao real, nao so conteudo avulso.
              </p>
            </div>
          </div>
        </div>
      </Page>

      {/* RIGHT PAGE // Tribe Definition */}
      <Page side="right" pageNumber={10} sectionName="Naming">
        <HugeNumber>05</HugeNumber>

        <SectionNumber>11. A COMUNIDADE EMR.</SectionNumber>

        <div
          style={{
            fontFamily: "var(--font-bb-sans)",
            fontSize: "0.8rem",
            lineHeight: 1.6,
            color: "rgba(5, 5, 5, 0.7)",
            marginBottom: "1.5rem",
          }}
        >
          Estudantes e medicos que escolheram preparacao estruturada em vez de
          estudo disperso. Disciplina, metodo e foco na aprovacao.
        </div>

        {/* Tribe Segments */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {tribeSegments.map((seg, i) => (
            <div
              key={seg.name}
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
                padding: "0.75rem",
                background: i === 0 ? "var(--bb-accent)" : "transparent",
                border: i === 0 ? "none" : "1px solid rgba(5,5,5,0.15)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "var(--bb-dark)",
                  minWidth: "3rem",
                  textAlign: "right",
                }}
              >
                {seg.pct}%
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-bb-sans)",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    color: "var(--bb-dark)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {seg.name}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-bb-sans)",
                    fontSize: "0.65rem",
                    lineHeight: 1.5,
                    color: i === 0 ? "var(--bb-dark)" : "rgba(5, 5, 5, 0.6)",
                  }}
                >
                  {seg.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div
          style={{
            marginTop: "1.5rem",
            borderLeft: "3px solid var(--bb-accent)",
            paddingLeft: "1rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-bb-sans)",
              fontWeight: 600,
              fontSize: "0.85rem",
              fontStyle: "italic",
              color: "var(--bb-dark)",
            }}
          >
            &ldquo;A aprovacao foi consequencia. O metodo fez o trabalho pesado.&rdquo;
          </p>
          <span
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.55rem",
              color: "rgba(5, 5, 5, 0.4)",
              textTransform: "uppercase",
            }}
          >
            {"// Ana, Aprovada Dermatologia USP"}
          </span>
        </div>
      </Page>
    </SpreadSection>
  )
}
