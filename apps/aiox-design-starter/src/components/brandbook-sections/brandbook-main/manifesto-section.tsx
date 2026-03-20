import { cn } from "@/lib/utils"
import { PanelHeader } from "@/components/brandbook/chrome/panel-header"
import { FooterBar } from "@/components/brandbook/chrome/footer-bar"

/* ═══════════════════════════════════════════════════════════════════════════
   MANIFESTO SECTION — Core belief, accent left border, multi-paragraph quote
   Server component.
   ═══════════════════════════════════════════════════════════════════════════ */

const manifestoParagraphs = [
  `Eu Medico Residente nasceu para transformar a preparacao para residencia medica em um processo claro, estruturado e focado em resultado.`,
  `Nao e sobre estudar mais. E sobre estudar com metodo, organizar conhecimento e encurtar o caminho ate a aprovacao.`,
  `Conteudo, metodologia, pratica e acompanhamento operam como um mesmo sistema.`,
  `A proposta e clareza na preparacao com potencia no resultado: metodo como seta, aprovacao como destino.`,
]

const brandLine = "O metodo e a seta. A aprovacao e sua."

interface ManifestoSectionProps {
  className?: string
}

export function ManifestoSection({ className }: ManifestoSectionProps) {
  return (
    <section id="manifesto" className={cn(className)}>
      <PanelHeader label="MANIFESTO" concept="Core Belief" num="01" />

      <div style={{ padding: "3rem 2rem" }}>
        {/* Quote block with accent left border */}
        <div
          style={{
            borderLeft: "3px solid var(--bb-accent)",
            paddingLeft: "2rem",
            maxWidth: "720px",
          }}
        >
          {manifestoParagraphs.map((p, i) => (
            <p
              key={i}
              style={{
                fontFamily: "var(--font-bb-sans)",
                fontSize: "1rem",
                lineHeight: 1.7,
                color: "var(--bb-cream)",
                marginBottom: "1.5rem",
              }}
            >
              {p}
            </p>
          ))}
        </div>

        {/* Brand line */}
        <div
          style={{
            marginTop: "3rem",
            padding: "2rem",
            background: "var(--bb-surface)",
            border: "1px solid var(--bb-border)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-bb-display)",
              fontWeight: 800,
              fontSize: "clamp(1.2rem, 3vw, 2rem)",
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              color: "var(--bb-accent)",
              textAlign: "center",
            }}
          >
            {brandLine}
          </p>
        </div>
      </div>

      <FooterBar left="Core Belief" center="Manifesto" right="01" />
    </section>
  )
}
