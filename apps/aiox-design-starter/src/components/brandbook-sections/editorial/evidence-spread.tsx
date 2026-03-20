import { cn } from "@/lib/utils"
import {
  SpreadSection,
  Page,
  SectionNumber,
  HugeNumber,
} from "./spread-section"

/* ═══════════════════════════════════════════════════════════════════════════
   EVIDENCE SPREAD // Stats + voice vocabulary
   Server component. Left page shows evidence, right page shows voice.
   ═══════════════════════════════════════════════════════════════════════════ */

interface EvidenceSpreadProps {
  className?: string
}

const stats = [
  {
    value: "1",
    label: "PLATAFORMA",
    desc: "conteudo, simulados e mentoria",
    source: "EMR Platform",
  },
  {
    value: "78%",
    label: "APROVACAO",
    desc: "taxa media dos alunos",
    source: "EMR Analytics",
    highlight: true,
  },
  {
    value: "4",
    label: "MESES",
    desc: "tempo medio de preparacao",
    source: "EMR Audit",
  },
  {
    value: "50+",
    label: "BANCAS",
    desc: "conteudo por processo seletivo",
    source: "EMR Content",
  },
  {
    value: "1000+",
    label: "ALUNOS",
    desc: "em preparacao ativa",
    source: "EMR Community",
  },
  {
    value: "97%",
    label: "SATISFACAO",
    desc: "dos alunos ativos",
    source: "EMR Feedback",
    highlight: true,
  },
]

const vocabAlways = ["Metodo", "Aprovacao", "Banca", "Simulado", "Plano", "Resultado", "Revisao", "Progresso", "Mentoria"]
const vocabAvoid = ["Facil/Simples", "Sem esforco", "Garantido", "Milagre", "Revolucionario", "Hack de estudo"]

