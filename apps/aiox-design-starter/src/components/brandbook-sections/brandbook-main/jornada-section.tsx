import { cn } from "@/lib/utils"
import { PanelHeader } from "@/components/brandbook/chrome/panel-header"
import { FooterBar } from "@/components/brandbook/chrome/footer-bar"

/* ═══════════════════════════════════════════════════════════════════════════
   JORNADA SECTION — Hero's Journey, 6 steps with quotes
   Server component.
   ═══════════════════════════════════════════════════════════════════════════ */

const journeySteps = [
  {
    num: "I",
    title: "A Duvida",
    description:
      "Conteudo espalhado, materiais de diversas fontes, sem clareza sobre o que priorizar. Cada dia parece insuficiente.",
    quote:
      "Estudava 12 horas por dia e nao sabia se estava evoluindo.",
    author: "Lucas // Estudante 6o ano",
  },
  {
    num: "II",
    title: "O Metodo",
    description:
      "O estudante encontra um sistema que organiza conteudo por banca, especialidade e nivel. O estudo ganha direcao.",
    quote: "Quando tive um plano claro, a ansiedade diminuiu e o rendimento subiu.",
    author: "Marina // Recem-Formada",
  },
  {
    num: "III",
    title: "A Pratica",
    description:
      "Simulados calibrados mostram gaps reais. Revisao espacada consolida o que importa. O progresso se torna visivel.",
    quote: "Os simulados me mostraram exatamente onde eu estava errando. Mudou tudo.",
    author: "Pedro // Residente R1",
  },
  {
    num: "IV",
    title: "A Aprovacao",
    description:
      "A confianca vem do processo. A preparacao vira resultado. A residencia medica deixa de ser um sonho distante.",
    quote: "A aprovacao foi consequencia. O metodo fez o trabalho pesado.",
    author: "Ana // Aprovada Dermatologia USP",
  },
]

interface JornadaSectionProps {
  className?: string
}

export function JornadaSection({ className }: JornadaSectionProps) {
  return (
    <section id="jornada" className={cn(className)}>
      <PanelHeader label="A JORNADA DO HERÓI" concept="Hero's Journey" num="09" />

      <div style={{ padding: "3rem 2rem" }}>
        {/* Section header */}
        <div style={{ marginBottom: "2rem" }}>
          <span
            style={{
              fontFamily: "var(--font-bb-mono)",
              color: "var(--bb-accent)",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            09. Jornada
          </span>
          <h2
            style={{
              fontFamily: "var(--font-bb-display)",
              fontSize: "2.5rem",
              fontWeight: 800,
              color: "var(--bb-cream)",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              marginTop: "0.5rem",
            }}
          >
            A Jornada do Herói
          </h2>
        </div>

        {/* Journey steps */}
        <div>
          {journeySteps.map((step, i) => (
            <div
              key={step.num}
              style={{
                display: "flex",
                gap: "1.5rem",
                padding: "1.5rem 0",
                borderBottom:
                  i < journeySteps.length - 1
                    ? "1px solid var(--bb-border)"
                    : "none",
              }}
            >
              {/* Number column */}
              <span
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "var(--bb-accent)",
                  lineHeight: 1,
                  minWidth: "3rem",
                }}
              >
                {step.num}
              </span>

              {/* Content column */}
              <div style={{ flex: 1 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-bb-display)",
                    fontSize: "1.15rem",
                    fontWeight: 800,
                    color: "var(--bb-cream)",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                  }}
                >
                  {step.title}
                </h4>
                <p
                  style={{
                    color: "var(--bb-dim)",
                    fontSize: "0.9rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  {step.description}
                </p>

                {/* Quote box */}
                <div
                  style={{
                    borderLeft: "2px solid var(--bb-accent)",
                    padding: "0.8rem 1rem",
                    background: "var(--bb-accent-02)",
                  }}
                >
                  <p
                    style={{
                      fontStyle: "italic",
                      color: "var(--bb-cream)",
                      fontSize: "0.9rem",
                    }}
                  >
                    &ldquo;{step.quote}&rdquo;
                  </p>
                  <span
                    style={{
                      fontFamily: "var(--font-bb-mono)",
                      fontSize: "0.7rem",
                      color: "var(--bb-dim)",
                      textTransform: "uppercase",
                      fontStyle: "normal",
                    }}
                  >
                    -- {step.author}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FooterBar left="Story Arc" center="Transformation" right="09" />
    </section>
  )
}
