export type LangCode = 'en' | 'es' | 'zh' | 'pt' | 'fr';

export interface LanguageOption {
  code: LangCode;
  short: string;
  label: string;
}

export const DEFAULT_LANG: LangCode = 'en';

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'es', short: 'ES', label: 'Español' },
  { code: 'zh', short: 'ZH', label: '中文' },
  { code: 'pt', short: 'PT', label: 'Português' },
  { code: 'fr', short: 'FR', label: 'Français' },
];

export interface DemoTranslation {
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
}

export interface SiteTranslation {
  htmlLang: string;
  heroPill: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroIntro: string;
  stats: { accent?: string; text: string }[];
  viewFocus: string;
  viewGrid: string;
  liveDemo: string;
  keysHint: string;
  play: string;
  pause: string;
  muted: string;
  audio: string;
  fullscreenTitle: string;
  openFocus: string;
  footerLeft: string;
  footerRight: string;
  languageAria: string;
  demos: Record<'sports' | 'traffic' | 'retail', DemoTranslation>;
}

export const TRANSLATIONS: Record<LangCode, SiteTranslation> = {
  en: {
    htmlLang: 'en',
    heroPill: 'Computer Vision · AI Analytics · Real-Time Showcase',
    heroTitleStart: 'Raw pixels turned into ',
    heroTitleAccent: 'real-time data.',
    heroIntro:
      'Data By Frames started from wanting to understand how object detection and multi-object tracking really work under the hood, without relying on black boxes. I engineered a custom engine capable of analyzing live video at fluid 1.0x speed on everyday hardware and extracting actionable metrics across three real-world domains: broadcast football, urban traffic, and retail store flow.',
    stats: [
      { accent: '3', text: 'Live domains' },
      { accent: '1.0x', text: 'Real-time playback' },
      { accent: 'Sports · Traffic · Retail', text: '' },
      { accent: 'Everyday hardware', text: 'No dedicated GPU' },
    ],
    viewFocus: 'Focus',
    viewGrid: '3 Videos',
    liveDemo: 'LIVE DEMO',
    keysHint: 'Keys 1-3 or ← →',
    play: 'Play',
    pause: 'Pause',
    muted: 'Muted',
    audio: 'Audio',
    fullscreenTitle: 'Fullscreen',
    openFocus: 'Open in Focus',
    footerLeft: 'Data By Frames Showcase · Agustín Santinelli',
    footerRight: 'Astro + React · pnpm · GitHub Pages',
    languageAria: 'Select language',
    demos: {
      sports: {
        title: 'Sports Analytics',
        subtitle: 'Broadcast Football Analysis',
        badge: 'HIGH COMPLEXITY',
        summary:
          'Automatic pitch segmentation, color-based identification of striped kits, referee separation, area-aware goalkeeper detection, and real-time ball tracking.',
        metrics: [
          { label: 'Scene', value: 'Broadcast Football' },
          { label: 'Tracking', value: 'Multi-object + Optical' },
          { label: 'Cadence', value: '1.0x Real-Time' },
          { label: 'Roles', value: 'Teams / GK / Ref' },
        ],
        highlights: [
          'Automatic exclusion of stands and sidelines',
          'Clean state reset across camera cuts and pans',
          'On-pitch overlays, team possession, and ball owner',
        ],
      },
      traffic: {
        title: 'Urban Traffic',
        subtitle: 'Road Telemetry & Reports',
        badge: 'TELEMETRY + PDF',
        summary:
          'Classified counting by vehicle type, body color identification, stopped and wrong-way alerts, speed estimation, and automated executive reporting.',
        metrics: [
          { label: 'Classification', value: 'Multi-class' },
          { label: 'Speed', value: 'km/h Estimation' },
          { label: 'Alerts', value: 'Stopped / Wrong Way' },
          { label: 'Export', value: 'PDF Report + Charts' },
        ],
        highlights: [
          'Directional balance and vehicles-per-minute flow rate',
          'Live dynamic congestion level indicator',
          'Multi-page executive reports with statistical charts',
        ],
      },
      retail: {
        title: 'Retail Store',
        subtitle: 'Doorway Flow & Dwell Time',
        badge: 'IN-STORE FLOW',
        summary:
          'Person detection across the store doorway threshold, duplicate-box filtering on entry, bidirectional IN/OUT counting, live occupancy, and dwell time.',
        metrics: [
          { label: 'Detection', value: 'Doorway crossing' },
          { label: 'Stability', value: 'Anti-duplicate filter' },
          { label: 'KPIs', value: 'Entries / Exits' },
          { label: 'Dwell', value: 'Avg Time & Peak' },
        ],
        highlights: [
          'Continuous tracking even on fast doorway entries',
          'Filters out small false positives on store shelves',
          'Configurable lines and zones for each camera angle',
        ],
      },
    },
  },
  es: {
    htmlLang: 'es',
    heroPill: 'Computer Vision · AI Analytics · Real-Time Showcase',
    heroTitleStart: 'Píxeles crudos convertidos en ',
    heroTitleAccent: 'datos en tiempo real.',
    heroIntro:
      'Data By Frames nació de querer entender cómo funcionan la detección de objetos y el tracking multi-objeto por dentro, sin depender de cajas negras. Diseñé un motor propio capaz de analizar video en vivo a velocidad real 1.0x en hardware cotidiano y extraer métricas accionables en tres escenarios reales: fútbol broadcast, tráfico urbano y flujo de clientes en tienda.',
    stats: [
      { accent: '3', text: 'Dominios en vivo' },
      { accent: '1.0x', text: 'Fluidez en tiempo real' },
      { accent: 'Sports · Traffic · Retail', text: '' },
      { accent: 'Hardware cotidiano', text: 'Sin GPU dedicada' },
    ],
    viewFocus: 'Focus',
    viewGrid: '3 Videos',
    liveDemo: 'DEMO EN VIVO',
    keysHint: 'Teclas 1-3 o ← →',
    play: 'Play',
    pause: 'Pausa',
    muted: 'Muted',
    audio: 'Audio',
    fullscreenTitle: 'Pantalla completa',
    openFocus: 'Abrir en Focus',
    footerLeft: 'Data By Frames Showcase · Agustín Santinelli',
    footerRight: 'Astro + React · pnpm · GitHub Pages',
    languageAria: 'Seleccionar idioma',
    demos: {
      sports: {
        title: 'Sports Analytics',
        subtitle: 'Análisis de Fútbol Broadcast',
        badge: 'ALTA COMPLEJIDAD',
        summary:
          'Segmentación automática del campo de juego, identificación cromática de camisetas rayadas, separación de árbitros, detección de arqueros por área y seguimiento del balón en tiempo real.',
        metrics: [
          { label: 'Escena', value: 'Fútbol Broadcast' },
          { label: 'Tracking', value: 'Multi-objeto + Óptico' },
          { label: 'Cadencia', value: '1.0x Tiempo Real' },
          { label: 'Roles', value: 'Equipos / ARQ / Árb' },
        ],
        highlights: [
          'Exclusión automática de tribunas y bancos de suplentes',
          'Reinicio limpio ante cambios de plano y cortes de cámara',
          'Indicadores en campo, posesión por equipo y dueño del balón',
        ],
      },
      traffic: {
        title: 'Urban Traffic',
        subtitle: 'Telemetría Vial y Reportes',
        badge: 'TELEMETRÍA + PDF',
        summary:
          'Conteo clasificado por tipo de vehículo, identificación de color de carrocería, alertas de detenidos o contramano, estimación de velocidad y generación de reportes ejecutivos.',
        metrics: [
          { label: 'Clasificación', value: 'Multiclase' },
          { label: 'Velocidad', value: 'Estimación km/h' },
          { label: 'Alertas', value: 'Detenido / Contramano' },
          { label: 'Exportación', value: 'Reporte PDF + Gráficos' },
        ],
        highlights: [
          'Balance direccional y medición de flujo vehicular por minuto',
          'Indicador dinámico de nivel de congestión en vivo',
          'Informes ejecutivos multipágina con gráficos estadísticos',
        ],
      },
      retail: {
        title: 'Retail Store',
        subtitle: 'Flujo de Acceso y Permanencia',
        badge: 'FLUJO EN TIENDA',
        summary:
          'Detección de personas sobre umbral de puerta, filtrado de detecciones duplicadas al ingresar, conteo bidireccional de entradas y salidas, ocupación actual y tiempo de permanencia.',
        metrics: [
          { label: 'Detección', value: 'Cruce en puerta' },
          { label: 'Estabilidad', value: 'Filtro anti-duplicados' },
          { label: 'KPIs', value: 'Entradas / Salidas' },
          { label: 'Permanencia', value: 'Tiempo y Pico' },
        ],
        highlights: [
          'Seguimiento continuo incluso en ingresos rápidos por la puerta',
          'Descarte de falsos positivos sobre estanterías y góndolas',
          'Zonas y líneas configurables según la cámara del local',
        ],
      },
    },
  },
  zh: {
    htmlLang: 'zh',
    heroPill: '计算机视觉 · AI 分析 · 实时演示',
    heroTitleStart: '将原始像素转化为',
    heroTitleAccent: '实时可量化数据。',
    heroIntro:
      'Data By Frames 源于深入探索目标检测与多目标追踪的底层原理，而非依赖黑盒封装。我在普通硬件上构建了可稳定运行 1.0x 实时视频分析的引擎，在足球转播、城市交通与零售门店三大真实场景中提取关键指标。',
    stats: [
      { accent: '3', text: '实时场景引擎' },
      { accent: '1.0x', text: '流畅实时播放' },
      { accent: '体育 · 交通 · 零售', text: '' },
      { accent: '普通硬件', text: '无需独立显卡' },
    ],
    viewFocus: '聚焦模式',
    viewGrid: '三屏对比',
    liveDemo: '实时演示',
    keysHint: '快捷键 1-3 或 ← →',
    play: '播放',
    pause: '暂停',
    muted: '静音',
    audio: '声音',
    fullscreenTitle: '全屏',
    openFocus: '在聚焦模式打开',
    footerLeft: 'Data By Frames Showcase · Agustín Santinelli',
    footerRight: 'Astro + React · pnpm · GitHub Pages',
    languageAria: '选择语言',
    demos: {
      sports: {
        title: 'Sports Analytics',
        subtitle: '足球转播实时分析',
        badge: '高复杂度',
        summary:
          '自动识别球场范围、条纹球衣颜色聚类、裁判分离、禁区守门员判定以及实时足球追踪。',
        metrics: [
          { label: '场景', value: '足球转播' },
          { label: '追踪', value: '多目标 + 光流' },
          { label: '帧率', value: '1.0x 实时' },
          { label: '角色', value: '球队 / 门将 / 裁判' },
        ],
        highlights: [
          '自动排除看台与替补席干扰',
          '镜头切换与平移时平滑重置状态',
          '实时球场标注、控球率与持球球员显示',
        ],
      },
      traffic: {
        title: 'Urban Traffic',
        subtitle: '城市道路遥测与报告',
        badge: '遥测 + PDF',
        summary:
          '多车型分类计数、车身颜色识别、静止与逆行告警、车速估算以及自动生成分析报告。',
        metrics: [
          { label: '分类', value: '多车型识别' },
          { label: '车速', value: 'km/h 估算' },
          { label: '告警', value: '静止 / 逆行' },
          { label: '导出', value: 'PDF 报告 + 图表' },
        ],
        highlights: [
          '双向车流统计与每分钟通行流量',
          '实时动态拥堵等级指示',
          '包含统计图表的专业多页分析报告',
        ],
      },
      retail: {
        title: 'Retail Store',
        subtitle: '门店出入口客流与停留',
        badge: '门店客流',
        summary:
          '门店出入口门槛行人越线检测、进门重复框抑制、双向进出计数、实时在店人数与停留时长统计。',
        metrics: [
          { label: '检测', value: '出入口越线' },
          { label: '稳定性', value: '防重复框过滤' },
          { label: '核心指标', value: '进入 / 离开' },
          { label: '停留', value: '平均时长与峰值' },
        ],
        highlights: [
          '快速进门场景下仍保持连续 ID 追踪',
          '过滤货架区域的小目标误检',
          '支持按门店机位自定义检测线与区域',
        ],
      },
    },
  },
  pt: {
    htmlLang: 'pt',
    heroPill: 'Computer Vision · AI Analytics · Real-Time Showcase',
    heroTitleStart: 'Pixels brutos transformados em ',
    heroTitleAccent: 'dados em tempo real.',
    heroIntro:
      'Data By Frames nasceu da vontade de entender como a detecção de objetos e o tracking multi-objeto funcionam por dentro, sem depender de caixas-pretas. Criei um motor próprio capaz de analisar vídeo ao vivo em velocidade real 1.0x em hardware comum e extrair métricas acionáveis em três cenários reais: futebol broadcast, tráfego urbano e fluxo em loja.',
    stats: [
      { accent: '3', text: 'Domínios ao vivo' },
      { accent: '1.0x', text: 'Fluidez em tempo real' },
      { accent: 'Sports · Traffic · Retail', text: '' },
      { accent: 'Hardware comum', text: 'Sem GPU dedicada' },
    ],
    viewFocus: 'Foco',
    viewGrid: '3 Vídeos',
    liveDemo: 'DEMO AO VIVO',
    keysHint: 'Teclas 1-3 ou ← →',
    play: 'Play',
    pause: 'Pausar',
    muted: 'Mudo',
    audio: 'Áudio',
    fullscreenTitle: 'Tela cheia',
    openFocus: 'Abrir em Foco',
    footerLeft: 'Data By Frames Showcase · Agustín Santinelli',
    footerRight: 'Astro + React · pnpm · GitHub Pages',
    languageAria: 'Selecionar idioma',
    demos: {
      sports: {
        title: 'Sports Analytics',
        subtitle: 'Análise de Futebol Broadcast',
        badge: 'ALTA COMPLEXIDADE',
        summary:
          'Segmentação automática do gramado, identificação cromática de camisas listradas, separação de árbitros, detecção de goleiros por área e rastreamento da bola em tempo real.',
        metrics: [
          { label: 'Cena', value: 'Futebol Broadcast' },
          { label: 'Tracking', value: 'Multi-objeto + Óptico' },
          { label: 'Cadência', value: '1.0x Tempo Real' },
          { label: 'Papéis', value: 'Times / GOL / Árb' },
        ],
        highlights: [
          'Exclusão automática de arquibancadas e bancos',
          'Reinício limpo em cortes de câmera e panorâmicas',
          'Indicadores em campo, posse por equipe e dono da bola',
        ],
      },
      traffic: {
        title: 'Urban Traffic',
        subtitle: 'Telemetria Viária e Relatórios',
        badge: 'TELEMETRIA + PDF',
        summary:
          'Contagem classificada por tipo de veículo, identificação de cor, alertas de veículos parados ou na contramão, estimativa de velocidade e geração de relatórios executivos.',
        metrics: [
          { label: 'Classificação', value: 'Multiclasse' },
          { label: 'Velocidade', value: 'Estimativa km/h' },
          { label: 'Alertas', value: 'Parado / Contramão' },
          { label: 'Exportação', value: 'Relatório PDF + Gráficos' },
        ],
        highlights: [
          'Balanço direcional e fluxo de veículos por minuto',
          'Indicador dinâmico do nível de congestionamento ao vivo',
          'Relatórios executivos multipágina com gráficos estatísticos',
        ],
      },
      retail: {
        title: 'Retail Store',
        subtitle: 'Fluxo de Entrada e Permanência',
        badge: 'FLUXO EM LOJA',
        summary:
          'Detecção de pessoas na linha da porta, filtragem de caixas duplicadas na entrada, contagem bidirecional de entradas/saídas, ocupação atual e tempo de permanência.',
        metrics: [
          { label: 'Detecção', value: 'Cruzamento na porta' },
          { label: 'Estabilidade', value: 'Filtro anti-duplicados' },
          { label: 'KPIs', value: 'Entradas / Saídas' },
          { label: 'Permanência', value: 'Tempo e Pico' },
        ],
        highlights: [
          'Tracking contínuo mesmo em entradas rápidas pela porta',
          'Descarte de falsos positivos pequenos em prateleiras',
          'Linhas e zonas configuráveis para cada câmera da loja',
        ],
      },
    },
  },
  fr: {
    htmlLang: 'fr',
    heroPill: 'Vision par Ordinateur · IA · Vitrine Temps Réel',
    heroTitleStart: 'Des pixels bruts transformés en ',
    heroTitleAccent: 'données temps réel.',
    heroIntro:
      'Data By Frames est né de l’envie de comprendre comment fonctionnent réellement la détection d’objets et le suivi multi-objets, sans dépendre de boîtes noires. J’ai conçu un moteur capable d’analyser la vidéo en direct à vitesse fluide 1.0x sur du matériel courant et d’en extraire des métriques exploitables dans trois domaines : football broadcast, trafic urbain et flux en magasin.',
    stats: [
      { accent: '3', text: 'Domaines en direct' },
      { accent: '1.0x', text: 'Lecture temps réel' },
      { accent: 'Sports · Trafic · Retail', text: '' },
      { accent: 'Matériel courant', text: 'Sans GPU dédié' },
    ],
    viewFocus: 'Focus',
    viewGrid: '3 Vidéos',
    liveDemo: 'DÉMO EN DIRECT',
    keysHint: 'Touches 1-3 ou ← →',
    play: 'Lecture',
    pause: 'Pause',
    muted: 'Muet',
    audio: 'Audio',
    fullscreenTitle: 'Plein écran',
    openFocus: 'Ouvrir en Focus',
    footerLeft: 'Data By Frames Showcase · Agustín Santinelli',
    footerRight: 'Astro + React · pnpm · GitHub Pages',
    languageAria: 'Choisir la langue',
    demos: {
      sports: {
        title: 'Sports Analytics',
        subtitle: 'Analyse Football Broadcast',
        badge: 'HAUTE COMPLEXITÉ',
        summary:
          'Segmentation automatique du terrain, identification chromatique des maillots rayés, séparation des arbitres, détection des gardiens par zone et suivi du ballon en temps réel.',
        metrics: [
          { label: 'Scène', value: 'Football Broadcast' },
          { label: 'Tracking', value: 'Multi-objets + Optique' },
          { label: 'Cadence', value: '1.0x Temps Réel' },
          { label: 'Rôles', value: 'Équipes / GB / Arb' },
        ],
        highlights: [
          'Exclusion automatique des tribunes et bancs de touche',
          'Réinitialisation propre lors des changements de plan',
          'Indicateurs au sol, possession et porteur du ballon',
        ],
      },
      traffic: {
        title: 'Urban Traffic',
        subtitle: 'Télémétrie Routière & Rapports',
        badge: 'TÉLÉMÉTRIE + PDF',
        summary:
          'Comptage classifié par type de véhicule, identification de la couleur, alertes d’arrêt ou de contresens, estimation de vitesse et génération de rapports exécutifs.',
        metrics: [
          { label: 'Classification', value: 'Multiclasse' },
          { label: 'Vitesse', value: 'Estimation km/h' },
          { label: 'Alertes', value: 'Arrêt / Contresens' },
          { label: 'Export', value: 'Rapport PDF + Graphes' },
        ],
        highlights: [
          'Bilan directionnel et débit de véhicules par minute',
          'Indicateur dynamique du niveau de congestion en direct',
          'Rapports exécutifs multipages avec graphiques statistiques',
        ],
      },
      retail: {
        title: 'Retail Store',
        subtitle: 'Flux d’Entrée & Temps de Présence',
        badge: 'FLUX MAGASIN',
        summary:
          'Détection de personnes au seuil de la porte, filtrage des boîtes dupliquées à l’entrée, comptage bidirectionnel entrées/sorties, occupation et temps de présence.',
        metrics: [
          { label: 'Détection', value: 'Franchissement porte' },
          { label: 'Stabilité', value: 'Filtre anti-doublons' },
          { label: 'KPIs', value: 'Entrées / Sorties' },
          { label: 'Présence', value: 'Durée & Pic' },
        ],
        highlights: [
          'Suivi continu même lors des entrées rapides par la porte',
          'Élimination des faux positifs sur les rayons',
          'Lignes et zones configurables selon la caméra du magasin',
        ],
      },
    },
  },
};