export function EvidenceSpread({ className }: EvidenceSpreadProps) {
  return (
    <SpreadSection className={cn(className)}>
      {/* LEFT PAGE // Evidence & Stats */}
      <Page side="left" pageNumber={13} sectionName="Evidence">
        <SectionNumber>14. EVIDENCIA.</SectionNumber>

        <div
          style={{
            fontFamily: "var(--font-bb-mono)",
            fontSize: "0.6rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "rgba(5, 5, 5, 0.4)",
            marginBottom: "1.5rem",
          }}
        >
          COMPRESSÃO DE TEMPO // RESULTADOS REAIS
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "1px",
            background: "var(--bb-dark)",
            marginBottom: "1.5rem",
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.value}
              style={{
                background: stat.highlight ? "var(--bb-accent)" : "var(--bb-cream)",
                padding: "1rem",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  color: "var(--bb-dark)",
                  letterSpacing: "-1px",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "0.55rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "var(--bb-dark)",
                  marginTop: "0.25rem",
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-bb-sans)",
                  fontSize: "0.6rem",
                  color: stat.highlight ? "rgba(5,5,5,0.7)" : "rgba(5, 5, 5, 0.5)",
                  marginTop: "0.35rem",
                }}
              >
                {stat.desc}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "0.45rem",
                  color: stat.highlight ? "rgba(5,5,5,0.5)" : "rgba(5, 5, 5, 0.3)",
                  marginTop: "0.35rem",
                  textTransform: "uppercase",
                }}
              >
                {stat.source}
              </div>
            </div>
          ))}
        </div>

        {/* Open Source Badge */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              flex: 1,
              border: "2px solid var(--bb-dark)",
              padding: "1rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-bb-display)",
                fontSize: "1.5rem",
                fontWeight: 800,
                color: "var(--bb-dark)",
              }}
            >
              2
            </div>
            <div
              style={{
                fontFamily: "var(--font-bb-mono)",
                fontSize: "0.5rem",
                color: "rgba(5, 5, 5, 0.5)",
                textTransform: "uppercase",
              }}
            >
              Temas
            </div>
          </div>
          <div
            style={{
              flex: 1,
              background: "var(--bb-dark)",
              padding: "1rem",
              textAlign: "center",
              color: "var(--bb-cream)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-bb-display)",
                fontSize: "1.5rem",
                fontWeight: 800,
                color: "var(--bb-accent)",
              }}
            >
              3
            </div>
            <div
              style={{
                fontFamily: "var(--font-bb-mono)",
                fontSize: "0.5rem",
                color: "var(--bb-dim)",
                textTransform: "uppercase",
              }}
            >
              Fontes
            </div>
          </div>
          <div
            style={{
              flex: 1,
              border: "2px solid var(--bb-dark)",
              padding: "1rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-bb-display)",
                fontSize: "1.5rem",
                fontWeight: 800,
                color: "var(--bb-dark)",
              }}
            >
              40+
            </div>
            <div
              style={{
                fontFamily: "var(--font-bb-mono)",
                fontSize: "0.5rem",
                color: "rgba(5, 5, 5, 0.5)",
                textTransform: "uppercase",
              }}
            >
              Paginas
            </div>
          </div>
        </div>

        {/* Brand persona reference */}
        <div
          style={{
            background: "var(--bb-dark)",
            padding: "1rem",
            color: "var(--bb-cream)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-bb-sans)",
              fontSize: "0.8rem",
              lineHeight: 1.5,
            }}
          >
            Se o EMR fosse uma pessoa, seria um{" "}
            <strong style={{ color: "var(--bb-accent)" }}>preceptor experiente</strong>: direto, confiavel, presente e focado no resultado do aluno.
          </p>
        </div>
      </Page>

      {/* RIGHT PAGE // Voice & Vocabulary */}
      <Page side="right" pageNumber={14} sectionName="Evidence">
        <HugeNumber>07</HugeNumber>

        <SectionNumber>15. VOZ DA MARCA.</SectionNumber>

        {/* Signature Phrases */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.6rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "rgba(5, 5, 5, 0.4)",
              marginBottom: "0.75rem",
            }}
          >
            FRASES ASSINATURA
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              "O metodo e a seta. A aprovacao e sua.",
              "Nao e sobre estudar mais. E sobre estudar com metodo.",
              "Cada simulado e um diagnostico.",
              "O caminho ate a aprovacao e um processo.",
            ].map((phrase) => (
              <div
                key={phrase}
                style={{
                  fontFamily: "var(--font-bb-sans)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  color: "var(--bb-dark)",
                  padding: "0.5rem 0.75rem",
                  background: "var(--bb-accent-20)",
                  borderLeft: "3px solid var(--bb-accent)",
                }}
              >
                {phrase}
              </div>
            ))}
          </div>
        </div>

        {/* Always Use */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.6rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--bb-dark)",
              marginBottom: "0.75rem",
            }}
          >
            SEMPRE USE
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            {vocabAlways.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  padding: "0.4rem 0.8rem",
                  background: "var(--bb-accent-20)",
                  border: "1px solid var(--bb-accent-40)",
                  color: "var(--bb-dark)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Avoid */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.6rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "rgba(204, 0, 0, 0.6)",
              marginBottom: "0.75rem",
            }}
          >
            NUNCA USE
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            {vocabAvoid.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  padding: "0.4rem 0.8rem",
                  border: "1px solid rgba(204, 0, 0, 0.4)",
                  color: "rgba(204, 0, 0, 0.7)",
                  textDecoration: "line-through",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Note about Hack */}
        <div
          style={{
            padding: "1rem",
            border: "2px solid var(--bb-dark)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-bb-sans)",
              fontSize: "0.75rem",
              lineHeight: 1.5,
              color: "var(--bb-dark)",
            }}
          >
            <strong>&ldquo;Metodo&rdquo;</strong> e a palavra central da marca.
            Metodo = saber o que estudar, quando e por que. O EMR fala como um preceptor confiavel: direto, claro e focado no resultado.
          </p>
        </div>
      </Page>
    </SpreadSection>
  )
}
