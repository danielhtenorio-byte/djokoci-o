import { cn } from "@/lib/utils"
import { PanelHeader } from "@/components/brandbook/chrome/panel-header"
import { FooterBar } from "@/components/brandbook/chrome/footer-bar"

/* ═══════════════════════════════════════════════════════════════════════════
   BRANDSCRIPT SECTION — 6 SB7 BrandScript cards in 3x2 grid
   Server component.
   ═══════════════════════════════════════════════════════════════════════════ */

const sb7Cards = [
  {
    num: "01",
    role: "O ESTUDANTE",
    roleEn: "Character",
    description: "Futuros medicos que precisam de um caminho claro e estruturado ate a aprovacao na residencia.",
  },
  {
    num: "02",
    role: "O PROBLEMA",
    roleEn: "Problem",
    description: "Ext: conteudo fragmentado e sem direcao. Int: ansiedade e inseguranca sobre o que estudar. Fil: preparacao deveria ser um processo, nao uma loteria.",
  },
  {
    num: "03",
    role: "O GUIA",
    roleEn: "Guide",
    description: "O EMR organiza conteudo, simulados e acompanhamento em uma plataforma que sabe o que cada banca cobra.",
  },
  {
    num: "04",
    role: "O PLANO",
    roleEn: "Plan",
    description: "1. Escolha sua banca. 2. Siga o plano de estudo. 3. Pratique com simulados reais. 4. Conquiste sua vaga.",
  },
  {
    num: "05",
    role: "O FRACASSO",
    roleEn: "Failure",
    description: "Continuar estudando sem metodo, sem direcao e sem saber se esta evoluindo de verdade.",
  },
  {
    num: "06",
    role: "O SUCESSO",
    roleEn: "Success",
    description: "Aprovacao na residencia medica como resultado de uma preparacao estruturada, mensuravel e confiavel.",
  },
]

interface BrandscriptSectionProps {
  className?: string
}

export function BrandscriptSection({ className }: BrandscriptSectionProps) {
  return (
    <section id="brandscript" className={cn(className)}>
      <PanelHeader label="BRANDSCRIPT" concept="SB7 Framework" num="05" />

      <div style={{ padding: "3rem 2rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1px",
            background: "var(--bb-border)",
          }}
        >
          {sb7Cards.map((card) => (
            <div
              key={card.num}
              style={{
                background: "var(--bb-dark)",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {/* Card header */}
              <div className="flex items-baseline gap-3">
                <span
                  style={{
                    fontFamily: "var(--font-bb-mono)",
                    fontSize: "0.55rem",
                    color: "var(--bb-accent)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {card.num}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-bb-display)",
                    fontWeight: 800,
                    fontSize: "0.85rem",
                    textTransform: "uppercase",
                    color: "var(--bb-cream)",
                  }}
                >
                  {card.role}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-bb-mono)",
                    fontSize: "0.55rem",
                    color: "var(--bb-dim)",
                    textTransform: "uppercase",
                  }}
                >
                  {card.roleEn}
                </span>
              </div>

              {/* Card body */}
              <div
                style={{
                  fontFamily: "var(--font-bb-sans)",
                  fontSize: "0.8rem",
                  lineHeight: 1.6,
                  color: "var(--bb-dim)",
                }}
              >
                {card.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      <FooterBar left="SB7 Framework" center="BrandScript" right="05" />
    </section>
  )
}
