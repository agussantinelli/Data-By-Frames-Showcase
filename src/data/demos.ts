export interface DemoItem {
  id: 'sports' | 'traffic' | 'retail';
  code: string;
  title: string;
  subtitle: string;
  videoFile: string;
  badge: string;
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
}

export const DEMOS: DemoItem[] = [
  {
    id: 'sports',
    code: '01',
    title: 'Sports Analytics',
    subtitle: 'Análisis de Fútbol Broadcast',
    videoFile: 'video_linkedin_sports_data_by_frames.mp4',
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
  {
    id: 'traffic',
    code: '02',
    title: 'Urban Traffic',
    subtitle: 'Telemetría Vial y Reportes',
    videoFile: 'video_linkedin_traffic_data_by_frames.mp4',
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
  {
    id: 'retail',
    code: '03',
    title: 'Retail Store',
    subtitle: 'Flujo de Acceso y Permanencia',
    videoFile: 'video_linkedin_retail_data_by_frames.mp4',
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
];
