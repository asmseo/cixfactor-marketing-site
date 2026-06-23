export type Lang = 'pt' | 'en'

export interface MetricItem { v: string; l: string; s: string }
export interface FeatureItem { tag: string; title: string; body: string }
export interface PersonaItem { who: string; pain: string; how: string }
export interface DemoStep { n: string; t: string; b: string }
export interface TestimonialItem { quote: string; name: string; role: string }
export interface PlanItem { name: string; price: string; per: string; desc: string; cta: string; features: string[]; excludes?: string[]; highlight?: boolean }
export interface FaqItem { q: string; a: string }
export interface FooterCol { t: string; l: string[] }
export interface EconCard { k: string; t: string; b: string }
export interface EconCol { label: string; items: string[] }

export interface Copy {
  nav: { product: string; modules: string; pricing: string; customers: string; docs: string; login: string; cta: string }
  hero: { eyebrow: string; titleA: string[]; titleB: string[]; subA: string; subB: string; ctaPrimary: string; ctaSecondary: string; socialProof: string }
  metrics: MetricItem[]
  economics: {
    eyebrow: string
    title: string
    sub: string
    equation: { a: string; b: string; c: string }
    before: EconCol
    after: EconCol
    cards: EconCard[]
    kicker: string
  }
  features: { eyebrow: string; title: string; sub: string; items: FeatureItem[] }
  multiclient: { eyebrow: string; title: string; sub: string; bullets: string[] }
  personas: { eyebrow: string; title: string; items: PersonaItem[] }
  demo: { eyebrow: string; title: string; sub: string; steps: DemoStep[] }
  testimonials: { eyebrow: string; title: string; items: TestimonialItem[] }
  pricing: { eyebrow: string; title: string; sub: string; plans: PlanItem[] }
  faq: { eyebrow: string; title: string; items: FaqItem[] }
  cta: { title: string; sub: string; ctaPrimary: string; ctaSecondary: string }
  footer: { tag: string; cols: FooterCol[]; copyright: string }
}

