import { cn } from "@/lib/utils"
import {
  SpreadSection,
  Page,
  SectionNumber,
  HugeNumber,
} from "./spread-section"
import { FounderPhoto } from "./founder-photo"

/* ═══════════════════════════════════════════════════════════════════════════
   FOUNDERS SPREAD // Bruno Kosminsky & Equipe EMR
   Server component. Left page shows Bruno, right page shows the team.
   Photos have grayscale → color on hover effect.
   ═══════════════════════════════════════════════════════════════════════════ */

interface FoundersSpreadProps {
  className?: string
}

export function FoundersSpread({ className }: FoundersSpreadProps) {
  return (
    <SpreadSection className={cn(className)}>
      {/* LEFT PAGE // Bruno Kosminsky */}
      <Page side="left" pageNumber={17} sectionName="Founders">
        <SectionNumber>18. O FUNDADOR.</SectionNumber>

        <div
          style={{
            fontFamily: "var(--font-bb-mono)",
            fontSize: "0.6rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "rgba(5, 5, 5, 0.4)",
            marginBottom: "1rem",
          }}
        >
          VISAO E METODO
        </div>

        {/* Bruno Header */}
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            alignItems: "flex-start",
            marginBottom: "1.5rem",
          }}
        >
          <FounderPhoto
            src="/starter/portrait-creative.svg"
            alt="Bruno Kosminsky"
            size={140}
          />
          <div>
            <h3
              style={{
                fontFamily: "var(--font-bb-display)",
                fontWeight: 800,
                fontSize: "1.5rem",
                color: "var(--bb-dark)",
                marginBottom: "0.25rem",
                textTransform: "uppercase",
              }}
            >
              BRUNO KOSMINSKY
            </h3>
            <p
              style={{
                fontFamily: "var(--font-bb-mono)",
                fontSize: "0.6rem",
                color: "rgba(5, 5, 5, 0.5)",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              FUNDADOR E DIRETOR ACADEMICO
            </p>
            <p
              style={{
                fontFamily: "var(--font-bb-sans)",
                fontSize: "0.8rem",
                lineHeight: 1.5,
                color: "rgba(5, 5, 5, 0.7)",
              }}
            >
              Medico, professor e mentor.
              <br />
              Nao ensina o que leu... ensina o que viveu na pratica clinica.
            </p>
          </div>
        </div>

        {/* Origin Story */}
        <div
          style={{
            background: "var(--bb-accent-10)",
            padding: "1.25rem",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.55rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "rgba(5, 5, 5, 0.4)",
              marginBottom: "0.75rem",
            }}
          >
            ORIGEM
          </div>
          <p
            style={{
              fontFamily: "var(--font-bb-sans)",
              fontSize: "0.8rem",
              lineHeight: 1.6,
              color: "var(--bb-dark)",
            }}
          >
            Formado em Medicina com experiencia em ensino e preparacao para residencia.
            Entendeu que o problema nao era falta de estudo — era falta de metodo.
            Viu colegas brilhantes reprovando por nao terem direcionamento claro.
            Decidiu: &ldquo;Vou criar o sistema que eu queria ter tido.&rdquo;
          </p>
          <p
            style={{
              fontFamily: "var(--font-bb-sans)",
              fontSize: "0.8rem",
              lineHeight: 1.6,
              color: "var(--bb-dark)",
              marginTop: "0.75rem",
            }}
          >
            Fundou o <span style={{ color: "var(--bb-accent)", fontWeight: 700 }}>Eu Medico Residente</span> com
            uma missao: transformar a preparacao para residencia em um processo claro,
            baseado em evidencia e focado no resultado.
          </p>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1px",
            background: "var(--bb-dark)",
            marginBottom: "1.5rem",
          }}
        >
          {[
            { value: "78%", label: "Taxa de Aprovacao" },
            { value: "1000+", label: "Alunos Ativos" },
            { value: "50+", label: "Bancas Cobertas" },
            { value: "4", label: "Meses de Preparacao" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: "var(--bb-cream)",
                padding: "1rem",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "var(--bb-dark)",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "0.5rem",
                  textTransform: "uppercase",
                  color: "rgba(5, 5, 5, 0.5)",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Signature Phrases */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.55rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "rgba(5, 5, 5, 0.4)",
              marginBottom: "0.75rem",
            }}
          >
            MANTRAS
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              "O metodo e a seta. A aprovacao e sua.",
              "Clareza gera resultado.",
              "Cada simulado e um diagnostico.",
              "Estudar com direcao supera estudar com volume.",
            ].map((phrase) => (
              <div
                key={phrase}
                style={{
                  fontFamily: "var(--font-bb-sans)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--bb-dark)",
                  paddingLeft: "0.75rem",
                  borderLeft: "2px solid var(--bb-accent)",
                }}
              >
                &ldquo;{phrase}&rdquo;
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* RIGHT PAGE // Equipe EMR */}
      <Page side="right" pageNumber={18} sectionName="Founders">
        <HugeNumber>09</HugeNumber>

        {/* Spacer to align with SectionNumber on left page */}
        <div
          style={{
            height: "1.25rem",
            marginBottom: "2.5rem",
            borderBottom: "4px solid transparent",
            paddingBottom: "0.5rem",
          }}
        />

        <div
          style={{
            fontFamily: "var(--font-bb-mono)",
            fontSize: "0.6rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "rgba(5, 5, 5, 0.4)",
            marginBottom: "1rem",
          }}
        >
          A EQUIPE // CONTEUDO E OPERACAO
        </div>

        {/* Team Header */}
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            alignItems: "flex-start",
            marginBottom: "1.5rem",
          }}
        >
          <FounderPhoto
            src="/starter/portrait-systems.svg"
            alt="Equipe EMR"
            size={140}
          />
          <div>
            <h3
              style={{
                fontFamily: "var(--font-bb-display)",
                fontWeight: 800,
                fontSize: "1.5rem",
                color: "var(--bb-dark)",
                marginBottom: "0.25rem",
                textTransform: "uppercase",
              }}
            >
              EQUIPE EMR
            </h3>
            <p
              style={{
                fontFamily: "var(--font-bb-mono)",
                fontSize: "0.6rem",
                color: "rgba(5, 5, 5, 0.5)",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              CORPO DOCENTE E PEDAGOGICO
            </p>
            <p
              style={{
                fontFamily: "var(--font-bb-sans)",
                fontSize: "0.8rem",
                lineHeight: 1.5,
                color: "rgba(5, 5, 5, 0.7)",
              }}
            >
              Medicos especialistas, preceptores e educadores.
              Cada membro traz experiencia clinica real para o metodo.
            </p>
          </div>
        </div>

        {/* Team Mission */}
        <div
          style={{
            background: "var(--bb-dark)",
            padding: "1.25rem",
            marginBottom: "1.5rem",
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
            MISSAO DA EQUIPE
          </div>
          <p
            style={{
              fontFamily: "var(--font-bb-sans)",
              fontSize: "0.8rem",
              lineHeight: 1.6,
            }}
          >
            Professores que passaram pelas mesmas provas. Preceptores que vivem a rotina
            hospitalar. Pedagogos que entendem como o cerebro aprende sob pressao.
            O EMR nao terceiriza conteudo — cada aula, simulado e revisao e criada
            por quem <span style={{ color: "var(--bb-accent)" }}>ja esteve na cadeira do aluno</span>.
          </p>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1px",
            background: "var(--bb-dark)",
            marginBottom: "1.5rem",
          }}
        >
          {[
            { value: "97%", label: "Satisfacao" },
            { value: "50+", label: "Especialidades" },
            { value: "1000+", label: "Questoes Proprias" },
            { value: "100%", label: "Medicos Docentes" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: "var(--bb-cream)",
                padding: "1rem",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-bb-display)",
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "var(--bb-dark)",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-bb-mono)",
                  fontSize: "0.5rem",
                  textTransform: "uppercase",
                  color: "rgba(5, 5, 5, 0.5)",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Principles */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-bb-mono)",
              fontSize: "0.55rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "rgba(5, 5, 5, 0.4)",
              marginBottom: "0.75rem",
            }}
          >
            PRINCIPIOS
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              "Quem ensina, ja passou pela prova.",
              "Simulado sem correcao e tempo perdido.",
              "O aluno e o protagonista do processo.",
              "Evidencia antes de opiniao.",
            ].map((phrase) => (
              <div
                key={phrase}
                style={{
                  fontFamily: "var(--font-bb-sans)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--bb-dark)",
                  paddingLeft: "0.75rem",
                  borderLeft: "2px solid var(--bb-dark)",
                }}
              >
                &ldquo;{phrase}&rdquo;
              </div>
            ))}
          </div>
        </div>

        {/* Together */}
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            background: "var(--bb-accent)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-bb-display)",
              fontWeight: 800,
              fontSize: "0.9rem",
              color: "var(--bb-dark)",
              textTransform: "uppercase",
            }}
          >
            METODO + DEDICACAO = APROVACAO.
          </p>
        </div>
      </Page>
    </SpreadSection>
  )
}
