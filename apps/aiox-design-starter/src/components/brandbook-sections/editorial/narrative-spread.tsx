import { cn } from "@/lib/utils"
import {
  SpreadSection,
  Page,
  SectionNumber,
  HugeNumber,
} from "./spread-section"

/* ═══════════════════════════════════════════════════════════════════════════
   NARRATIVE SPREAD // Hero's journey + testimonials
   Server component. Left page shows narrative arc, right page shows voices.
   Dark variant — journey in cream, numbers in lime.
   ═══════════════════════════════════════════════════════════════════════════ */

interface NarrativeSpreadProps {
  className?: string
}

const journeySteps = [
  {
    num: "I",
    title: "O CAOS INICIAL",
    desc: "O estudante tenta absorver todo o conteudo de medicina sem filtro. Resumos, videos e apostilas se acumulam sem direcao.",
  },
  {
    num: "II",
    title: "O PONTO DE DECISAO",
    desc: "O futuro residente percebe que volume sem metodo nao garante resultado. Busca um sistema estruturado.",
  },
  {
    num: "III",
    title: "O PRIMEIRO PLANO",
    desc: "Conteudo organizado por banca e especialidade. O estudo deixa de ser reativo e passa a ser estrategico.",
  },
  {
    num: "IV",
    title: "A APROVACAO",
    desc: "Simulados mostram o real nivel de preparacao. Gaps sao identificados e tratados. A confianca vem do processo.",
  },
]

const testimonials = [
  {
    quote: "Passei de 45% nos simulados para 78% em 4 meses seguindo o plano de estudo do EMR.",
    author: "Lucas // Aprovado Clinica Medica",
    type: "transformation",
  },
  {
    quote: "Parei de estudar por tentativa e erro. O metodo me mostrou exatamente o que cada banca cobra.",
    author: "Marina // Aprovada Pediatria",
    type: "transformation",
  },
  {
    quote: "A mentoria fez diferenca nos momentos de duvida. Ter alguem que ja passou por isso muda tudo.",
    author: "Pedro // Aprovado Cirurgia Geral",
    type: "empowerment",
  },
  {
    quote: "Os simulados calibrados sao o melhor termometro. Cada um e um diagnostico do meu nivel real.",
    author: "Ana // Aprovada Dermatologia",
    type: "discovery",
  },
  {
    quote: "O EMR transformou minha preparacao de caos em processo. A aprovacao foi consequencia.",
    author: "Rafael // Aprovado Ortopedia",
    type: "transformation",
  },
  {
    quote: "O plano de estudo personalizado me economizou meses de estudo disperso.",
    author: "Camila // Aprovada Oftalmologia",
    type: "empowerment",
  },
]

export function NarrativeSpread({ className }: NarrativeSpreadProps) {
  return (
    <SpreadSection className={cn(className)} variant="dark">
      {/* LEFT PAGE // Hero's Journey */}
      <Page side="left" pageNumber={11} variant="dark" sectionName="Narrative">
        <SectionNumber variant="dark">12. A NARRATIVA.</SectionNumber>

        <div
          style={{
            fontFamily: "var(--font-bb-mono)",
            fontSize: "0.6rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--bb-dim)",
            marginBottom: "1.5rem",
          }}
        >
          JORNADA DO HEROI // 4 ATOS
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {journeySteps.map((step, i) => (
            <div
              key={step.num}
              style={{
                display: "flex",
                gap: "1.25rem",
                padding: "1rem 0",
                borderBottom: i < journeySteps.length - 1 ? "1px solid rgba(244, 244, 232, 0.1)" : "none",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "var(--bb-dark)",
                  background: "var(--bb-accent)",
                  width: "2.5rem",
                  height: "2.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {step.num}
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-bb-display)",
                    fontWeight: 800,
                    fontSize: "0.9rem",
                    textTransform: "uppercase",
                    color: "var(--bb-cream)",
                    marginBottom: "0.35rem",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-bb-sans)",
                    fontSize: "0.7rem",
                    lineHeight: 1.5,
                    color: "rgba(244, 244, 232, 0.6)",
                  }}
                >
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Metaphor */}
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            background: "var(--bb-accent)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-bb-sans)",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--bb-dark)",
            }}
          >
            <strong>VOCE E O ESTUDANTE. O EMR E O PRECEPTOR. A APROVACAO E O DESTINO.</strong>
          </p>
        </div>
      </Page>

      {/* RIGHT PAGE // Voices / Testimonials */}
      <Page side="right" pageNumber={12} variant="dark" sectionName="Narrative">
        <HugeNumber variant="dark">06</HugeNumber>

        <SectionNumber variant="dark">13. AS VOZES.</SectionNumber>

        <div
          style={{
            fontFamily: "var(--font-bb-mono)",
            fontSize: "0.6rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--bb-dim)",
            marginBottom: "1.5rem",
          }}
        >
          TESTEMUNHOS REAIS // PROVA SOCIAL
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              style={{
                borderLeft: `3px solid ${t.type === "empowerment" ? "var(--bb-accent)" : "rgba(244, 244, 232, 0.3)"}`,
                padding: "0.75rem 1rem",
                background: t.type === "empowerment" ? "var(--bb-accent-08)" : "transparent",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-bb-sans)",
                  fontWeight: 600,
                  fontSize: "0.8rem",
                  lineHeight: 1.4,
                  color: "var(--bb-cream)",
                  marginBottom: "0.35rem",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <span
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "0.55rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "var(--bb-dim)",
                }}
              >
                {"// "}
                {t.author}
              </span>
            </div>
          ))}
        </div>

        {/* Note */}
        <div
          style={{
            marginTop: "1.5rem",
            padding: "0.75rem",
            border: "1px dashed rgba(244, 244, 232, 0.15)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.6rem",
              color: "var(--bb-dim)",
              textTransform: "uppercase",
            }}
          >
            Estas nao sao frases de marketing. Sao resultados reais de estudantes reais
            que descobriram que metodo transforma preparacao em aprovacao.
          </p>
        </div>
      </Page>
    </SpreadSection>
  )
}
