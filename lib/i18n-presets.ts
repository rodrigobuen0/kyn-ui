import type { KynLocale } from "@/components/locale-provider";

export interface LocaleStrings {
  // Site UI
  soundOn: string;
  soundOff: string;
  lightMode: string;
  darkMode: string;
  heroTitle: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  browseComponents: string;
  copyLabel: string;
  copiedLabel: string;
  componentsBadge: string;
  springPhysics: string;
  darkAndLight: string;
  mitLicense: string;
  aiReady: string;
  copyPrompt: string;
  allTab: string;
  interactiveTab: string;
  primitivesTab: string;
  interactiveSection: string;
  primitivesSection: string;
  searchPlaceholder: string;
  noMatchPrefix: string;
  clearSearch: string;
  inspect: string;
  backToGallery: string;
  interactiveDemo: string;
  installation: string;
  usage: string;
  copyUsage: string;
  viewSource: string;
  copySource: string;
  propsHeading: string;
  propCol: string;
  typeCol: string;
  defaultCol: string;
  descCol: string;
  // Dedicated component previews
  ringTitle: string;
  ringModes: { "3d": string; flat: string };
  ringLabels: [string, string, string, string];
  sliderTitle: string;
  cardLabel: string;
  cardSerial: string;
  cardHolder: string;
  heatmapTitle: string;
  heatmapUnit: string;
  lineTitle: string;
  holdTitle: string;
  holdSubtitle: string;
  holdLabel: string;
  holdHolding: string;
  holdConfirmed: string;
  agentTitle: string;
  agentRun: string;
  agentRunning: string;
  agentRepeat: string;
  agentSteps: [string, string, string, string];
  barsTitle: string;
  barsSub: string;
  gaugeTitle: string;
  gaugeReplay: string;
  switchTitle: string;
  otpTitle: string;
  otpHint: string;
  magnetLabel: string;
  rankTitle: string;
  tabsLabels: [string, string, string];
  dockLabels: [string, string, string, string, string];
  confettiLabel: string;
  timelineTitle: string;
  reorderTitle: string;
  revealTitle: string;
  revealDesc: string;
  contextPrompt: string;
  accordionFirst: string;
  carouselFirst: string;
  // Previously translated
  funnelTitle: string;
  funnelOverall: string;
  funnelLost: string;
  funnelRetained: string;
  calendarWeekdays: string[];
  calendarStart: string;
  calendarEnd: string;
  commandTrigger: string;
  commandPlaceholder: string;
  commandSelected: string;
  toastEmpty: string;
  statusIdle: string;
  statusLoading: string;
  statusSuccess: string;
  statusError: string;
  uploadLabel: string;
  uploadHint: string;
  slideLabel: string;
  slideConfirmed: string;
  modalTrigger: string;
  modalTitle: string;
  modalDesc: string;
  modalClose: string;
  drawerTrigger: string;
  drawerTitle: string;
  approvalEyebrow: string;
  approvalTitle: string;
  approvalDesc: string;
  approvalApprove: string;
  approvalReject: string;
  diffAccept: string;
  diffReject: string;
  aiTitle: string;
  aiIdle: string;
  aiThinking: string;
  aiGenerate: string;
  aiText: string;
  wizardBack: string;
  wizardNext: string;
  wizardFinish: string;
  pwTitle: string;
  pwPlaceholder: string;
  pwShow: string;
  pwHide: string;
  pwEmpty: string;
  pwWeak: string;
  pwFair: string;
  pwGood: string;
  pwStrong: string;
  pwMinLen: string;
  pwUpper: string;
  pwNum: string;
  pwSym: string;
  ctxTitle: string;
  ctxRemaining: string;
  compareBefore: string;
  compareAfter: string;
  compareBeforeBox: string;
  compareAfterBox: string;
  voiceIdle: string;
  voiceListening: string;
  tooltips: Array<{ label: string; tooltip: string }>;
  contextItems: [string, string, string];
  accordionItems: Array<{ title: string; content: string }>;
  skeletonReadyTitle: string;
  skeletonReadyDesc: string;
  skeletonLoadBtn: string;
  skeletonResetBtn: string;
  toastAddBtn: string;
  toastNewTitle: string;
  toastNewDesc: string;
  initialToasts: Array<{ title: string; description: string }>;
  drawerBody: string;
  wizardSteps: Array<{ title: string; content: string }>;
  carouselItems: Array<{ title: string; subtitle: string }>;
  notifications: Array<{ title: string; description: string; time: string }>;
  chatWelcome: string;
  chatReply: string;
  buttonLabels: [string, string, string, string];
  inputLabel: string;
  inputHint: string;
  checkboxLabel: string;
  checkboxDesc: string;
  badgeLabels: [string, string, string, string, string];
  cardDemoTitle: string;
  cardDemoBadge: string;
  cardDemoDesc: string;
  rankShuffle: string;
  tabContents: [string, string, string];
  textareaLabel: string;
  textareaPlaceholder: string;
  selectLabel: string;
  selectOptions: [string, string, string];
  radioOptions: Array<{ label: string; description: string }>;
  dividerLabel: string;
  otpVerified: string;
  otpWrong: string;
  timelineItems: Array<{ title: string; summary: string; details: string }>;
  reorderItems: [string, string, string];
  glowItems: Array<{ title: string; description: string }>;
  funnelStages: [string, string, string, string];
  commands: [string, string, string, string];
  metricTitle: string;
  metricSubtitle: string;
  qtyLabel: string;
  scramblePhrase: string;
}