const COPY: Record<Lang, Copy> = {
  pt: {
    nav: {
      product: "Produto",
      modules: "Módulos",
      pricing: "Planos",
      customers: "Casos",
      docs: "Docs",
      login: "Entrar",
      cta: "Começar agora",
    },
    hero: {
      eyebrow: "Previsão e prevenção de churn para agências",
      titleA: ["Cada cliente perdido", "custa dois novos", "só para empatar."],
      titleB: ["Evite o churn.", "Cresça por expansão,", "não por reposição."],
      subA: "Uma visão high-level de toda a carteira: mood, saúde, tarefas em dia, volume e NSM por cliente. Veja o risco se formando antes de virar e-mail de cancelamento.",
      subB: "Cada churn obriga vendas a fechar dois clientes só para crescer — um repõe o buraco, outro avança. O CixFactor lê mood, saúde, custo de saída e atingimento de meta de cada conta, e te avisa semanas antes da conta esfriar.",
      ctaPrimary: "Começar agora",
      ctaSecondary: "Ver demo de 2 min",
      socialProof: "Protegendo carteiras de agências em LATAM",
    },
    metrics: [
      { v: "0",       l: "cancelamentos de surpresa",  s: "o alerta chega semanas antes" },
      { v: "1 tela",  l: "lê a carteira inteira",      s: "mood · saúde · NSM · volume" },
      { v: "$",       l: "switching cost por cliente",  s: "contexto acumulado que retém" },
      { v: "semanas", l: "antes do risco virar churn",  s: "previsão ativa, não reativa" },
    ],
    economics: {
      eyebrow: "A matemática do churn",
      title: "Churn não é perda de receita. É perda de crescimento.",
      sub: "Todo cliente que sai obriga vendas a fechar dois para a agência crescer: um repõe o buraco, outro avança. Enquanto o churn corre solto, seu time comercial vira um time de reposição — e o crescimento estaciona com todo mundo ocupado.",
      equation: { a: "1 churn", b: "2 vendas novas", c: "só 1 vira crescimento" },
      before: {
        label: "Sem visibilidade",
        items: [
          "Churn descoberto no e-mail de cancelamento",
          "Vendas corre atrás de repor o que saiu",
          "Expansão (upsell, indicação) fica pra depois",
          "Crescimento estaciona, esforço não",
        ],
      },
      after: {
        label: "Com CixFactor",
        items: [
          "Risco de churn visível semanas antes",
          "Conta em risco salva com uma conversa na hora certa",
          "Vendas livre para expandir, não tapar buraco",
          "Base protegida, crescimento compõe",
        ],
      },
      cards: [
        { k: "01", t: "O buraco que vendas não vê", b: "Um retainer perdido não some sozinho — ele consome o próximo fechamento. O time comemora a venda nova que, na real, só empatou o mês." },
        { k: "02", t: "Expansão vira reposição", b: "Quando metade do esforço comercial vai repor carteira, upsell, novos serviços e indicação ficam para depois. O time corre, mas o crescimento não anda." },
        { k: "03", t: "Prever custa menos que repor", b: "Reter uma conta em risco custa uma conversa na hora certa. Repor custa um ciclo de vendas inteiro. O CixFactor te dá a hora certa." },
      ],
      kicker: "Pare de repor. Libere o time de vendas para expandir.",
    },
    features: {
      eyebrow: "Módulos",
      title: "Tudo que você precisa para ver o churn chegando.",
      sub: "Doze módulos, um contexto por cliente. A leitura da carteira que transforma reposição em expansão — sem tabs perdidas, sem planilha paralela.",
      items: [
        { tag: "Portfolio", title: "Portfólio cross-client", body: "Mood, saúde, NSM, volume e tarefas de todos os clientes em uma tela. O risco aparece como padrão, não como surpresa. Filtre por semana, mês, quarter ou desde o início do contrato." },
        { tag: "Health", title: "Client Health Score", body: "Score 0–100 de check-ins, tarefas atrasadas, NSM e atividade. O sinal de churn acende semanas antes do cliente cogitar sair." },
        { tag: "Retention", title: "Valor de retenção & custo de saída", body: "Veja o valor agregado de cada conta e o quanto o cliente perderia ao sair. Contexto, NSMs e roadmap acumulados viram switching cost mensurável." },
        { tag: "Scoring", title: "Iniciativas com score automático", body: "Cada ideia recebe Cix Score, recomendação (Keep/Cut/Park/Kill) e SWOT por IA. Priorização defensável, sem achismo." },
        { tag: "Roadmap", title: "Roadmap por pilar estratégico", body: "Iniciativas aprovadas organizadas por quarter e pilar. Capacity ribbon avisa quando um período está sobrecarregado." },
        { tag: "NSM", title: "North Star Metrics", body: "Defina a métrica-norte de cada cliente, registre medições e acompanhe a tendência contra o target. Meta longe do alvo é sinal de risco." },
        { tag: "Check-ins", title: "Weekly Check-ins", body: "Mood, wins, blockers e foco da semana. Sparkline de humor ao longo do tempo, por cliente — o primeiro sintoma de churn." },
        { tag: "Sync", title: "Integração Basecamp 3", body: "OAuth, importação de projetos como clientes, sync de todolists. Volume e tarefas em dia alimentam o health automaticamente." },
        { tag: "Knowledge", title: "Knowledge Base por cliente", body: "Centralize o contexto de cada cliente — empresa, metas e documentos — num lugar só, à mão da equipe." },
        { tag: "Team", title: "Time da agência", body: "Convide gestores, analistas e estrategistas. Cada pessoa vê apenas as contas que opera. Workspace 100% interno." },
        { tag: "Follow-up", title: "Follow-up automático em tasks atrasadas", body: "Um agente interno monitora tarefas vencidas e dispara follow-ups para o responsável sem o cliente saber. Zero tarefa esquecida, zero janela de insatisfação." },
        { tag: "Fireflies", title: "Integração Fireflies.ai", body: "Conecte suas calls: o CXF lê a transcrição, extrai sentiment score da reunião e alimenta o health score automaticamente. Nenhuma percepção de reunião fica presa na cabeça de quem esteve lá." },
      ],
    },
    multiclient: {
      eyebrow: "Visão da carteira",
      title: "Uma tela. A carteira inteira. O risco visível.",
      sub: "Alterne de cliente no topo e todo o workspace acompanha. Em modo Agência, você lê mood, saúde, NSM e volume de toda a carteira de uma vez — e enxerga exatamente onde o churn está se formando.",
      bullets: [
        "Portfolio em modo Agência ou drill-down por cliente",
        "Health badge automático: Saudável / Atenção / Em risco",
        "Mood, NSM, volume e tarefas em dia, lado a lado",
        "Valor de retenção e custo de saída por conta",
      ],
    },
    personas: {
      eyebrow: "Para quem",
      title: "Construído para quem cresce protegendo a base.",
      items: [
        { who: "Account Manager", pain: "\"Qual conta vai esfriar primeiro?\"", how: "Mood, health score e tarefas atrasadas em uma tela. Você age na conta certa antes de o cliente decidir sair." },
        { who: "Head de Vendas", pain: "\"Quanto da minha meta é só repor churn?\"", how: "Com a base protegida, o pipeline volta a ser expansão: upsell, novos serviços e indicação — em vez de correr atrás do que saiu." },
        { who: "Estrategista", pain: "\"Esse roadmap faz sentido pro cliente?\"", how: "Histórico do cliente + scoring automático de iniciativas. Decisões ancoradas no contexto registrado — não no último achismo de reunião." },
        { who: "Founder da agência", pain: "\"Como cresço sem virar refém da reposição?\"", how: "Quanto mais contexto, NSM e roadmap o cliente acumula no CXF, maior o custo de sair. A base segura sozinha, e vendas foca em crescer." },
      ],
    },
    demo: {
      eyebrow: "Demo",
      title: "Veja em 90 segundos.",
      sub: "Da visão da agência ao health do cliente — como ler a carteira inteira e pegar o risco antes que ele vire reposição.",
      steps: [
        { n: "01", t: "Visão da agência", b: "Carteira, risco e switching cost em uma tela." },
        { n: "02", t: "Visão geral do cliente", b: "Saúde, NSM, mood e alertas." },
        { n: "03", t: "Saúde do cliente", b: "Score composto e breakdown de sinais." },
        { n: "04", t: "Iniciativas com score", b: "CIX Score, risco e recomendação de IA." },
      ],
    },
    testimonials: {
      eyebrow: "Quem usa",
      title: "Agências que voltaram a crescer por expansão.",
      items: [
        { quote: "O churn caiu de 18% para 9% em três meses. O health score nos avisou de duas contas antes de qualquer sinal — e vendas parou de correr atrás de reposição.", name: "Marina A.", role: "Head of Accounts, Agency 1" },
        { quote: "Substituiu Notion + Linear + planilha de NSM + chat solto no Slack. Meu time discute o que importa antes de a conta esfriar, não depois.", name: "Rafael T.", role: "Founder, Agency 2" },
        { quote: "Os scores e recomendações ancoram a discussão em dado, não em achismo. As reuniões de roadmap encurtaram pela metade e o cliente sente o valor.", name: "Carla Y.", role: "Strategy Director, Agency 3" },
      ],
    },
    pricing: {
      eyebrow: "Planos",
      title: "Preços por workspace, sem cobrar por cliente.",
      sub: "Assinatura direta, sem trial. A conta sobe com a carteira — não com o churn.",
      plans: [
        { name: "Solo", price: "$99", per: "/ mês", desc: "Para o estrategista solo ou agência boutique.", cta: "Assinar Solo", features: ["3 clientes", "2 seats", "Scoring manual de iniciativas", "NSM + check-ins semanais", "Sync Basecamp 3", "Login Google"], excludes: ["IA scoring + SWOT", "Knowledge base por cliente", "Health Score composto"] },
        { name: "Studio", price: "$279", per: "/ mês", desc: "O tier-âncora para agências em crescimento.", cta: "Assinar Studio", highlight: true, features: ["12 clientes", "8 seats", "IA scoring + SWOT", "Knowledge base por cliente", "Health Score composto", "Roadmap por pilar + alerta de sobrecarga", "Finance tracking completo", "Suporte por chat"] },
        { name: "Agency", price: "$599", per: "/ mês", desc: "Operações com carteira grande e múltiplos times.", cta: "Assinar Agency", features: ["30 clientes", "20 seats", "Tudo do Studio", "Permissões granulares por cliente", "Audit log", "Onboarding 1:1", "Voto no roadmap de integrações", "Suporte prioritário"] },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Antes de você perguntar.",
      items: [
        { q: "Como o CixFactor prevê churn?", a: "Ele combina os sinais que antecedem o cancelamento — queda de mood nos check-ins, tarefas atrasadas, NSM longe do target e queda de atividade — num health score 0–100 por cliente. Quando a conta começa a esfriar, você vê semanas antes, na conta certa." },
        { q: "Substitui Basecamp / ClickUp / Notion?", a: "Não substitui execução de tarefa — sincroniza com Basecamp 3 via OAuth. Substitui o que está acima da tarefa: portfólio, health, scoring, NSM, valor de retenção e IA contextual." },
        { q: "O que é o valor de retenção / custo de saída?", a: "É o quanto o cliente perderia ao trocar de agência. Quanto mais contexto, NSMs, check-ins e roadmap a conta acumula no CXF, maior o switching cost — cognitivo, não contratual. Exatamente o que retém." },
        { q: "O cliente final tem acesso?", a: "Não. O CixFactor é um workspace interno da agência. Health score, scoring e capacity são ferramentas operacionais suas — não relatórios para o cliente." },
        { q: "Quais integrações já existem?", a: "Basecamp 3 e Fireflies.ai já estão ativas. Trello e Asana em produção. Mais integrações no roadmap — fale com a gente sobre prioridades." },
        { q: "Como funciona a assinatura?", a: "Assinatura direta mensal, sem trial: você escolhe Solo, Studio ou Agency e já entra com tudo do plano. Sem permanência — cancele quando quiser. Onboarding em ~20 minutos." },
      ],
    },
    cta: {
      title: "Pare de descobrir o churn no e-mail de cancelamento.",
      sub: "Proteja a base e devolva seu time de vendas para a expansão. Assinatura direta, onboarding em 20 minutos.",
      ctaPrimary: "Começar agora",
      ctaSecondary: "Agendar demo",
    },
    footer: {
      tag: "Previsão e prevenção de churn para agências.",
      cols: [
        { t: "Empresa", l: ["Sobre", "Contato", "Blog"] },
      ],
      copyright: "© 2026 CixFactor. Todos os direitos reservados.",
    },
  },
  en: {
    nav: {
      product: "Product",
      modules: "Modules",
      pricing: "Pricing",
      customers: "Customers",
      docs: "Docs",
      login: "Sign in",
      cta: "Get started",
    },
    hero: {
      eyebrow: "Churn prediction & prevention for agencies",
      titleA: ["Every client you lose", "costs two new ones", "just to break even."],
      titleB: ["Avoid churn.", "Grow by expansion,", "not replacement."],
      subA: "A high-level view of the whole book: mood, health, tasks on track, volume and NSM per client. See risk forming before it becomes a cancellation email.",
      subB: "Every churn forces sales to close two clients just to grow — one replaces the hole, one moves forward. CixFactor reads each account's mood, health, switching cost and goal attainment, and warns you weeks before it goes cold.",
      ctaPrimary: "Get started",
      ctaSecondary: "Watch 2-min demo",
      socialProof: "Protecting agency books across LATAM",
    },
    metrics: [
      { v: "0",        l: "surprise cancellations",        s: "the alert comes weeks ahead" },
      { v: "1 screen", l: "reads the whole book",          s: "mood · health · NSM · volume" },
      { v: "auto",     l: "follow-up on overdue tasks",    s: "internal agent · client never sees it" },
      { v: "🎙",      l: "sentiment score per call",       s: "Fireflies · auto transcription" },
    ],
    economics: {
      eyebrow: "The math of churn",
      title: "Churn isn't lost revenue. It's lost growth.",
      sub: "Every client who leaves forces sales to close two for the agency to grow: one replaces the hole, one moves forward. While churn runs loose, your sales team turns into a replacement team — and growth stalls with everyone busy.",
      equation: { a: "1 churn", b: "2 new deals", c: "only 1 is real growth" },
      before: {
        label: "Without visibility",
        items: [
          "Churn discovered in the cancellation email",
          "Sales chases to replace what left",
          "Expansion (upsell, referrals) waits",
          "Growth stalls, effort doesn't",
        ],
      },
      after: {
        label: "With CixFactor",
        items: [
          "Churn risk visible weeks ahead",
          "At-risk account saved with a timely conversation",
          "Sales free to expand, not patch holes",
          "Base protected, growth compounds",
        ],
      },
      cards: [
        { k: "01", t: "The hole sales can't see", b: "A lost retainer doesn't vanish on its own — it eats the next deal. The team celebrates a new win that, in reality, only broke even for the month." },
        { k: "02", t: "Expansion becomes replacement", b: "When half the commercial effort goes to replacing the book, upsell, new services and referrals wait. The team runs, but growth stays put." },
        { k: "03", t: "Predicting costs less than replacing", b: "Keeping an at-risk account costs one timely conversation. Replacing it costs a full sales cycle. CixFactor gives you the right moment." },
      ],
      kicker: "Stop replacing. Free your sales team to expand.",
    },
    features: {
      eyebrow: "Modules",
      title: "Everything you need to see churn coming.",
      sub: "Twelve integrated modules, one shared client context. The read on your book that turns replacement into expansion — no lost tabs, no parallel spreadsheet.",
      items: [
        { tag: "Portfolio", title: "Cross-client portfolio", body: "Mood, health, NSMs, volume and tasks for every client on one screen. Risk shows up as a pattern, not a surprise. Filter by week, month, quarter or since contract start." },
        { tag: "Health", title: "Client Health Score", body: "0–100 score from check-ins, overdue tasks, NSM and activity. The churn signal lights up weeks before the client even considers leaving." },
        { tag: "Retention", title: "Retention value & switching cost", body: "See each account's aggregate value and how much a client would lose by leaving. Accumulated context, NSMs and roadmap become measurable switching cost." },
        { tag: "Scoring", title: "Auto-scored initiatives", body: "Every idea gets a Cix Score, recommendation (Keep/Cut/Park/Kill) and AI-generated SWOT. Defensible prioritization, no gut calls." },
        { tag: "Roadmap", title: "Roadmap by strategic pillar", body: "Approved initiatives organized by quarter and pillar. A capacity ribbon flags overloaded periods." },
        { tag: "NSM", title: "North Star Metrics", body: "Define each client's north-star, log measurements, track the trend against the target line. A metric far from target is a risk signal." },
        { tag: "Check-ins", title: "Weekly Check-ins", body: "Mood, wins, blockers, next-week focus. Mood sparkline over time, per client — the first symptom of churn." },
        { tag: "Sync", title: "Basecamp 3 integration", body: "OAuth, projects-as-clients import, todolist sync. Volume and tasks-on-track feed the health score automatically." },
        { tag: "Knowledge", title: "Knowledge Base per client", body: "Keep each client's context — company, goals and documents — in one place, at the team's fingertips." },
        { tag: "Team", title: "Agency team", body: "Invite managers, analysts and strategists. Each person sees only the accounts they operate. 100% internal workspace." },
        { tag: "Follow-up", title: "Auto follow-up on overdue tasks", body: "An internal agent monitors overdue tasks and fires follow-ups to the responsible party — invisible to the client. Zero forgotten tasks, zero satisfaction gaps." },
        { tag: "Fireflies", title: "Fireflies.ai integration", body: "Connect your calls: CXF reads the transcript, extracts meeting sentiment score and automatically feeds the health score. No call perception stays locked in whoever attended the meeting." },
      ],
    },
    multiclient: {
      eyebrow: "Book overview",
      title: "One screen. The whole book. Risk in plain sight.",
      sub: "Switch client at the top and the whole workspace follows. In Agency mode you read mood, health, NSM and volume across the entire book at once — and see exactly where churn is forming.",
      bullets: [
        "Consolidated portfolio in Agency mode or drill-down per client",
        "Auto health badge: Healthy / Attention / At Risk",
        "Mood, NSM, volume and tasks-on-track, side by side",
        "Retention value and switching cost per account",
      ],
    },
    personas: {
      eyebrow: "Built for",
      title: "Made for teams that grow by protecting the base.",
      items: [
        { who: "Account Manager", pain: "\"Which account goes cold first?\"", how: "Mood, health score and overdue tasks on one screen. You act on the right account before the client decides to leave." },
        { who: "Head of Sales", pain: "\"How much of my quota is just replacing churn?\"", how: "With the base protected, the pipeline goes back to expansion: upsell, new services and referrals — instead of chasing what left." },
        { who: "Strategist", pain: "\"Does this roadmap fit the client?\"", how: "Client history + auto-scored initiatives. Decisions anchored to recorded context — not the last meeting's gut call." },
        { who: "Agency founder", pain: "\"How do I grow without being hostage to replacement?\"", how: "The more context, NSMs and roadmap a client accumulates in CXF, the higher the cost of leaving. The base holds itself, and sales focuses on growth." },
      ],
    },
    demo: {
      eyebrow: "Demo",
      title: "See it in 90 seconds.",
      sub: "From agency view to client health — how to read the whole book and catch risk before it becomes replacement.",
      steps: [
        { n: "01", t: "Agency view", b: "Book, risk and switching cost in one screen." },
        { n: "02", t: "Client overview", b: "Health, NSM, mood and alerts." },
        { n: "03", t: "Client health", b: "Composite score and signal breakdown." },
        { n: "04", t: "Scored initiatives", b: "CIX Score, risk and AI recommendation." },
      ],
    },
    testimonials: {
      eyebrow: "Customers",
      title: "Agencies that got back to growing by expansion.",
      items: [
        { quote: "Churn dropped from 18% to 9% in three months. The health score warned us about two accounts before any sign — and sales stopped chasing replacements.", name: "Marina A.", role: "Head of Accounts, Agency 1" },
        { quote: "Replaced Notion + Linear + an NSM spreadsheet + scattered Slack threads. The team discusses what matters before the account goes cold, not after.", name: "Rafael T.", role: "Founder, Agency 2" },
        { quote: "Initiative scoring and recommendations anchor the conversation in data, not gut. Roadmap meetings got cut in half and clients feel the value.", name: "Carla Y.", role: "Strategy Director, Agency 3" },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Per-workspace pricing. We don't charge per client.",
      sub: "Direct subscription, no trial. The bill scales with the book — not with churn.",
      plans: [
        { name: "Solo", price: "$99", per: "/ month", desc: "For the solo strategist or boutique agency.", cta: "Get Solo", features: ["3 clients", "2 seats", "Manual initiative scoring", "NSM + weekly check-ins", "Basecamp 3 sync", "Google login"], excludes: ["AI scoring + SWOT", "Per-client knowledge base", "Composite Health Score"] },
        { name: "Studio", price: "$279", per: "/ month", desc: "The anchor tier for growing agencies.", cta: "Get Studio", highlight: true, features: ["12 clients", "8 seats", "AI scoring + SWOT", "Per-client knowledge base", "Composite Health Score", "Roadmap by pillar + overload alerts", "Full finance tracking", "Chat support"] },
        { name: "Agency", price: "$599", per: "/ month", desc: "For large books and multiple teams.", cta: "Get Agency", features: ["30 clients", "20 seats", "Everything in Studio", "Granular per-client permissions", "Audit log", "1:1 onboarding", "Vote on the integrations roadmap", "Priority support"] },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before you ask.",
      items: [
        { q: "How does CixFactor predict churn?", a: "It combines the signals that precede a cancellation — mood dropping in check-ins, overdue tasks, NSM far from target and falling activity — into a 0–100 health score per client. When an account starts going cold, you see it weeks ahead, on the right account." },
        { q: "Does it replace Basecamp / ClickUp / Notion?", a: "It doesn't replace task execution — it syncs with Basecamp 3 via OAuth. It replaces what sits above the task: portfolio, health, scoring, NSM, retention value and contextual AI." },
        { q: "What is retention value / switching cost?", a: "It's how much a client would lose by switching agencies. The more context, NSMs, check-ins and roadmap the account accumulates in CXF, the higher the switching cost — cognitive, not contractual. Exactly what retains." },
        { q: "Does the end client get access?", a: "No. CixFactor is an internal agency workspace. Health scores, scoring and capacity are operational tools for you — not client-facing reports." },
        { q: "What integrations exist today?", a: "Basecamp 3 and Fireflies.ai are live. Trello and Asana coming to production next. More integrations on the roadmap — talk to us about priorities." },
        { q: "How does the subscription work?", a: "Direct monthly subscription, no trial: pick Solo, Studio or Agency and you're in with the full plan. No lock-in — cancel anytime. Onboarding in ~20 minutes." },
      ],
    },
    cta: {
      title: "Stop discovering churn in the cancellation email.",
      sub: "Protect the base and give your sales team back to expansion. Direct subscription, onboarded in 20 minutes.",
      ctaPrimary: "Start now",
      ctaSecondary: "Book a demo",
    },
    footer: {
      tag: "Churn prediction & prevention for agencies.",
      cols: [
        { t: "Company", l: ["About", "Contact", "Blog"] },
      ],
      copyright: "© 2026 CixFactor. All rights reserved.",
    },
  },
}

export default COPY
