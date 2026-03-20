import {
  STARTER_REFERENCE_LABELS,
  STARTER_SYMBOL_FLOW,
  STARTER_TYPOGRAPHY,
  STARTER_VISUAL_COLOR_GROUPS,
  STARTER_VISUAL_SYMBOLS,
  STARTER_VISUAL_TYPOGRAPHY_EXAMPLES,
} from "./starter-brand-data"

// ---------------------------------------------------------------------------
// Shared types
// ---------------------------------------------------------------------------

export type InsightBlock = { title: string; body: string }
export type SectionChrome = {
  id: string
  label: string
  concept: string
  num: string
  subtitle: string
  title: string
  footerLeft: string
  footerCenter: string
}

export type SidebarGroup = {
  label: string
  items: Array<{ id: string; label: string; num: string }>
}

export const SECTION_CHROME = {
  manifesto: {
    id: "manifesto",
    label: "MANIFESTO",
    concept: "Core Belief",
    num: "01",
    subtitle: "01. Manifesto",
    title: "O Manifesto da Marca",
    footerLeft: "Core Belief",
    footerCenter: "Manifesto",
  },
  proposito: {
    id: "proposito",
    label: "PROPOSITO & VALORES",
    concept: "Foundation",
    num: "02",
    subtitle: "02. Proposito",
    title: "Proposito & Valores",
    footerLeft: "Foundation",
    footerCenter: "Purpose & Values",
  },
  valores: {
    id: "valores",
    label: "VALORES CORPORATIVOS",
    concept: "Core Values",
    num: "02b",
    subtitle: "02b. Valores",
    title: "Valores Corporativos",
    footerLeft: "Core Values",
    footerCenter: "6 Principios",
  },
  arquetipo: {
    id: "arquetipo",
    label: "ARQUETIPO & PERSONALIDADE",
    concept: "DNA",
    num: "03",
    subtitle: "03. Arquetipo",
    title: "Arquetipo & Personalidade",
    footerLeft: "Brand Archetypes",
    footerCenter: "Personality Core",
  },
  posicionamento: {
    id: "posicionamento",
    label: "POSICIONAMENTO & HIERARQUIA",
    concept: "Strategy",
    num: "04",
    subtitle: "04. Posicionamento",
    title: "Posicionamento & Hierarquia",
    footerLeft: "Brand Position",
    footerCenter: "Market Strategy",
  },
  contraste: {
    id: "contraste",
    label: "CONTRASTE COMPETITIVO",
    concept: "Landscape",
    num: "04b",
    subtitle: "04b. Contraste",
    title: "Contraste Competitivo",
    footerLeft: "Competitive Landscape",
    footerCenter: "Brand Positioning",
  },
  brandscript: {
    id: "brandscript",
    label: "BRANDSCRIPT",
    concept: "Message Frame",
    num: "05",
    subtitle: "05. BrandScript",
    title: "Frame de Mensagem (SB7)",
    footerLeft: "Story Brand",
    footerCenter: "SB7 Framework",
  },
  truelines: {
    id: "truelines",
    label: "TRUELINES & TAGLINES",
    concept: "Messaging",
    num: "06",
    subtitle: "06. Truelines",
    title: "Truelines & Taglines",
    footerLeft: "Messaging",
    footerCenter: "Trueline Framework",
  },
  naming: {
    id: "naming",
    label: "NAMING SEMANTICO",
    concept: "Semantics",
    num: "07",
    subtitle: "07. Naming",
    title: "Naming Semantico",
    footerLeft: "Concept Architecture",
    footerCenter: "Semantic Flow",
  },
  vocabulario: {
    id: "vocabulario",
    label: "VOCABULARIO & TOM DE VOZ",
    concept: "Voice",
    num: "08",
    subtitle: "08. Vocabulario",
    title: "Vocabulario & Tom de Voz",
    footerLeft: "Vocabulary",
    footerCenter: "Tone of Voice",
  },
  voz: {
    id: "voz",
    label: "TRAITS DA VOZ",
    concept: "Voice Traits",
    num: "08b",
    subtitle: "08b. Voz da Marca",
    title: "Traits da Voz",
    footerLeft: "Voice Traits",
    footerCenter: "4 Dimensoes",
  },
  jornada: {
    id: "jornada",
    label: "A JORNADA DO HEROI",
    concept: "Hero's Journey",
    num: "09",
    subtitle: "09. Jornada",
    title: "A Jornada do Heroi",
    footerLeft: "Story Arc",
    footerCenter: "Transformation",
  },
  depoimentos: {
    id: "depoimentos",
    label: "DEPOIMENTOS & PROOF POINTS",
    concept: "Evidence",
    num: "10",
    subtitle: "10. Depoimentos",
    title: "Depoimentos & Proof Points",
    footerLeft: "Validated Results",
    footerCenter: "Real Evidence",
  },
  visual: {
    id: "visual",
    label: "IDENTIDADE VISUAL",
    concept: "Visual Identity",
    num: "11",
    subtitle: "11. Identidade Visual",
    title: "Marcas & Cores",
    footerLeft: "Visual System",
    footerCenter: "Identity Kit",
  },
  contrato: {
    id: "contrato",
    label: "O CONTRATO DA MARCA",
    concept: "Promise",
    num: "12",
    subtitle: "12. Compromisso",
    title: "O Contrato da Marca",
    footerLeft: "Brand Contract",
    footerCenter: "Mutual Promise",
  },
  fundadores: {
    id: "fundadores",
    label: "OS FUNDADORES",
    concept: "People",
    num: "13",
    subtitle: "13. Os Fundadores",
    title: "A Lideranca",
    footerLeft: "Leadership",
    footerCenter: "Complementary Forces",
  },
} satisfies Record<string, SectionChrome>

