import { cn } from "@/lib/utils"
import { STARTER_RUNTIME_LABELS } from "@/components/brandbook/data/starter-brand-data"
import {
  SpreadSection,
  Page,
  SectionNumber,
  HugeNumber,
} from "./spread-section"

/* ═══════════════════════════════════════════════════════════════════════════
   APPLICATION SPREAD // Platform mockup + brand touchpoints
   Server component. Dark variant. Left page shows platform interface CSS art,
   right page shows brand usage contexts and file formats.
   ═══════════════════════════════════════════════════════════════════════════ */

interface ApplicationSpreadProps {
  className?: string
}

const touchpoints = [
  { icon: ">_", name: "Plataforma", desc: "Sistema de estudo" },
  { icon: "DOC", name: "Conteudo", desc: "Material didatico" },
  { icon: "@", name: "Mentoria", desc: "Acompanhamento direto" },
  { icon: "[]", name: "Simulados", desc: "Provas por banca" },
  { icon: "//", name: "Revisao", desc: "Flashcards e resumos" },
  { icon: "##", name: "Dashboard", desc: "Progresso do aluno" },
  { icon: ">>", name: "Aulas", desc: "Video e ao vivo" },
  { icon: "\u25FB", name: "Social", desc: "Redes e comunidade" },
]

const fileFormats = [
  { ext: "SVG", desc: "Logo assets" },
  { ext: "PNG", desc: "Raster exports" },
  { ext: "MD", desc: "Documentation" },
  { ext: "TSX", desc: "Components" },
  { ext: "CSS", desc: "Design tokens" },
  { ext: "FIG", desc: "Design source" },
  { ext: "PDF", desc: "Print collateral" },
  { ext: "JSON", desc: "Configuration" },
]

export function ApplicationSpread({ className }: ApplicationSpreadProps) {
  return (
    <SpreadSection className={cn(className)} variant="dark">
      {/* LEFT PAGE // Platform Mockup */}
      <Page side="left" pageNumber={23} variant="dark" sectionName="Application">
        <SectionNumber variant="dark">23. PLATAFORMA EMR.</SectionNumber>

        {/* Platform Window */}
        <div
          style={{
            background: "#1E1E1E",
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid rgba(244, 244, 232, 0.1)",
          }}
        >
          {/* Title Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0.75rem 1rem",
              background: "#2D2D2D",
              gap: "0.5rem",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FEBC2E" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--bb-accent)" }} />
            <span
              style={{
                fontFamily: "var(--font-bb-mono)",
                fontSize: "0.6rem",
                color: "rgba(244, 244, 232, 0.4)",
                marginLeft: "0.5rem",
              }}
            >
              Plataforma — emr
            </span>
          </div>

          {/* Platform Content */}
          <div
            style={{
              padding: "1.25rem",
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.7rem",
              lineHeight: 1.8,
            }}
          >
            {/* emr init */}
            <div>
              <span style={{ color: "var(--bb-accent)" }}>$ </span>
              <span style={{ color: "var(--bb-cream)" }}>emr init</span>
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              <span style={{ color: "var(--bb-accent)" }}>{"✓"}</span> {STARTER_RUNTIME_LABELS.workspaceLabel} initialized
            </div>
            <div style={{ height: "0.5rem" }} />

            {/* emr create-plan */}
            <div>
              <span style={{ color: "var(--bb-accent)" }}>$ </span>
              <span style={{ color: "var(--bb-cream)" }}>emr create-plan --especialidade clinica</span>
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              {"  "}<span style={{ color: "var(--bb-accent)" }}>{"→"}</span> Plano criado: <span style={{ color: "var(--bb-accent)" }}>&ldquo;Clinica Medica — USP 2026&rdquo;</span>
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              {"  "}<span style={{ color: "var(--bb-accent)" }}>{"→"}</span> Status: <span style={{ color: "var(--bb-accent)" }}>Rascunho</span> {"→"} <span style={{ color: "var(--bb-accent)" }}>Ativo</span>
            </div>
            <div style={{ height: "0.5rem" }} />

            {/* emr study --mode intensivo */}
            <div>
              <span style={{ color: "var(--bb-accent)" }}>$ </span>
              <span style={{ color: "var(--bb-cream)" }}>emr study --mode intensivo</span>
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              {"  "}<span style={{ color: "var(--bb-accent)" }}>[FOCO]</span> Modo intensivo ativado
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              {"  "}<span style={{ color: "var(--bb-accent)" }}>{"✓"}</span> Carregando modulo: Cardiologia...
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              {"  "}<span style={{ color: "var(--bb-accent)" }}>{"✓"}</span> Revisao ativa: 42 questoes...
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              {"  "}<span style={{ color: "var(--bb-accent)" }}>{"✓"}</span> Desempenho: 38/42 (90%)
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              {"  "}<span style={{ color: "var(--bb-accent)" }}>{"✓"}</span> Modulo concluido {"→"} <span style={{ color: "var(--bb-accent)" }}>Revisao</span>
            </div>
            <div style={{ height: "0.5rem" }} />

            {/* emr simulado --banca usp */}
            <div>
              <span style={{ color: "var(--bb-accent)" }}>$ </span>
              <span style={{ color: "var(--bb-cream)" }}>emr simulado --banca usp</span>
            </div>
            <div style={{ color: "rgba(244, 244, 232, 0.4)" }}>
              {"  RESULTADO: "}<span style={{ color: "var(--bb-accent)" }}>APROVADO</span>{" "}<span style={{ color: "var(--bb-accent)" }}>{"████████████"}</span>{" 78%"}
            </div>
          </div>
        </div>
      </Page>

      {/* RIGHT PAGE // Brand Touchpoints + File Formats */}
      <Page side="right" pageNumber={24} variant="dark" sectionName="Application">
        <HugeNumber variant="dark">12</HugeNumber>

        <SectionNumber variant="dark">24. BRAND TOUCHPOINTS.</SectionNumber>

        {/* Brand Usage Contexts */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1px",
            background: "rgba(244, 244, 232, 0.06)",
            marginBottom: "2rem",
          }}
        >
          {touchpoints.map((tp) => (
            <div
              key={tp.name}
              style={{
                background: "var(--bb-dark)",
                padding: "1rem",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "1rem",
                  marginBottom: "0.5rem",
                  color: "var(--bb-accent)",
                }}
              >
                {tp.icon}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-bb-sans)",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  color: "var(--bb-cream)",
                  textTransform: "uppercase",
                  marginBottom: "0.15rem",
                }}
              >
                {tp.name}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "0.55rem",
                  color: "var(--bb-dim)",
                }}
              >
                {tp.desc}
              </div>
            </div>
          ))}
        </div>

        {/* File Formats */}
        <div>
          <div style={metaLabelStyle}>FILE FORMATS</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "0.5rem",
            }}
          >
            {fileFormats.map((fmt) => (
              <div
                key={fmt.ext}
                style={{
                  border: "1px solid rgba(244, 244, 232, 0.1)",
                  padding: "0.75rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-bb-mono)",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: "var(--bb-accent)",
                    marginBottom: "0.25rem",
                  }}
                >
                  .{fmt.ext.toLowerCase()}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-bb-mono)",
                    fontSize: "0.5rem",
                    color: "var(--bb-dim)",
                  }}
                >
                  {fmt.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Page>
    </SpreadSection>
  )
}

const metaLabelStyle = {
  fontFamily: "var(--font-bb-mono)" as const,
  fontSize: "0.6rem",
  fontWeight: 700,
  color: "var(--bb-dim)" as const,
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
  marginBottom: "0.75rem",
}
