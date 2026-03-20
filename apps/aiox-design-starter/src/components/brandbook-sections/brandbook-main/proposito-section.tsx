import { cn } from "@/lib/utils"
import { PanelHeader } from "@/components/brandbook/chrome/panel-header"
import { FooterBar } from "@/components/brandbook/chrome/footer-bar"
import { BrutalistCard } from "@/components/brandbook/chrome/brutalist-card"

/* ═══════════════════════════════════════════════════════════════════════════
   PROPOSITO SECTION — Purpose card, essence, 5 values, enemy list
   Server component.
   ═══════════════════════════════════════════════════════════════════════════ */

const values = [
  {
    name: "Metodo",
    description: "Estudo sem metodo e esforco disperso. O EMR organiza o caminho ate a aprovacao.",
  },
  {
    name: "Clareza",
    description: "Cada etapa da preparacao esta mapeada. Saber o que estudar, quando e por que.",
  },
  {
    name: "Evidencia",
    description: "Resultados mensuráveis. Simulados calibrados que mostram evolucao real.",
  },
  {
    name: "Confianca",
    description: "Construida pelo processo. O aluno entra na prova sabendo que fez o necessario.",
  },
  {
    name: "Dedicacao",
    description: "Quem segue o metodo com consistencia colhe resultado. Disciplina e parte do sistema.",
  },
  {
    name: "Presenca",
    description: "Acompanhamento constante. Mentoria e suporte para manter o foco e ajustar a rota.",
  },
]

const enemies = [
  "Conteudo fragmentado",
  "Estudo sem direcao",
  "Ansiedade por volume",
  "Cursinho generico",
  "Material sem feedback",
]

interface PropositoSectionProps {
  className?: string
}

export function PropositoSection({ className }: PropositoSectionProps) {
  return (
    <section id="proposito" className={cn(className)}>
      <PanelHeader label="PROPÓSITO" concept="Brand Purpose" num="02" />

      <div style={{ padding: "3rem 2rem" }}>
        {/* Essence card */}
        <BrutalistCard>
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.6rem",
              color: "var(--bb-dim)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "0.75rem",
            }}
          >
            Essência
          </div>
          <div
            style={{
              fontFamily: "var(--font-bb-display)",
              fontWeight: 800,
              fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              color: "var(--bb-accent)",
            }}
          >
            Transformação
          </div>
        </BrutalistCard>

        {/* Values grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1px",
            background: "var(--bb-border)",
            marginTop: "1px",
          }}
        >
          {values.map((v) => (
            <div
              key={v.name}
              style={{
                background: "var(--bb-dark)",
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontWeight: 800,
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                  color: "var(--bb-cream)",
                }}
              >
                {v.name}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-bb-sans)",
                  fontSize: "0.8rem",
                  lineHeight: 1.5,
                  color: "var(--bb-dim)",
                }}
              >
                {v.description}
              </div>
            </div>
          ))}
        </div>

        {/* Enemy list */}
        <div
          style={{
            marginTop: "2rem",
            padding: "2rem",
            background: "var(--bb-surface)",
            border: "1px solid var(--bb-border)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.6rem",
              color: "var(--bb-flare)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "1.25rem",
            }}
          >
            O Inimigo
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {enemies.map((e) => (
              <div
                key={e}
                className="flex items-center gap-3"
              >
                <span
                  style={{
                    fontFamily: "var(--font-bb-display)",
                    fontWeight: 800,
                    fontSize: "0.8rem",
                    color: "var(--bb-flare)",
                  }}
                >
                  X
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-bb-sans)",
                    fontSize: "0.85rem",
                    color: "var(--bb-cream)",
                  }}
                >
                  {e}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FooterBar left="Brand Purpose" center="Propósito" right="02" />
    </section>
  )
}
