import type { KynLocale } from "@/components/locale-provider";

const DESCRIPTIONS: Record<string, { "pt-BR": string; es: string }> = {
  "ring-chart": {
    "pt-BR": "Gráfico de anel em 3D e 2D com segmentos táteis, destaque ao passar o mouse e legenda interativa.",
    es: "Gráfico de anillo en 3D y 2D con segmentos táctiles, resaltado al pasar el cursor y leyenda interactiva.",
  },
  "elastic-slider": {
    "pt-BR": "Controle deslizante com mola elástica, escala de marcações e feedback tátil.",
    es: "Control deslizante con resorte elástico, marcas de escala y respuesta táctil.",
  },
  "holographic-card": {
    "pt-BR": "Cartão com inclinação 3D, reflexo holográfico seguindo o cursor e brilho metálico.",
    es: "Tarjeta con inclinación 3D, reflejo holográfico que sigue el cursor y brillo metálico.",
  },
  "hold-button": {
    "pt-BR": "Botão de segurar para confirmar com preenchimento progressivo e retorno suave ao soltar.",
    es: "Botón de mantener para confirmar con relleno progresivo y retorno suave al soltar.",
  },
  "agent-steps": {
    "pt-BR": "Lista de execução de agente de IA com status em tempo real e transições animadas.",
    es: "Lista de ejecución de agente de IA con estado en tiempo real y transiciones animadas.",
  },
  "activity-bars": {
    "pt-BR": "Barras de atividade semanais com entrada escalonada e dica de valor ao passar o mouse.",
    es: "Barras de actividad semanales con entrada escalonada y valor al pasar el cursor.",
  },
  "goal-gauge": {
    "pt-BR": "Medidor semicircular animado com ponteiro em mola e contagem numérica.",
    es: "Medidor semicircular animado con aguja de resorte y conteo numérico.",
  },
  "liquid-switch": {
    "pt-BR": "Interruptor com efeito líquido e deformação elástica ao alternar o estado.",
    es: "Interruptor con efecto líquido y deformación elástica al cambiar de estado.",
  },
  "verification-code": {
    "pt-BR": "Campo de código OTP com salto de foco automático, colagem e tremor em erro.",
    es: "Campo de código OTP con salto de foco automático, pegado y vibración en error.",
  },
  "magnetic-button": {
    "pt-BR": "Botão que acompanha sutilmente o cursor dentro da zona magnética.",
    es: "Botón que sigue sutilmente al cursor dentro de su zona magnética.",
  },
  "notification-stack": {
    "pt-BR": "Pilha interativa de notificações que se expande ao clicar ou passar o mouse.",
    es: "Pila interactiva de notificaciones que se expande al hacer clic o pasar el cursor.",
  },
  "chat-box": {
    "pt-BR": "Caixa de chat com mensagens animadas, indicador de digitação e envio assíncrono.",
    es: "Caja de chat con mensajes animados, indicador de escritura y envío asíncrono.",
  },
  "ai-response": {
    "pt-BR": "Exibição de resposta de IA palavra por palavra com estado de pensamento.",
    es: "Visualización de respuesta de IA palabra por palabra con estado de pensamiento.",
  },
  button: {
    "pt-BR": "Botão tátil com variantes, tamanhos e resposta de mola ao pressionar.",
    es: "Botón táctil con variantes, tamaños y respuesta de resorte al presionar.",
  },
  input: {
    "pt-BR": "Campo de texto com foco animado, botão de limpar e tremor de validação.",
    es: "Campo de texto con foco animado, botón de limpiar y vibración de validación.",
  },
  checkbox: {
    "pt-BR": "Caixa de seleção com traço de visto animado e suporte completo a teclado.",
    es: "Casilla de verificación con trazo animado y soporte completo de teclado.",
  },
  badge: {
    "pt-BR": "Etiqueta compacta de status com variantes semânticas para claro e escuro.",
    es: "Etiqueta compacta de estado con variantes semánticas para claro y oscuro.",
  },
  card: {
    "pt-BR": "Contêiner de superfície usando variáveis CSS --kyn-* com modo interativo opcional.",
    es: "Contenedor de superficie con variables CSS --kyn-* y modo interactivo opcional.",
  },
  "activity-heatmap": {
    "pt-BR": "Mapa de calor estilo calendário mostrando intensidade diária ao passar o mouse.",
    es: "Mapa de calor tipo calendario que muestra la intensidad diaria al pasar el cursor.",
  },
  "line-chart": {
    "pt-BR": "Gráfico de linha SVG com marcador que segue o cursor e valor que rola.",
    es: "Gráfico de línea SVG con marcador que sigue el cursor y número animado.",
  },
  "ranking-bars": {
    "pt-BR": "Barras de ranking animadas que trocam de posição suavemente quando os dados mudam.",
    es: "Barras de clasificación animadas que reordenan su posición al cambiar los datos.",
  },
  "file-upload": {
    "pt-BR": "Área de upload que cresce ao arrastar arquivos e exibe o progresso animado.",
    es: "Zona de carga que crece al arrastrar archivos y muestra el progreso animado.",
  },
  "command-bar": {
    "pt-BR": "Paleta de comandos Ctrl+K / Cmd+K com busca instantânea e navegação por setas.",
    es: "Paleta de comandos Ctrl+K / Cmd+K con búsqueda instantánea y navegación por flechas.",
  },
  "spring-tabs": {
    "pt-BR": "Barra de abas onde o destaque ativo desliza suavemente com física de mola.",
    es: "Barra de pestañas donde el indicador activo se desliza con física de resorte.",
  },
  "quantity-selector": {
    "pt-BR": "Seletor numérico com dígitos que rolam e aceleração ao segurar o botão.",
    es: "Selector numérico con dígitos giratorios y aceleración al mantener pulsado.",
  },
  dock: {
    "pt-BR": "Barra de ícones interativa que amplia os itens conforme o cursor se aproxima.",
    es: "Barra de iconos interactiva que amplía los elementos al acercar el cursor.",
  },
  "confetti-button": {
    "pt-BR": "Botão que dispara partículas de confete com física de mola a partir do clique.",
    es: "Botón que lanza partículas de confeti con física de resorte desde el punto de clic.",
  },
  "image-compare": {
    "pt-BR": "Comparador antes e depois com divisória arrastável e acessível pelo teclado.",
    es: "Comparador antes y después con divisor arrastrable y accesible por teclado.",
  },
  "action-approval": {
    "pt-BR": "Pedido de permissão de agente de IA com prévia do comando e ações de aprovar ou recusar.",
    es: "Solicitud de permiso de agente de IA con vista previa del comando y aprobar o rechazar.",
  },
  "context-meter": {
    "pt-BR": "Medidor de janela de contexto mostrando tokens usados, porcentagem e cor de alerta.",
    es: "Medidor de ventana de contexto que muestra tokens usados, porcentaje y color de alerta.",
  },
  "conversion-funnel": {
    "pt-BR": "Funil de conversão onde cada etapa exibe a retenção e a perda em relação à anterior.",
    es: "Embudo de conversión donde cada etapa muestra la retención y pérdida respecto a la anterior.",
  },
  "metric-card": {
    "pt-BR": "Cartão de métrica com contagem animada, variação percentual e minigráfico SVG.",
    es: "Tarjeta de métrica con conteo animado, variación porcentual y minigráfico SVG.",
  },
  timeline: {
    "pt-BR": "Linha do tempo cronológica onde clicar em qualquer evento expande os detalhes.",
    es: "Línea de tiempo cronológica donde hacer clic en un evento expande sus detalles.",
  },
  "date-range-calendar": {
    "pt-BR": "Calendário mensal com seleção de intervalo de datas arrastando e troca de mês.",
    es: "Calendario mensual con selección de rango de fechas arrastrando y navegación de meses.",
  },
  "reorder-list": {
    "pt-BR": "Lista reordenável por arraste com física de mola e botões de subir/descer no teclado.",
    es: "Lista reordenable por arrastre con física de resorte y botones accesibles de teclado.",
  },
  "password-strength": {
    "pt-BR": "Campo de senha com medidor de força ao vivo e checklist animado de requisitos.",
    es: "Campo de contraseña con medidor de fuerza en vivo y lista animada de requisitos.",
  },
  "slide-to-confirm": {
    "pt-BR": "Alça arrastável que preenche o trilho e volta com mola se soltar antes do fim.",
    es: "Control deslizante que rellena el riel y regresa con resorte si se suelta antes del final.",
  },
  "scroll-reveal": {
    "pt-BR": "Wrapper de revelação ao rolar a página com mola e respeito a movimento reduzido.",
    es: "Contenedor de aparición al hacer scroll con resorte y respeto a movimiento reducido.",
  },
  "scramble-text": {
    "pt-BR": "Texto cinético onde caracteres se embaralham antes de revelar a frase final.",
    es: "Texto cinético donde los caracteres se mezclan antes de fijar la frase final.",
  },
  "glow-grid": {
    "pt-BR": "Grade de cartões onde um brilho radial compartilhado acompanha o cursor nas bordas.",
    es: "Cuadrícula de tarjetas donde un brillo radial compartido sigue al cursor entre bordes.",
  },
  "aurora-background": {
    "pt-BR": "Fundo aurora em WebGL puro com faixas onduladas, dobras luminosas, granulado no shader e curvatura pelo cursor.",
    es: "Fondo aurora en WebGL puro con bandas onduladas, pliegues luminosos, grano en el shader y curvatura por cursor.",
  },
  "code-diff": {
    "pt-BR": "Comparador de código de IA destacando linhas removidas e adicionadas com aceitar/rejeitar.",
    es: "Comparador de código de IA resaltando líneas eliminadas y añadidas con aceptar/rechazar.",
  },
  "voice-input": {
    "pt-BR": "Botão de microfone que pede permissão e anima ondas sonoras conforme a voz.",
    es: "Botón de micrófono que pide permiso y anima ondas de sonido según la voz.",
  },
  "toast-stack": {
    "pt-BR": "Avisos empilhados com física de mola e gesto de arrastar para dispensar.",
    es: "Notificaciones apiladas con física de resorte y gesto de deslizar para descartar.",
  },
  "spring-modal": {
    "pt-BR": "Diálogo acessível que abre a partir do botão clicado e prende o foco do teclado.",
    es: "Diálogo accesible que se abre desde el botón pulsado y atrapa el foco del teclado.",
  },
  "bottom-drawer": {
    "pt-BR": "Gaveta inferior amigável ao toque que sobe e fecha ao arrastar para baixo.",
    es: "Panel inferior táctil que sube y se cierra al deslizar hacia abajo.",
  },
  "shared-tooltip": {
    "pt-BR": "Tooltip flutuante compartilhada que desliza suavemente de um item para outro.",
    es: "Tooltip flotante compartido que se desliza suavemente entre elementos sin desaparecer.",
  },
  "context-menu": {
    "pt-BR": "Menu flutuante que abre no clique direito ou ao segurar o toque na posição do cursor.",
    es: "Menú flotante que se abre con clic derecho o pulsación larga en la posición del cursor.",
  },
  accordion: {
    "pt-BR": "Seções expansíveis que abrem e fecham com altura animada por mola.",
    es: "Secciones desplegables que abren y cierran con altura animada por resorte.",
  },
  "skeleton-loader": {
    "pt-BR": "Placeholder com brilho que se transforma suavemente no conteúdo carregado.",
    es: "Marcador con brillo que se transforma suavemente en el contenido cargado.",
  },
  "step-wizard": {
    "pt-BR": "Formulário em etapas com barra de progresso animada e transições entre passos.",
    es: "Formulario por pasos con barra de progreso animada y transiciones entre pasos.",
  },
  "snap-carousel": {
    "pt-BR": "Carrossel arrastável com inércia que encaixa perfeitamente no item mais próximo.",
    es: "Carrusel arrastrable con inercia que encaja limpiamente en la tarjeta más cercana.",
  },
  "status-button": {
    "pt-BR": "Botão com estados que transita entre enviar, carregando, sucesso e erro.",
    es: "Botón con estados que transiciona entre enviar, cargando, éxito y error.",
  },
  textarea: {
    "pt-BR": "Campo de texto multilinha com mola no foco, superfície rebaixada e tremor de erro.",
    es: "Área de texto multilínea con resorte al enfocar, superficie hundida y vibración de error.",
  },
  select: {
    "pt-BR": "Seletor suspenso animado com entrada em mola e indicador de item ativo.",
    es: "Selector desplegable animado con entrada de resorte e indicador de opción activa.",
  },
  "radio-group": {
    "pt-BR": "Cartões de opção tátil com ponto de seleção animado e descrições.",
    es: "Tarjetas de opción táctil con punto de selección animado y descripciones.",
  },
  avatar: {
    "pt-BR": "Avatar circular com iniciais de fallback, indicador de status e hover em mola.",
    es: "Avatar circular con iniciales de respaldo, punto de estado y hover con resorte.",
  },
  divider: {
    "pt-BR": "Separador horizontal limpo com rótulo central opcional.",
    es: "Separador horizontal limpio con etiqueta central opcional.",
  },
  spinner: {
    "pt-BR": "Indicador de carregamento minimalista com suporte a movimento reduzido.",
    es: "Indicador de carga minimalista compatible con movimiento reducido.",
  },
};

export function getComponentDescription(
  slug: string,
  locale: KynLocale,
  fallback: string
): string {
  if (locale === "en") return fallback;
  return DESCRIPTIONS[slug]?.[locale] ?? fallback;
}