// ---------------------------------------------------------------------------
// 01. Manifesto
// ---------------------------------------------------------------------------

export const MANIFESTO = {
  paragraphs: [
    "Eu Médico Residente nasceu de uma convicção:\npreparação para residência médica não deveria ser uma loteria.\nÉ método. É processo. É sistema.",
    "Milhares de estudantes dedicam anos de suas vidas estudando sem direção,\nacumulando conteúdo sem saber o que realmente cai na prova.\nO mercado vende volume. Nós entregamos clareza.",
    "Cada banca tem seu perfil. Cada especialidade tem seu caminho.\nO EMR mapeia esses caminhos e transforma dedicação em resultado mensurável.\nConteúdo, simulados, mentoria e acompanhamento operam como um único sistema.",
    "A proposta é simples e ambiciosa:\nclareza na preparação com potência no resultado.\nMétodo como seta. Aprovação como destino.",
  ],
  cta: "O MÉTODO É A SETA. A APROVAÇÃO É SUA.",
  insight: {
    title: "É o primeiro tijolo.",
    body: "O Manifesto define o antagonismo central (o que combatemos) e a promessa de transformação (o que oferecemos). Se isso não estiver claro, toda comunicação que vem depois vira ruído genérico. É o primeiro documento que um estrategista de marca constrói depois de entender a cultura do mercado.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 02. Propósito
// ---------------------------------------------------------------------------

export const PROPOSITO = {
  headline: "Tornar a aprovação na residência médica acessível a todo estudante com disciplina e método.",
  headlineAccent: "disciplina e método",
  description:
    'O EMR existe para resolver um problema estrutural: estudantes de medicina dedicam anos estudando sem direção, acumulando conteúdo fragmentado e ansiedade. O propósito é claro — transformar preparação dispersa em um processo organizado que leva à aprovação.',
  values: [
    { name: "Método", desc: "Estudar com direção é mais poderoso que estudar com volume. O EMR organiza o caminho até a aprovação com planos estruturados por banca e especialidade." },
    { name: "Evidência", desc: "Cada decisão pedagógica é baseada em dados reais de provas anteriores. Simulados calibrados mostram evolução concreta, não impressões subjetivas." },
    { name: "Clareza", desc: "O aluno precisa saber exatamente onde está e para onde vai. Cada etapa da preparação está mapeada com marcos e metas visíveis." },
    { name: "Resultado", desc: "O que não gera aprovação não entra no currículo. Cada módulo, cada revisão, cada simulado existe para aproximar o aluno da vaga." },
    { name: "Acessibilidade", desc: "Preparação de qualidade não pode ser privilégio de poucos. O sistema democratiza o acesso a uma metodologia que funciona." },
    { name: "Evolução", desc: "O sistema melhora a cada ciclo, assim como o aluno. Dados de desempenho alimentam melhorias contínuas na plataforma e na metodologia." },
  ],
  enemyIntro: "O EMR combate forças que prejudicam milhares de estudantes todos os anos.",
  enemies: [
    { bold: "Conteúdo fragmentado", desc: "Estudar com materiais de diversas fontes, sem curadoria, sem ordem e sem conexão entre os temas. Volume sem estrutura gera ansiedade, não resultado." },
    { bold: "Estudo sem direção", desc: "Dedicar horas sem saber o que cada banca realmente cobra. O esforço existe, mas sem método, não se converte em aprovação." },
    { bold: "Ansiedade por volume", desc: "A crença de que estudar mais horas automaticamente gera resultado. Essa mentalidade esgota o aluno e mascara gaps reais de conhecimento." },
    { bold: "Cursinho genérico", desc: "Preparatórios que tratam todos os alunos igual, ignorando perfil de banca, especialidade desejada e nível real de preparação." },
    { bold: "Material sem feedback", desc: "Consumir conteúdo passivamente sem saber se está evoluindo. Sem diagnóstico, não há tratamento — o aluno repete erros sem perceber." },
  ],
  insight: {
    title: "É a tríade fundacional.",
    body: 'Propósito, Valores e Inimigo trabalham juntos. O Propósito é o "para quê", os Valores são o "como", e o Inimigo é o "contra o quê". Juntos, criam o campo gravitacional que atrai as pessoas certas e repele quem não pertence. Essa tríade alimenta diretamente tudo que a marca vai dizer e fazer no mundo.',
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 02b. Valores Corporativos
// ---------------------------------------------------------------------------

export const VALORES = {
  items: [
    { num: "01", title: "Método", desc: "O valor fundacional do EMR. Sem método, volume de estudo é esforço disperso. Toda decisão pedagógica passa pelo filtro: isso organiza o caminho do aluno até a aprovação?" },
    { num: "02", title: "Evidência", desc: "O que diferencia o EMR de cursinhos genéricos. Decisões baseadas em dados reais de provas, não em opinião. Simulados calibrados, métricas de evolução, feedback mensurável." },
    { num: "03", title: "Clareza", desc: "Define como a equipe opera: cada comunicação, cada módulo, cada plano de estudo precisa ser cristalino. Complexidade interna, simplicidade externa." },
    { num: "04", title: "Resultado", desc: "O filtro que afasta o supérfluo. Se um conteúdo, feature ou abordagem não aproxima o aluno da aprovação, não entra no sistema. Pragmatismo como princípio." },
    { num: "05", title: "Presença", desc: "O padrão de entrega no dia a dia. Acompanhamento constante, mentoria acessível, suporte quando o aluno precisa. Não basta entregar conteúdo — é preciso estar presente." },
    { num: "06", title: "Evolução", desc: "O valor aspiracional. O sistema melhora a cada ciclo com base em dados de desempenho dos alunos. A metodologia que aprovou ontem será ainda melhor amanhã." },
  ],
  insight: {
    title: "Valores viram crenças ensináveis.",
    body: 'O valor "Método" do EMR vira a crença que a marca ensina em cada conteúdo: estudar com direção supera estudar com volume. "Evidência" gera a prática de medir antes de decidir. Valores específicos como esses criam movimento. Se a tribo consegue repetir de memória, os valores estão funcionando.',
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 03. Arquétipo
// ---------------------------------------------------------------------------

export const ARQUETIPO = {
  archetypes: [
    { label: "Mentor", pct: 50, quote: '"Método antes de volume. Direção antes de intensidade."', color: "var(--bb-accent)" },
    { label: "Especialista", pct: 30, quote: '"Conhecimento profundo de cada banca gera confiança real no processo."', color: "var(--bb-cream)" },
    { label: "Guia", pct: 20, quote: '"Cada etapa do caminho até a residência precisa estar clara e acessível."', color: "var(--bb-dim)" },
  ],
  compositionIntro: "O EMR combina três arquétipos numa personalidade que orienta sem criar dependência. O Mentor (50%) define o tom — metódico e confiável. O Especialista (30%) garante profundidade técnica. O Guia (20%) humaniza a jornada.",
  analogyPrompt: "Se o EMR fosse uma pessoa, seria um preceptor experiente: direto, confiável, presente e focado no resultado do aluno. Não faz por você, mas revela o caminho com clareza.",
  voicesIntro: "O EMR opera com duas vozes complementares: a Voz Clínica (precisa, baseada em evidência) e a Voz do Mentor (próxima, estratégica, motivadora). A separação garante consistência em cada contexto.",
  founderVoice: "A Voz do Mentor. Próxima, motivadora e estratégica. Explica o caminho, orienta decisões e traduz a preparação em passos claros. Vive na mentoria, nas lives, no acompanhamento individualizado.",
  productVoice: "A Voz Clínica. Precisa, confiável e baseada em evidência. Organiza conhecimento, reduz dúvida e fala como quem entende o processo seletivo. Vive na plataforma, nos simulados, nos materiais de estudo.",
  voiceRule: '"O método orienta. O resultado é seu."',
  insight: {
    title: "Autenticidade não se inventa.",
    body: "O mix Mentor/Especialista/Guia do EMR não foi escolhido num brainstorm — foi extraído da identidade real de Bruno Kosminsky e da cultura médica. Médicos confiam em método e evidência. A marca reflete isso naturalmente. Forçar um arquétipo que não é seu gera dissonância, e estudantes de medicina percebem rapidamente.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 04. Posicionamento
// ---------------------------------------------------------------------------

export const POSICIONAMENTO = {
  columns: [
    { label: "Categoria", value: "Preparatório de Alta Performance para Residência Médica", isLong: false },
    { label: "Público", value: "Estudantes de medicina e recém-formados que precisam de método e direção para aprovação na residência", isLong: false },
    { label: "Onlyness Statement", value: "O único preparatório que organiza conteúdo, simulados calibrados e mentoria individualizada num sistema integrado por banca, para estudantes que querem transformar dedicação em aprovação.", isLong: true },
  ],
  polarityIntro: "Polaridade cria clareza. O EMR define com precisão o que É e o que NÃO É, eliminando confusão e ajudando estudantes a se identificarem imediatamente.",
  isTags: ["Metódico", "Baseado em Evidência", "Direto", "Estratégico", "Resultados Reais"],
  notTags: ["Motivacional Vazio", "Superficial", "Genérico", "Desorganizado", "Promessa Milagrosa"],
  pyramidIntro: "O EMR sempre lidera pelo WHY. Antes de falar de features, o estudante precisa entender a missão e sentir que existe um caminho claro.",
  pyramid: [
    { level: 1, label: "1. WHY — Direção", value: '"Todo estudante de medicina merece um caminho claro até a aprovação na residência."' },
    { level: 2, label: "2. HOW — Mecanismo", value: '"Método estruturado com simulados calibrados por banca, mentoria individualizada e revisão baseada em evidência."' },
    { level: 3, label: "3. WHAT — Entrega", value: '"Plataforma completa para residência médica com cursos, simulados, plano de estudo e acompanhamento individual."' },
  ],
  insight: {
    title: "Posicionamento é território mental.",
    body: "O EMR ocupa o território de 'preparatório metódico para residência médica'. Enquanto concorrentes disputam volume de conteúdo ou preço, o EMR se posiciona pela organização e resultado mensurável. A Hierarquia da Comunicação garante que a missão (dar direção) venha antes das features (simulados, mentoria). Sem essa ordem, a marca vira mais um cursinho.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 04b. Contraste
// ---------------------------------------------------------------------------

export const CONTRASTE = {
  intro: 'O mercado de preparatórios para residência é disputado, mas a maioria dos players compete no mesmo território: volume de conteúdo e preço. O EMR ocupa um espaço diferente — método, resultado mensurável e acompanhamento individual.',
  competitors: [
    { name: STARTER_REFERENCE_LABELS.competitorLeadName, archetype: "Mentor / Especialista / Guia", framing: "Método estruturado por banca com simulados calibrados e mentoria", promise: "Aprovação como resultado de processo, não sorte", gap: "—", highlight: true },
    { name: "Medcel", archetype: "Sage / Authority", framing: "Maior banco de questões e conteúdo extensivo", promise: "Cobertura completa de todo o conteúdo", gap: "Foco em volume sem personalização — aluno precisa se autodirigir" },
    { name: "Sanar", archetype: "Caregiver / Everyman", framing: "Acessível e amigável para todos os estudantes", promise: "Conteúdo médico democrático e acessível", gap: "Generalista demais — não aprofunda na preparação específica por banca" },
    { name: "Estratégia MED", archetype: "Sage / Hero", framing: "Foco em estratégia e questões comentadas", promise: "Dominar questões é dominar a prova", gap: "Centrado em questões sem sistema integrado de acompanhamento" },
    { name: "Extensivo", archetype: "Creator / Sage", framing: "Preparação de longo prazo, modelo tradicional", promise: "Formação completa ao longo de 1-2 anos", gap: "Modelo rígido sem adaptação ao nível individual do aluno" },
  ] as Array<{ name: string; archetype: string; framing: string; promise: string; gap: string; highlight?: boolean }>,
  rowLabels: { archetype: "Arquétipo", framing: "Framing", promise: "Promessa", gap: "Gap" } as Record<string, string>,
  insight: {
    title: "Não basta ler o mercado. Precisa ler a disputa de narrativas.",
    body: "O mercado de residência médica está saturado de Sages (sábios que vendem conhecimento). O EMR se diferencia ocupando o território do Mentor — quem organiza o caminho, não só entrega conteúdo. O gap dos concorrentes é consistente: todos vendem pedaços da solução. O EMR integra tudo num sistema único.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 05. BrandScript
// ---------------------------------------------------------------------------

export const BRANDSCRIPT = {
  intro: "O BrandScript do EMR estrutura a narrativa em 6 elementos usando o framework SB7. O estudante é o herói. O EMR é o guia. Toda comunicação coloca o aluno no centro da história.",
  cards: [
    { title: "1. O Estudante", color: "var(--bb-accent)", text: "Futuros médicos que precisam de um caminho claro e estruturado até a aprovação na residência. Não é sobre quem tem mais talento — é sobre quem tem mais método." },
    { title: "2. O Problema", color: "var(--bb-accent)", text: "Ext: conteúdo fragmentado e sem direção.\nInt: ansiedade e insegurança sobre o que estudar.\nFil: preparação deveria ser um processo, não uma loteria." },
    { title: "3. O Guia", color: "var(--bb-accent)", text: "O EMR organiza conteúdo, simulados e acompanhamento em uma plataforma que sabe o que cada banca cobra.\nAutoridade: +25.000 alunos, metodologia validada.\nEmpatia: fundado por quem passou pelo mesmo processo." },
    { title: "4. O Plano", color: "var(--bb-accent)", text: "1. Escolha sua banca e especialidade.\n2. Siga o plano de estudo personalizado.\n3. Pratique com simulados calibrados.\n4. Conquiste sua vaga na residência." },
    { title: "5. O Fracasso", color: "#ef4444", text: "Continuar estudando sem método, sem direção e sem saber se está evoluindo de verdade. Cada ciclo perdido são 12 meses a mais longe da residência." },
    { title: "6. O Sucesso", color: "#ED4609", text: "Aprovação na residência médica como resultado de uma preparação estruturada, mensurável e confiável. A confiança de entrar na prova sabendo que fez o necessário." },
  ],
  insight: {
    title: "Traduz crença em narrativa.",
    body: "Cada conteúdo do EMR se conecta a pelo menos um dos 6 blocos: post sobre método → Guia. Depoimento de aprovado → Sucesso. Dado de simulado → Plano. Se um conteúdo não encaixa em nenhum bloco, ele não pertence à comunicação do EMR.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 06. Truelines
// ---------------------------------------------------------------------------

export const TRUELINES = {
  intro: "As truelines do EMR condensam a essência da marca em frases que funcionam sozinhas. Cada variação serve um momento diferente da jornada do estudante, mas todas carregam a mesma crença: preparação com método gera resultado.",
  rows: [
    { line: '"O método é a seta. A aprovação é sua."', tipo: "Provocativa", uso: "PRIMÁRIA: hero message, primeira impressão", highlight: true },
    { line: '"Residência não é sorte. É estratégia."', tipo: "Posicional", uso: "Contextos institucionais, premium, autoridade", highlight: false },
    { line: '"Do estudo ao resultado em passos claros."', tipo: "Descritiva", uso: "Social media, CTAs, comunicação rápida", highlight: false },
    { line: '"Siga o método. Conquiste a vaga."', tipo: "Imperativa", uso: "Campanhas, landing pages, convocação", highlight: false },
    { line: '"Seu estudo. Seu método. Sua aprovação."', tipo: "Possessiva", uso: "Momentos de pertencimento, pós-aprovação", highlight: false },
  ],
  insight: {
    title: "A trueline é o destilado da marca.",
    body: "\"O método é a seta. A aprovação é sua.\" carrega a causa (método supera volume) e a promessa (a aprovação pertence a quem se prepara) numa frase só. As variações cobrem diferentes momentos: a posicional gera autoridade, a descritiva simplifica, a imperativa converte, a possessiva cria pertencimento.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 07. Naming
// ---------------------------------------------------------------------------

export const NAMING = {
  intro: '"Eu Médico Residente" carrega significado em cada palavra. O nome declara identidade ("Eu"), profissão ("Médico") e destino ("Residente"). A sigla EMR opera como shorthand dentro da comunidade.',
  letters: [
    { char: "E", desc: "Estudo: a base do conhecimento médico. Conteúdo organizado por especialidade, banca e nível de dificuldade.", color: "var(--bb-accent)" },
    { char: "M", desc: "Método: a camada estratégica. Planos de estudo, revisões espaçadas e simulados que otimizam o aprendizado.", color: "var(--bb-cream)" },
    { char: "R", desc: "Resultado: o destino final. A aprovação na residência médica como consequência de um processo bem estruturado.", color: "var(--bb-accent)" },
  ],
  scoreIntro: "O nome EMR foi avaliado em 8 dimensões de eficácia nominal.",
  scores: [
    ["Clareza", "10/10"], ["Memorabilidade", "9/10"], ["Confiança", "10/10"],
    ["Relevância", "10/10"], ["Método", "10/10"], ["Escalabilidade", "9/10"],
    ["Operacionalização", "10/10"], ["Resultado", "10/10"], ["TOTAL", "97%"],
  ] as [string, string][],
  architectureIntro: "A arquitetura de naming do EMR foi planejada para escalar em verticais sem perder coesão.",
  architecture: [
    ["EMR", "Plataforma completa — marca principal"],
    ["EMR Cursos", "Preparatório organizado por banca e especialidade"],
    ["EMR Simulados", "Sistema de avaliação e prática calibrada"],
    ["EMR Mentoria", "Acompanhamento individual e orientação estratégica"],
  ] as [string, string][],
  insight: {
    title: "O nome é o ativo mais permanente da marca.",
    body: "\"Eu Médico Residente\" funciona em dois níveis: o nome completo comunica destino e pertencimento, enquanto a sigla EMR opera como identidade interna da comunidade. O fluxo E→M→R (Estudo→Método→Resultado) reflete a jornada real do aluno e se tornou parte do vocabulário da tribo.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 08. Vocabulário
// ---------------------------------------------------------------------------

export const VOCABULARIO = {
  intro: "O vocabulário do EMR opera como um código compartilhado entre a marca e seus alunos. Power Words são termos que reforçam identidade em cada comunicação. Palavras Banidas são proibidas porque contradizem a essência do posicionamento.",
  powerWords: [
    { word: "Método", tip: "Sistema de estudo organizado e replicável. Palavra central da marca." },
    { word: "Evidência", tip: "Decisões baseadas em dados reais. Substitui 'achismo' e 'opinião'." },
    { word: "Aprovação", tip: "O resultado concreto da preparação. O destino que o método promete." },
    { word: "Direção", tip: "Saber o que estudar, quando e por quê. Oposto de estudo disperso." },
    { word: "A Seta", tip: "Metáfora proprietária do EMR: o método aponta o caminho." },
    { word: "Clareza", tip: "Cada etapa mapeada, cada progresso visível. Define a experiência." },
    { word: "Diagnóstico Inicial", tip: "O primeiro simulado que revela o nível real do aluno." },
    { word: "Evolução", tip: "Progresso mensurável ao longo do tempo via simulados." },
    { word: "Resultado", tip: "Evidência concreta de que o método funciona." },
    { word: "Estratégia", tip: "Estudar por banca, não por volume. Inteligência na preparação." },
  ],
  forbidden: [
    { word: "Fácil / Sem esforço", alt: "Contradiz a essência. Use 'claro' ou 'estruturado'." },
    { word: "Hack / Atalho", alt: "O EMR é processo, não truque. Use 'técnica' ou 'estratégia'." },
    { word: "Mágico / Magia", alt: "Resultado vem de método, não de promessa sobrenatural." },
    { word: "Cursinho genérico", alt: "O EMR é um sistema integrado, não um cursinho tradicional." },
    { word: "Decoreba", alt: "O método prioriza compreensão e aplicação, não memorização bruta." },
    { word: "Garantido", alt: "Mostrar resultados reais em vez de prometer certeza absoluta." },
  ],
  tones: [
    { left: "Formal", right: "Informal", pos: 35 },
    { left: "Sério", right: "Divertido", pos: 30 },
    { left: "Técnico", right: "Acessível", pos: 55 },
    { left: "Distante", right: "Próximo", pos: 60 },
    { left: "Arrogante", right: "Humilde", pos: 45 },
  ],
  tonesIntro: "O tom de voz do EMR é calibrado: mais formal que informal (é medicina), mais sério que divertido (é carreira), mas acessível e próximo para criar conexão real com o aluno.",
  voiceSummaryPrompt: "O EMR fala como um preceptor confiável: direto, claro e focado no resultado. Orienta sem criar dependência.",
  insight: {
    title: "Linguagem é território.",
    body: "Quando alunos do EMR falam 'a seta', 'diagnóstico inicial' e 'método', estão usando vocabulário proprietário que reforça pertencimento. Palavras Banidas como 'fácil' e 'hack' são proibidas porque contradizem o valor central: resultado vem de processo, não de atalho. O vocabulário cria uma fronteira clara entre quem é EMR e quem é 'mais um cursinho'.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 08b. Voz
// ---------------------------------------------------------------------------

export const VOZ = {
  intro: "Os traits do EMR são as dimensões permanentes da voz. Não mudam por contexto — o que muda é a dosagem. Um simulado pode ser mais Técnico e menos Próximo, mas nunca perde nenhum trait completamente.",
  traits: [
    { title: "Confiável", desc: "Metodologia baseada em evidência e resultados comprovados. O EMR não faz promessas que não pode provar com dados reais.", example: '"92% dos alunos que seguiram o plano completo foram aprovados. Os números falam."' },
    { title: "Direto", desc: "Comunicação clara, sem rodeios e focada no que importa. Respeita o tempo do estudante que já tem muito conteúdo para absorver.", example: '"Sua prioridade esta semana: Clínica Médica, módulos 3 a 5. Os demais temas podem esperar."' },
    { title: "Estruturado", desc: "Cada etapa do processo está mapeada e acessível. A organização da comunicação reflete a organização do método.", example: '"Fase 1: diagnóstico. Fase 2: plano personalizado. Fase 3: prática calibrada. Fase 4: aprovação."' },
    { title: "Presente", desc: "Acompanhamento constante e suporte quando o aluno precisa. A marca é gente falando com gente — próxima sem ser casual.", example: '"Notamos que você não fez o simulado desta semana. Quer ajustar o plano? Estamos aqui."' },
  ],
  insight: {
    title: "A tribo reconhece a marca pela voz antes de ver o logo.",
    body: "Quando um estudante lê um post e sabe que é do EMR antes de ver a marca, os traits estão funcionando. Confiável + Direto + Estruturado + Presente criam uma voz única no mercado de residência médica — onde a maioria dos concorrentes oscila entre motivacional vazio e técnico distante.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 09. Jornada
// ---------------------------------------------------------------------------

export const JORNADA = {
  intro: "A jornada do estudante EMR mapeia a transformação em 6 atos — do caos inicial à aprovação e além. Cada ato inclui uma citação real que prova que a jornada acontece de verdade.",
  acts: [
    { num: "I", title: "A Dúvida", desc: "Conteúdo espalhado, materiais de diversas fontes, sem clareza sobre o que priorizar. Cada dia parece insuficiente. O estudante estuda 12 horas e não sabe se está evoluindo.", quote: '"Estudava 12 horas por dia e não sabia se estava evoluindo."', author: "Lucas // Estudante 6o ano" },
    { num: "II", title: "O Método", desc: "O estudante encontra um sistema que organiza conteúdo por banca, especialidade e nível. O estudo ganha direção. A ansiedade diminui porque o caminho ficou visível.", quote: '"Quando tive um plano claro, a ansiedade diminuiu e o rendimento subiu."', author: "Marina // Recém-Formada" },
    { num: "III", title: "A Prática", desc: "Simulados calibrados mostram gaps reais. Revisão espaçada consolida o que importa. O progresso se torna visível e mensurável semana a semana.", quote: '"Os simulados me mostraram exatamente onde eu estava errando. Mudou tudo."', author: "Pedro // Residente R1" },
    { num: "IV", title: "A Confiança", desc: "O progresso consistente constrói confiança. O estudante para de duvidar do próprio preparo. Cada simulado é um diagnóstico que confirma a evolução.", quote: '"Não entrei na prova torcendo. Entrei preparado."', author: "Rafael // Aprovado Ortopedia" },
    { num: "V", title: "A Aprovação", desc: "A confiança vem do processo. A preparação vira resultado. A residência médica deixa de ser um sonho distante e se torna conquista real.", quote: '"A aprovação foi consequência. O método fez o trabalho pesado."', author: "Ana // Aprovada Dermatologia USP" },
    { num: "VI", title: "O Retorno", desc: "O aprovado completa o ciclo: compartilha a experiência, orienta novos estudantes, espalha o método. O movimento cresce porque quem passou ajuda quem está passando.", quote: '"A metodologia que me aprovou pode aprovar centenas de outros."', author: "Camila // Aprovada Oftalmologia" },
  ],
  insight: {
    title: "A jornada é o ciclo de vida do movimento.",
    body: "Os 6 atos mapeiam o ciclo completo do aluno EMR: chamar atenção (Dúvida e Método), construir confiança (Prática e Confiança), converter (Aprovação) e expandir (Retorno). O Ato VI é o motor: quando o aprovado inspira novos estudantes, o EMR cresce organicamente.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 10. Depoimentos
// ---------------------------------------------------------------------------

export const DEPOIMENTOS = {
  intro: "Proof Points do EMR combinam métricas de impacto com depoimentos reais de alunos. Números provam que o sistema funciona. Narrativas mostram a transformação humana por trás dos números.",
  stats: [
    { number: "92%", label: "Resultados Comprovados", desc: "Taxa de aprovação dos alunos na residência", accent: false },
    { number: "1a colocação", label: "Excelência", desc: "Camila R. — aprovada em Dermatologia na USP", accent: true },
    { number: "6 meses", label: "Transformação", desc: "De reprovado a aprovado em Cirurgia Geral", accent: false },
    { number: "+3.200", label: "Comunidade", desc: "Alunos aprovados desde 2020", accent: false },
  ],
  testimonialGroups: [
    {
      category: "Clareza de Método",
      items: [
        { quote: "Pela primeira vez eu sabia exatamente o que estudar e em que ordem. Parei de perder tempo.", author: "Marcos V." },
        { quote: "O cronograma personalizado mudou meu jogo. Antes eu estudava muito e rendia pouco.", author: "Ana Luísa S." },
      ],
    },
    {
      category: "Resultado na Prova",
      items: [
        { quote: "Aprovada em Pediatria na UNIFESP. Dois anos tentando, o método fez a diferença.", author: "Juliana M." },
        { quote: "Passei em Clínica Médica na Santa Casa. Sem o EMR, teria desistido.", author: "Rafael T." },
      ],
    },
    {
      category: "Evolução Consistente",
      items: [
        { quote: "Minha nota nos simulados subiu 35% em três meses. Cada semana eu via o progresso.", author: "Pedro H." },
        { quote: "A mentoria individual me mostrou onde eu estava errando. Ajuste fino que fez toda diferença.", author: "Fernanda K." },
      ],
    },
  ],
  insight: {
    title: "Depoimentos são histórias de vivência, a prova mais poderosa que existe.",
    body: "Os depoimentos do EMR estão organizados em três categorias que cobrem a jornada completa: Clareza (o momento em que o estudo ganhou direção), Resultado (a aprovação concreta) e Evolução (o progresso visível ao longo do tempo). Cada categoria prova um aspecto diferente da promessa da marca.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 12. Contrato
// ---------------------------------------------------------------------------

export const CONTRATO = {
  intro: "O Contrato do EMR é bilateral: o que a marca entrega e o que exige do aluno. Promessas sem exigências criam dependência. Exigências com entrega criam respeito, disciplina e resultado.",
  promises: [
    { bold: "Método comprovado:", text: "Conteúdo, simulados e acompanhamento organizados por especialidade e banca. Cada módulo existe para aproximar o aluno da aprovação." },
    { bold: "Clareza no caminho:", text: "Plano de estudo personalizado com marcos e metas claras. O aluno sabe exatamente onde está e para onde vai." },
    { bold: "Resultado mensurável:", text: "Simulados calibrados que mostram evolução real ao longo do tempo. Sem achismo, sem impressão subjetiva." },
    { bold: "Suporte contínuo:", text: "Mentoria e acompanhamento para manter o foco e ajustar a rota. Presença quando o aluno mais precisa." },
  ],
  demands: [
    { bold: "Dedicação:", text: "Seguir o plano de estudo com consistência e disciplina. Resultado é construído dia a dia." },
    { bold: "Prática:", text: "Resolver simulados e revisar erros de forma sistemática. Prática deliberada é inegociável." },
    { bold: "Confiança no processo:", text: "Respeitar o método antes de buscar atalhos. O sistema foi calibrado com dados de milhares de alunos." },
    { bold: "Autoavaliação:", text: "Usar os dados de desempenho para guiar decisões de estudo. O aluno é protagonista da própria evolução." },
  ],
  oathLines: [
    "Eu não preciso estudar mais. Eu preciso estudar com método.",
    "O caminho até a aprovação é um processo, não um acaso.",
    "Cada simulado é um diagnóstico. Cada revisão é um tratamento.",
    "O sistema me mostra onde estou e para onde ir.",
    "O EMR existe para transformar preparação em aprovação.",
  ],
  insight: {
    title: "O contrato é o rito de entrada.",
    body: "Quem aceita as promessas e as exigências do EMR se torna parte de uma comunidade de estudantes comprometidos. A declaração-juramento cristaliza a mentalidade: método supera volume, processo supera sorte. É o ponto em que o estudante deixa de ser público e passa a ser aluno EMR.",
  } satisfies InsightBlock,
}

// ---------------------------------------------------------------------------
// 13. Fundadores
// ---------------------------------------------------------------------------

export const FUNDADORES = {
  intro: "O EMR foi fundado em 2019 por Bruno Kosminsky, Heitor e Aline com uma missão clara: transformar a preparação para residência médica em um processo estruturado e acessível. A liderança reflete a essência da marca.",
  founder1: {
    initials: "BK",
    name: "BRUNO KOSMINSKY",
    role: "Founder & Medical Director",
    desc: "Define a metodologia, os padrões de qualidade e a direção pedagógica do EMR. Médico que passou pelo processo seletivo e entende na prática o que cada banca cobra. Sua experiência direta é o que garante autenticidade ao método.",
  },
  founder2: {
    initials: "ED",
    name: "EDUCATION LEAD",
    role: "Content Architecture",
    desc: "Organiza conteúdo por banca, especialidade e nível de complexidade para maximizar aprovação. Garante que cada módulo esteja calibrado com dados reais de provas anteriores. A precisão na curadoria é o que diferencia o EMR de conteúdo genérico.",
  },
  dynamicDesc: "Uma frente garante a metodologia e o acompanhamento. A outra garante o conteúdo estruturado e atualizado. Juntas, elas transformam preparação em resultado. Método sem conteúdo é teoria. Conteúdo sem método é volume. A complementaridade define a potência do EMR.",
  dynamicFormula: "METHOD + CONTENT = APPROVAL",
  insight: {
    title: "O líder é a face humana do movimento.",
    body: "Bruno Kosminsky traz autenticidade porque viveu a jornada que seus alunos estão vivendo. Essa experiência direta — ter sentado na mesma cadeira, enfrentado as mesmas bancas — é o que gera confiança real. A tribo segue porque o líder não está fabricando uma persona: ele é o preceptor que já trilhou o caminho.",
  } satisfies InsightBlock,
}

export const VISUAL = {
  headings: {
    symbols: "Símbolos",
    palette: "Paleta de Cores",
    typography: "Tipografia",
  },
  symbols: STARTER_VISUAL_SYMBOLS,
  symbolFlow: STARTER_SYMBOL_FLOW,
  colorGroups: STARTER_VISUAL_COLOR_GROUPS,
  typography: {
    displayFamily: STARTER_TYPOGRAPHY.display.family,
    sansFamily: STARTER_TYPOGRAPHY.sans.family,
    monoFamily: STARTER_TYPOGRAPHY.mono.family,
    headline: STARTER_VISUAL_TYPOGRAPHY_EXAMPLES.headline,
    body: STARTER_VISUAL_TYPOGRAPHY_EXAMPLES.body,
    command: STARTER_VISUAL_TYPOGRAPHY_EXAMPLES.command,
  },
}

// ---------------------------------------------------------------------------
// Page-level content (ticker, footer)
// ---------------------------------------------------------------------------

export const PAGE_CONTENT = {
  sidebarGroups: [
    {
      label: "Fundamentos",
      items: [
        { id: "manifesto", label: "Manifesto", num: "01" },
        { id: "proposito", label: "Propósito", num: "02" },
        { id: "valores", label: "Valores", num: "02b" },
        { id: "arquetipo", label: "Arquétipo", num: "03" },
      ],
    },
    {
      label: "Estratégia",
      items: [
        { id: "posicionamento", label: "Posicionamento", num: "04" },
        { id: "contraste", label: "Contraste", num: "04b" },
        { id: "brandscript", label: "BrandScript", num: "05" },
        { id: "truelines", label: "Truelines", num: "06" },
      ],
    },
    {
      label: "Identidade Verbal",
      items: [
        { id: "naming", label: "Naming", num: "07" },
        { id: "vocabulario", label: "Vocabulário", num: "08" },
        { id: "voz", label: "Traits da Voz", num: "08b" },
      ],
    },
    {
      label: "Jornada & Prova",
      items: [
        { id: "jornada", label: "Jornada do Herói", num: "09" },
        { id: "depoimentos", label: "Depoimentos", num: "10" },
      ],
    },
    {
      label: "Identidade Visual",
      items: [{ id: "visual", label: "Marcas & Cores", num: "11" }],
    },
    {
      label: "Compromisso",
      items: [
        { id: "contrato", label: "Contrato da Marca", num: "12" },
        { id: "fundadores", label: "Os Fundadores", num: "13" },
      ],
    },
  ] satisfies SidebarGroup[],
  headerBanner: {
    navCenter: "BRANDBOOK ESTRATEGICO",
    eyebrow: "THE MASTER DOCUMENT.",
    footerLeft: "Section 00",
    footerCenter: "Identity System",
    footerRight: "2026",
  },
  tickerItems: [
    "MANIFESTO DEFINE A CRENÇA",
    "PROPÓSITO DEFINE A MISSÃO",
    "ARQUÉTIPO DEFINE A PERSONALIDADE",
    "POSICIONAMENTO DEFINE O TERRITÓRIO",
    "VOZ DEFINE COMO VOCÊ FALA",
  ],
  tickerSpeed: 20,
  footerTagline: "Marcas que sabem quem são, constroem movimentos.",
  headerSubtitle: "O DOCUMENTO ESTRATÉGICO QUE DEFINE QUEM A MARCA É, O QUE DEFENDE E COMO SE EXPRESSA.",
}