export const LOCALE_STRINGS: Record<KynLocale, LocaleStrings> = {
  en: {
    soundOn: "Sound on",
    soundOff: "Sound off",
    lightMode: "Light",
    darkMode: "Dark",
    heroTitle: "Interactive UI components built to feel alive.",
    heroTitleStart: "Interactive UI components built ",
    heroTitleAccent: "to feel alive.",
    heroSubtitle:
      "Open-source React, TypeScript, and Motion library. Mouse, touch, and keyboard ready, reduced-motion aware, with optional Web Audio feedback.",
    browseComponents: "Browse components",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    componentsBadge: "Components",
    springPhysics: "Spring Physics",
    darkAndLight: "Dark & Light",
    mitLicense: "MIT License",
    aiReady: "AI Ready",
    copyPrompt: "Copy prompt",
    allTab: "All",
    interactiveTab: "Interactive",
    primitivesTab: "Primitives",
    interactiveSection: "Interactive",
    primitivesSection: "Core Primitives",
    searchPlaceholder: "Search components...",
    noMatchPrefix: "No components match",
    clearSearch: "Clear search",
    inspect: "Inspect",
    backToGallery: "Back to gallery",
    interactiveDemo: "Interactive Demo",
    installation: "Installation",
    usage: "Usage",
    copyUsage: "Copy usage",
    viewSource: "View component source",
    copySource: "Copy source",
    propsHeading: "Props",
    propCol: "Prop",
    typeCol: "Type",
    defaultCol: "Default",
    descCol: "Description",
    ringTitle: "Weekly time",
    ringModes: { "3d": "3D", flat: "Flat" },
    ringLabels: ["Build", "Meetings", "Study", "Break"],
    sliderTitle: "Intensity",
    cardLabel: "Creator pass",
    cardSerial: "NO. 0001",
    cardHolder: "Your name here",
    heatmapTitle: "Activity",
    heatmapUnit: "commits",
    lineTitle: "Weekly visits",
    holdTitle: "Delete project",
    holdSubtitle: "Hold the button to confirm.",
    holdLabel: "Hold to delete",
    holdHolding: "Keep holding...",
    holdConfirmed: "Deleted (demo)",
    agentTitle: "Agent",
    agentRun: "Run",
    agentRunning: "Running",
    agentRepeat: "Repeat",
    agentSteps: ["Read files", "Plan changes", "Write code", "Run tests"],
    barsTitle: "Activity",
    barsSub: "Week",
    gaugeTitle: "Monthly goal",
    gaugeReplay: "Replay animation",
    switchTitle: "Focus mode",
    otpTitle: "Verification code",
    otpHint: "Type 1234 to test.",
    magnetLabel: "Come closer",
    rankTitle: "Adoption score",
    tabsLabels: ["Overview", "Tokens", "A11y"],
    dockLabels: ["Home", "Search", "Files", "Audio", "Settings"],
    confettiLabel: "Celebrate",
    timelineTitle: "Timeline",
    reorderTitle: "Priority queue",
    revealTitle: "Viewport Reveal",
    revealDesc: "Animates in with spring physics when scrolled into view.",
    contextPrompt: "Right-click or long-press here",
    accordionFirst: "How does Kyn UI work?",
    carouselFirst: "Spring Physics",
    funnelTitle: "Conversion funnel",
    funnelOverall: "overall",
    funnelLost: "lost",
    funnelRetained: "retained",
    calendarWeekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    calendarStart: "Start",
    calendarEnd: "End",
    commandTrigger: "Open command bar",
    commandPlaceholder: "Type a command or search...",
    commandSelected: "Selected:",
    toastEmpty: "No active notifications.",
    statusIdle: "Send",
    statusLoading: "Sending...",
    statusSuccess: "Sent",
    statusError: "Failed",
    uploadLabel: "Drop files here or click to browse",
    uploadHint: "Supports drag & drop, touch, and keyboard",
    slideLabel: "Slide to confirm",
    slideConfirmed: "Confirmed",
    modalTrigger: "Open modal",
    modalTitle: "Delete workspace?",
    modalDesc: "Focus is trapped inside this modal. Press Escape or Tab to test.",
    modalClose: "Done",
    drawerTrigger: "Open drawer",
    drawerTitle: "Filter options",
    approvalEyebrow: "Agent permission",
    approvalTitle: "Run database migration",
    approvalDesc: "The agent wants to apply 2 pending migrations.",
    approvalApprove: "Approve",
    approvalReject: "Reject",
    diffAccept: "Accept",
    diffReject: "Reject",
    aiTitle: "AI Response",
    aiIdle: "Click generate to stream a response.",
    aiThinking: "Thinking...",
    aiGenerate: "Generate response",
    aiText: "This is a sample response, appearing word by word, just like an AI assistant.",
    wizardBack: "Back",
    wizardNext: "Next",
    wizardFinish: "Finish",
    pwTitle: "Create password",
    pwPlaceholder: "Type a password...",
    pwShow: "Show",
    pwHide: "Hide",
    pwEmpty: "Enter password",
    pwWeak: "Weak",
    pwFair: "Fair",
    pwGood: "Good",
    pwStrong: "Strong",
    pwMinLen: "At least 8 characters",
    pwUpper: "One uppercase letter",
    pwNum: "One number",
    pwSym: "One symbol",
    ctxTitle: "Context window",
    ctxRemaining: "remaining",
    compareBefore: "Before",
    compareAfter: "After",
    compareBeforeBox: "Wireframe",
    compareAfterBox: "Final Render",
    voiceIdle: "Start voice input",
    voiceListening: "Listening...",
    tooltips: [
      { label: "Copy", tooltip: "Copy to clipboard" },
      { label: "Share", tooltip: "Share link" },
      { label: "Edit", tooltip: "Edit component" },
      { label: "Save", tooltip: "Save preset" },
    ],
    contextItems: ["Duplicate", "Rename", "Delete"],
    accordionItems: [
      { title: "How does Kyn UI work?", content: "Every component uses CSS variables and Motion springs." },
      { title: "Does it support reduced motion?", content: "Yes, every animation checks useReducedMotion()." },
      { title: "Is sound enabled by default?", content: "No, sound is opt-in via sound={true}." },
    ],
    skeletonReadyTitle: "Kyn UI Ready",
    skeletonReadyDesc: "Content loaded smoothly.",
    skeletonLoadBtn: "Load content",
    skeletonResetBtn: "Show skeleton",
    toastAddBtn: "Add toast",
    toastNewTitle: "Saved changes",
    toastNewDesc: "Drag horizontally to dismiss.",
    initialToasts: [
      { title: "Deployment complete", description: "Production build is live." },
      { title: "New comment", description: "Ana mentioned you in #ui." },
      { title: "Rate limit near", description: "85% of quota used." },
    ],
    drawerBody: "Drag this sheet downward or press Escape to dismiss.",
    wizardSteps: [
      { title: "Project setup", content: "Choose your theme tokens and base radius." },
      { title: "Motion & Audio", content: "Configure spring physics and optional Web Audio." },
      { title: "Ready to ship", content: "Review your configuration and finish." },
    ],
    carouselItems: [
      { title: "Spring Physics", subtitle: "Natural inertia and snapping" },
      { title: "Dark & Light", subtitle: "Consistent --kyn-* CSS variables" },
      { title: "Accessible", subtitle: "Mouse, touch, and keyboard ready" },
    ],
    notifications: [
      { title: "New comment", description: "Ana replied to you", time: "now" },
      { title: "Project published", description: "Version 1.0 is live", time: "5 min" },
      { title: "Payment received", description: "$120.00 example", time: "1 h" },
    ],
    chatWelcome: "Hello! How can I help?",
    chatReply: "This is a sample reply.",
    buttonLabels: ["Primary", "Secondary", "Ghost", "Danger"],
    inputLabel: "Project name",
    inputHint: "Lowercase letters and hyphens.",
    checkboxLabel: "Enable tactile sound",
    checkboxDesc: "Plays subtle Web Audio feedback.",
    badgeLabels: ["Neutral", "Accent", "Ready", "Beta", "Alert"],
    cardDemoTitle: "Kyn Card",
    cardDemoBadge: "Tokenized",
    cardDemoDesc: "Clean surface container using --kyn-* CSS variables.",
    rankShuffle: "Shuffle scores",
    tabContents: [
      "Spring-animated sliding indicator with full keyboard navigation.",
      "Uses --kyn-* CSS variables for dark and light themes.",
      "Supports ArrowLeft, ArrowRight, Home, and End keys.",
    ],
    textareaLabel: "Release notes",
    textareaPlaceholder: "Describe changes...",
    selectLabel: "Motion preset",
    selectOptions: ["Spring physics", "Snappy", "Reduced motion"],
    radioOptions: [
      { label: "Dark mode", description: "Default high-contrast" },
      { label: "Light mode", description: "Clean daylight palette" },
    ],
    dividerLabel: "OR",
    otpVerified: "Code verified.",
    otpWrong: "Wrong code, try again.",
    timelineItems: [
      { title: "Design tokens", summary: "CSS variables configured", details: "Added --kyn-* tokens for dark and light modes." },
      { title: "Motion physics", summary: "Spring presets tuned", details: "Configured reduced-motion fallbacks across all interactive controls." },
      { title: "Release v1.0", summary: "Published package", details: "Verified all components across desktop and mobile." },
    ],
    reorderItems: ["Ship interactive charts", "Verify keyboard nav", "Audit reduced motion"],
    glowItems: [
      { title: "Springs", description: "Natural physics" },
      { title: "Tokens", description: "Dark & light" },
      { title: "A11y", description: "Keyboard ready" },
      { title: "Audio", description: "Optional feedback" },
    ],
    funnelStages: ["Visited", "Started signup", "Verified email", "Activated"],
    commands: ["Toggle dark / light theme", "Toggle Web Audio feedback", "Browse component docs", "Copy install command"],
    metricTitle: "Monthly revenue",
    metricSubtitle: "Last 7 days",
    qtyLabel: "Seats",
    scramblePhrase: "Kinetic motion unlocked",
  },
  "pt-BR": {
    soundOn: "Som ligado",
    soundOff: "Som desligado",
    lightMode: "Claro",
    darkMode: "Escuro",
    heroTitle: "Componentes de UI interativos com vida própria.",
    heroTitleStart: "Componentes de UI interativos ",
    heroTitleAccent: "com vida própria.",
    heroSubtitle:
      "Biblioteca open-source em React, TypeScript e Motion. Pronta para mouse, toque e teclado, com movimento reduzido e som opcional.",
    browseComponents: "Ver componentes",
    copyLabel: "Copiar",
    copiedLabel: "Copiado",
    componentsBadge: "Componentes",
    springPhysics: "Física Spring",
    darkAndLight: "Claro e Escuro",
    mitLicense: "Licença MIT",
    aiReady: "Pronto para IA",
    copyPrompt: "Copiar prompt",
    allTab: "Todos",
    interactiveTab: "Interativos",
    primitivesTab: "Primitivos",
    interactiveSection: "Interativos",
    primitivesSection: "Primitivos Base",
    searchPlaceholder: "Buscar componentes...",
    noMatchPrefix: "Nenhum componente encontrado para",
    clearSearch: "Limpar busca",
    inspect: "Inspecionar",
    backToGallery: "Voltar para a galeria",
    interactiveDemo: "Demo Interativa",
    installation: "Instalação",
    usage: "Uso",
    copyUsage: "Copiar uso",
    viewSource: "Ver código-fonte do componente",
    copySource: "Copiar código",
    propsHeading: "Props",
    propCol: "Prop",
    typeCol: "Tipo",
    defaultCol: "Padrão",
    descCol: "Descrição",
    ringTitle: "Tempo da semana",
    ringModes: { "3d": "3D", flat: "Plano" },
    ringLabels: ["Criar", "Reuniões", "Estudo", "Pausa"],
    sliderTitle: "Intensidade",
    cardLabel: "Passe de criador",
    cardSerial: "Nº 0001",
    cardHolder: "Seu nome aqui",
    heatmapTitle: "Atividade",
    heatmapUnit: "ações",
    lineTitle: "Visitas na semana",
    holdTitle: "Excluir projeto",
    holdSubtitle: "Segure o botão para confirmar.",
    holdLabel: "Segurar para excluir",
    holdHolding: "Continue segurando...",
    holdConfirmed: "Excluído (demo)",
    agentTitle: "Agente",
    agentRun: "Executar",
    agentRunning: "Executando",
    agentRepeat: "Repetir",
    agentSteps: ["Ler arquivos", "Planejar mudanças", "Escrever código", "Rodar testes"],
    barsTitle: "Atividade",
    barsSub: "Semana",
    gaugeTitle: "Meta do mês",
    gaugeReplay: "Animar de novo",
    switchTitle: "Modo foco",
    otpTitle: "Código de verificação",
    otpHint: "Digite 1234 para testar.",
    magnetLabel: "Chegue perto",
    rankTitle: "Pontuação",
    tabsLabels: ["Visão geral", "Tokens", "Acessibilidade"],
    dockLabels: ["Início", "Buscar", "Arquivos", "Áudio", "Ajustes"],
    confettiLabel: "Comemorar",
    timelineTitle: "Linha do tempo",
    reorderTitle: "Fila de prioridade",
    revealTitle: "Revelação ao rolar",
    revealDesc: "Aparece com física de mola ao entrar na tela.",
    contextPrompt: "Botão direito ou segure aqui",
    accordionFirst: "Como a Kyn UI funciona?",
    carouselFirst: "Física de Mola",
    funnelTitle: "Funil de conversão",
    funnelOverall: "total",
    funnelLost: "perdidos",
    funnelRetained: "retidos",
    calendarWeekdays: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
    calendarStart: "Início",
    calendarEnd: "Fim",
    commandTrigger: "Abrir barra de comandos",
    commandPlaceholder: "Digite um comando ou busque...",
    commandSelected: "Selecionado:",
    toastEmpty: "Nenhuma notificação ativa.",
    statusIdle: "Enviar",
    statusLoading: "Enviando...",
    statusSuccess: "Enviado",
    statusError: "Erro",
    uploadLabel: "Solte os arquivos aqui ou clique",
    uploadHint: "Suporta arrastar, toque e teclado",
    slideLabel: "Deslize para confirmar",
    slideConfirmed: "Confirmado",
    modalTrigger: "Abrir modal",
    modalTitle: "Excluir workspace?",
    modalDesc: "O foco fica preso aqui dentro. Use Tab ou Escape para testar.",
    modalClose: "Concluir",
    drawerTrigger: "Abrir gaveta",
    drawerTitle: "Opções de filtro",
    approvalEyebrow: "Permissão do agente",
    approvalTitle: "Rodar migração do banco",
    approvalDesc: "O agente quer aplicar 2 migrações pendentes.",
    approvalApprove: "Aprovar",
    approvalReject: "Recusar",
    diffAccept: "Aceitar",
    diffReject: "Rejeitar",
    aiTitle: "Resposta da IA",
    aiIdle: "Clique para gerar uma resposta.",
    aiThinking: "Pensando...",
    aiGenerate: "Gerar resposta",
    aiText: "Esta é uma resposta de exemplo, aparecendo palavra por palavra como um assistente de IA.",
    wizardBack: "Voltar",
    wizardNext: "Próximo",
    wizardFinish: "Concluir",
    pwTitle: "Criar senha",
    pwPlaceholder: "Digite uma senha...",
    pwShow: "Mostrar",
    pwHide: "Ocultar",
    pwEmpty: "Digite uma senha",
    pwWeak: "Fraca",
    pwFair: "Razoável",
    pwGood: "Boa",
    pwStrong: "Forte",
    pwMinLen: "Pelo menos 8 caracteres",
    pwUpper: "Uma letra maiúscula",
    pwNum: "Um número",
    pwSym: "Um símbolo",
    ctxTitle: "Janela de contexto",
    ctxRemaining: "restantes",
    compareBefore: "Antes",
    compareAfter: "Depois",
    compareBeforeBox: "Protótipo",
    compareAfterBox: "Versão Final",
    voiceIdle: "Falar no microfone",
    voiceListening: "Ouvindo...",
    tooltips: [
      { label: "Copiar", tooltip: "Copiar para área de transferência" },
      { label: "Compartilhar", tooltip: "Compartilhar link" },
      { label: "Editar", tooltip: "Editar componente" },
      { label: "Salvar", tooltip: "Salvar preset" },
    ],
    contextItems: ["Duplicar", "Renomear", "Excluir"],
    accordionItems: [
      { title: "Como a Kyn UI funciona?", content: "Cada componente usa variáveis CSS e molas do Motion." },
      { title: "Tem suporte a movimento reduzido?", content: "Sim, toda animação verifica useReducedMotion()." },
      { title: "O som vem ativado por padrão?", content: "Não, o som é opcional via sound={true}." },
    ],
    skeletonReadyTitle: "Kyn UI Pronta",
    skeletonReadyDesc: "Conteúdo carregado com suavidade.",
    skeletonLoadBtn: "Carregar conteúdo",
    skeletonResetBtn: "Mostrar skeleton",
    toastAddBtn: "Adicionar aviso",
    toastNewTitle: "Alterações salvas",
    toastNewDesc: "Arraste para o lado para dispensar.",
    initialToasts: [
      { title: "Deploy concluído", description: "Build de produção está no ar." },
      { title: "Novo comentário", description: "Ana mencionou você em #ui." },
      { title: "Limite próximo", description: "85% da cota utilizada." },
    ],
    drawerBody: "Arraste para baixo ou pressione Esc para fechar.",
    wizardSteps: [
      { title: "Configuração", content: "Escolha os tokens de tema e o raio base." },
      { title: "Movimento e Som", content: "Configure física de mola e áudio opcional." },
      { title: "Pronto para publicar", content: "Revise sua configuração e finalize." },
    ],
    carouselItems: [
      { title: "Física de Mola", subtitle: "Inércia natural e encaixe preciso" },
      { title: "Claro e Escuro", subtitle: "Variáveis CSS --kyn-* consistentes" },
      { title: "Acessível", subtitle: "Pronto para mouse, toque e teclado" },
    ],
    notifications: [
      { title: "Novo comentário", description: "Ana respondeu você", time: "agora" },
      { title: "Projeto publicado", description: "Versão 1.0 no ar", time: "5 min" },
      { title: "Pagamento recebido", description: "Exemplo de R$ 120,00", time: "1 h" },
    ],
    chatWelcome: "Olá! Como posso ajudar?",
    chatReply: "Esta é uma resposta de exemplo.",
    buttonLabels: ["Primário", "Secundário", "Fantasma", "Perigo"],
    inputLabel: "Nome do projeto",
    inputHint: "Letras minúsculas e hífens.",
    checkboxLabel: "Ativar som tátil",
    checkboxDesc: "Reproduz feedback sutil de Web Audio.",
    badgeLabels: ["Neutro", "Destaque", "Pronto", "Beta", "Alerta"],
    cardDemoTitle: "Cartão Kyn",
    cardDemoBadge: "Tokenizado",
    cardDemoDesc: "Contêiner limpo usando variáveis CSS --kyn-*.",
    rankShuffle: "Embaralhar pontos",
    tabContents: [
      "Indicador deslizante com mola e navegação completa por teclado.",
      "Usa variáveis CSS --kyn-* para temas claro e escuro.",
      "Suporta as teclas Seta Esquerda, Seta Direita, Home e End.",
    ],
    textareaLabel: "Notas de versão",
    textareaPlaceholder: "Descreva as alterações...",
    selectLabel: "Preset de movimento",
    selectOptions: ["Física de mola", "Ágil", "Movimento reduzido"],
    radioOptions: [
      { label: "Modo escuro", description: "Alto contraste padrão" },
      { label: "Modo claro", description: "Paleta diurna limpa" },
    ],
    dividerLabel: "OU",
    otpVerified: "Código verificado.",
    otpWrong: "Código inválido, tente novamente.",
    timelineItems: [
      { title: "Tokens de design", summary: "Variáveis CSS configuradas", details: "Adicionados tokens --kyn-* para modos claro e escuro." },
      { title: "Física de movimento", summary: "Presets de mola ajustados", details: "Fallbacks de movimento reduzido configurados em todos os controles." },
      { title: "Versão v1.0", summary: "Pacote publicado", details: "Todos os componentes verificados no desktop e celular." },
    ],
    reorderItems: ["Publicar gráficos interativos", "Verificar navegação por teclado", "Auditar movimento reduzido"],
    glowItems: [
      { title: "Molas", description: "Física natural" },
      { title: "Tokens", description: "Claro e escuro" },
      { title: "A11y", description: "Pronto para teclado" },
      { title: "Áudio", description: "Feedback opcional" },
    ],
    funnelStages: ["Visitas", "Iniciou cadastro", "Email verificado", "Ativado"],
    commands: ["Alternar tema claro / escuro", "Alternar som Web Audio", "Abrir documentação", "Copiar comando de instalação"],
    metricTitle: "Receita mensal",
    metricSubtitle: "Últimos 7 dias",
    qtyLabel: "Assentos",
    scramblePhrase: "Movimento cinético ativo",
  },
  es: {
    soundOn: "Sonido activo",
    soundOff: "Sonido apagado",
    lightMode: "Claro",
    darkMode: "Oscuro",
    heroTitle: "Componentes de UI interactivos con vida propia.",
    heroTitleStart: "Componentes de UI interactivos ",
    heroTitleAccent: "con vida propia.",
    heroSubtitle:
      "Biblioteca open-source en React, TypeScript y Motion. Lista para ratón, toque y teclado, con movimiento reducido y audio opcional.",
    browseComponents: "Ver componentes",
    copyLabel: "Copiar",
    copiedLabel: "Copiado",
    componentsBadge: "Componentes",
    springPhysics: "Física Spring",
    darkAndLight: "Claro y Oscuro",
    mitLicense: "Licencia MIT",
    aiReady: "Listo para IA",
    copyPrompt: "Copiar prompt",
    allTab: "Todos",
    interactiveTab: "Interactivos",
    primitivesTab: "Primitivos",
    interactiveSection: "Interactivos",
    primitivesSection: "Primitivos Base",
    searchPlaceholder: "Buscar componentes...",
    noMatchPrefix: "Ningún componente coincide con",
    clearSearch: "Limpiar búsqueda",
    inspect: "Inspeccionar",
    backToGallery: "Volver a la galería",
    interactiveDemo: "Demo Interactiva",
    installation: "Instalación",
    usage: "Uso",
    copyUsage: "Copiar uso",
    viewSource: "Ver código fuente del componente",
    copySource: "Copiar código",
    propsHeading: "Props",
    propCol: "Prop",
    typeCol: "Tipo",
    defaultCol: "Predeterminado",
    descCol: "Descripción",
    ringTitle: "Tiempo semanal",
    ringModes: { "3d": "3D", flat: "Plano" },
    ringLabels: ["Crear", "Reuniones", "Estudio", "Pausa"],
    sliderTitle: "Intensidad",
    cardLabel: "Pase de creador",
    cardSerial: "Nº 0001",
    cardHolder: "Tu nombre aquí",
    heatmapTitle: "Actividad",
    heatmapUnit: "acciones",
    lineTitle: "Visitas semanales",
    holdTitle: "Eliminar proyecto",
    holdSubtitle: "Mantén pulsado para confirmar.",
    holdLabel: "Mantener para eliminar",
    holdHolding: "Sigue manteniendo...",
    holdConfirmed: "Eliminado (demo)",
    agentTitle: "Agente",
    agentRun: "Ejecutar",
    agentRunning: "Ejecutando",
    agentRepeat: "Repetir",
    agentSteps: ["Leer archivos", "Planear cambios", "Escribir código", "Ejecutar tests"],
    barsTitle: "Actividad",
    barsSub: "Semana",
    gaugeTitle: "Meta mensual",
    gaugeReplay: "Animar de nuevo",
    switchTitle: "Modo enfoque",
    otpTitle: "Código de verificación",
    otpHint: "Escribe 1234 para probar.",
    magnetLabel: "Acércate",
    rankTitle: "Puntuación",
    tabsLabels: ["Resumen", "Tokens", "Accesibilidad"],
    dockLabels: ["Inicio", "Buscar", "Archivos", "Audio", "Ajustes"],
    confettiLabel: "Celebrar",
    timelineTitle: "Línea de tiempo",
    reorderTitle: "Lista de prioridad",
    revealTitle: "Aparición al hacer scroll",
    revealDesc: "Aparece con física de resorte al entrar en pantalla.",
    contextPrompt: "Clic derecho o mantén pulsado aquí",
    accordionFirst: "¿Cómo funciona Kyn UI?",
    carouselFirst: "Física de Resorte",
    funnelTitle: "Embudo de conversión",
    funnelOverall: "total",
    funnelLost: "perdidos",
    funnelRetained: "retenidos",
    calendarWeekdays: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"],
    calendarStart: "Inicio",
    calendarEnd: "Fin",
    commandTrigger: "Abrir barra de comandos",
    commandPlaceholder: "Escribe un comando o busca...",
    commandSelected: "Seleccionado:",
    toastEmpty: "Sin notificaciones activas.",
    statusIdle: "Enviar",
    statusLoading: "Enviando...",
    statusSuccess: "Enviado",
    statusError: "Error",
    uploadLabel: "Suelta archivos aquí o haz clic",
    uploadHint: "Soporta arrastrar, toque y teclado",
    slideLabel: "Desliza para confirmar",
    slideConfirmed: "Confirmado",
    modalTrigger: "Abrir modal",
    modalTitle: "¿Eliminar espacio?",
    modalDesc: "El foco permanece dentro del modal. Pulsa Escape o Tab.",
    modalClose: "Listo",
    drawerTrigger: "Abrir panel",
    drawerTitle: "Opciones de filtro",
    approvalEyebrow: "Permiso del agente",
    approvalTitle: "Ejecutar migración",
    approvalDesc: "El agente quiere aplicar 2 migraciones pendientes.",
    approvalApprove: "Aprobar",
    approvalReject: "Rechazar",
    diffAccept: "Aceptar",
    diffReject: "Rechazar",
    aiTitle: "Respuesta de IA",
    aiIdle: "Haz clic para generar una respuesta.",
    aiThinking: "Pensando...",
    aiGenerate: "Generar respuesta",
    aiText: "Esta es una respuesta de ejemplo, apareciendo palabra por palabra como un asistente de IA.",
    wizardBack: "Atrás",
    wizardNext: "Siguiente",
    wizardFinish: "Finalizar",
    pwTitle: "Crear contraseña",
    pwPlaceholder: "Escribe una contraseña...",
    pwShow: "Mostrar",
    pwHide: "Ocultar",
    pwEmpty: "Ingresa contraseña",
    pwWeak: "Débil",
    pwFair: "Regular",
    pwGood: "Buena",
    pwStrong: "Fuerte",
    pwMinLen: "Al menos 8 caracteres",
    pwUpper: "Una letra mayúscula",
    pwNum: "Un número",
    pwSym: "Un símbolo",
    ctxTitle: "Ventana de contexto",
    ctxRemaining: "restantes",
    compareBefore: "Antes",
    compareAfter: "Después",
    compareBeforeBox: "Prototipo",
    compareAfterBox: "Versión Final",
    voiceIdle: "Hablar por micrófono",
    voiceListening: "Escuchando...",
    tooltips: [
      { label: "Copiar", tooltip: "Copiar al portapapeles" },
      { label: "Compartir", tooltip: "Compartir enlace" },
      { label: "Editar", tooltip: "Editar componente" },
      { label: "Guardar", tooltip: "Guardar ajuste" },
    ],
    contextItems: ["Duplicar", "Renombrar", "Eliminar"],
    accordionItems: [
      { title: "¿Cómo funciona Kyn UI?", content: "Cada componente usa variables CSS y resortes de Motion." },
      { title: "¿Soporta movimiento reducido?", content: "Sí, cada animación comprueba useReducedMotion()." },
      { title: "¿El audio viene activo por defecto?", content: "No, el sonido es opcional con sound={true}." },
    ],
    skeletonReadyTitle: "Kyn UI Lista",
    skeletonReadyDesc: "Contenido cargado con fluidez.",
    skeletonLoadBtn: "Cargar contenido",
    skeletonResetBtn: "Mostrar skeleton",
    toastAddBtn: "Añadir aviso",
    toastNewTitle: "Cambios guardados",
    toastNewDesc: "Desliza horizontalmente para cerrar.",
    initialToasts: [
      { title: "Despliegue completo", description: "La versión de producción está en vivo." },
      { title: "Nuevo comentario", description: "Ana te mencionó en #ui." },
      { title: "Límite cercano", description: "85% de la cuota usada." },
    ],
    drawerBody: "Desliza hacia abajo o pulsa Esc para cerrar.",
    wizardSteps: [
      { title: "Configuración", content: "Elige los tokens de tema y el radio base." },
      { title: "Movimiento y Audio", content: "Configura la física de resorte y audio opcional." },
      { title: "Listo para publicar", content: "Revisa tu configuración y finaliza." },
    ],
    carouselItems: [
      { title: "Física de Resorte", subtitle: "Inercia natural y ajuste preciso" },
      { title: "Claro y Oscuro", subtitle: "Variables CSS --kyn-* consistentes" },
      { title: "Accesible", subtitle: "Listo para ratón, toque y teclado" },
    ],
    notifications: [
      { title: "Nuevo comentario", description: "Ana te respondió", time: "ahora" },
      { title: "Proyecto publicado", description: "Versión 1.0 en vivo", time: "5 min" },
      { title: "Pago recibido", description: "Ejemplo de $120.00", time: "1 h" },
    ],
    chatWelcome: "¡Hola! ¿En qué puedo ayudar?",
    chatReply: "Esta es una respuesta de ejemplo.",
    buttonLabels: ["Primario", "Secundario", "Fantasma", "Peligro"],
    inputLabel: "Nombre del proyecto",
    inputHint: "Minúsculas y guiones.",
    checkboxLabel: "Activar sonido táctil",
    checkboxDesc: "Reproduce un audio sutil en Web Audio.",
    badgeLabels: ["Neutro", "Acento", "Listo", "Beta", "Alerta"],
    cardDemoTitle: "Tarjeta Kyn",
    cardDemoBadge: "Tokenizado",
    cardDemoDesc: "Contenedor limpio usando variables CSS --kyn-*.",
    rankShuffle: "Mezclar puntos",
    tabContents: [
      "Indicador deslizante con resorte y navegación completa por teclado.",
      "Usa variables CSS --kyn-* para temas claro y oscuro.",
      "Soporta las teclas Flecha Izquierda, Flecha Derecha, Inicio y Fin.",
    ],
    textareaLabel: "Notas de versión",
    textareaPlaceholder: "Describe los cambios...",
    selectLabel: "Ajuste de movimiento",
    selectOptions: ["Física de resorte", "Ágil", "Movimiento reducido"],
    radioOptions: [
      { label: "Modo oscuro", description: "Alto contraste por defecto" },
      { label: "Modo claro", description: "Paleta diurna limpia" },
    ],
    dividerLabel: "O",
    otpVerified: "Código verificado.",
    otpWrong: "Código incorrecto, intenta de nuevo.",
    timelineItems: [
      { title: "Tokens de diseño", summary: "Variables CSS configuradas", details: "Se añadieron tokens --kyn-* para modos claro y oscuro." },
      { title: "Física de movimiento", summary: "Resortes ajustados", details: "Alternativas de movimiento reducido en todos los controles." },
      { title: "Versión v1.0", summary: "Paquete publicado", details: "Todos los componentes verificados en escritorio y móvil." },
    ],
    reorderItems: ["Publicar gráficos interactivos", "Verificar navegación por teclado", "Auditar movimiento reducido"],
    glowItems: [
      { title: "Resortes", description: "Física natural" },
      { title: "Tokens", description: "Claro y oscuro" },
      { title: "A11y", description: "Listo para teclado" },
      { title: "Audio", description: "Respuesta opcional" },
    ],
    funnelStages: ["Visitas", "Inició registro", "Email verificado", "Activado"],
    commands: ["Alternar tema claro / oscuro", "Alternar sonido Web Audio", "Explorar documentación", "Copiar comando de instalación"],
    metricTitle: "Ingresos mensuales",
    metricSubtitle: "Últimos 7 días",
    qtyLabel: "Asientos",
    scramblePhrase: "Movimiento cinético activo",
  },
};
