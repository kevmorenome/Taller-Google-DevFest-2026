import type { MediaMetadata } from '../../models/multimedia/MediaItem.model'

export const conferenceCovers: Record<string, string> = {
  'granja-de-agentes': 'WhatsApp Image 2026-12-04 at 09.54.51 (1).jpeg',
  'laptop-a-la-nube': 'WhatsApp Image 2026-12-04 at 20.08.35 (1).jpeg',
  'interfaces-inteligentes': 'foto3.jpeg',
  'evaluacion-de-agentes': 'WhatsApp Image 2026-12-04 at 09.45.24.jpeg',
}

export const mediaMetadata: Record<string, MediaMetadata | undefined> = {
  'images/intro/foto1.jpg': {
    title: 'Bienvenida al DevFest',
    alt: 'Asistentes en el auditorio frente a la proyección de bienvenida al DevFest',
  },
  'images/intro/foto2.jpg': {
    alt: 'Presentación de bienvenida vista desde las filas del auditorio',
  },
  'images/intro/foto3.jpg': {
    alt: 'Una persona del público fotografía la pantalla durante la bienvenida',
  },
  'images/intro/foto4.jpg': {
    title: 'El auditorio durante la bienvenida',
    alt: 'Vista amplia del auditorio con el público sentado antes de las sesiones',
  },
  'images/granja-de-agentes/WhatsApp Image 2026-12-04 at 09.54.51 (1).jpeg': {
    title: 'Los cuatro roles de la granja',
    alt: 'Diapositiva proyectada en el taller con los cuatro roles de la granja de agentes',
  },
  'images/laptop-a-la-nube/WhatsApp Image 2026-12-04 at 20.08.35 (1).jpeg': {
    title: 'La conferencia vista desde el público',
    alt: 'Asistentes frente a la proyección de la conferencia sobre despliegue de agentes',
  },
  'images/interfaces-inteligentes/foto3.jpeg': {
    title: 'El ejemplo del videojuego',
    alt: 'Agustin Barrientos junto a la diapositiva sobre personajes de videojuego',
  },
  'images/evaluacion-de-agentes/WhatsApp Image 2026-12-04 at 09.45.24.jpeg': {
    title: 'Los cinco pasos de la evaluación',
    alt: 'Ana María Rincón junto al diagrama de cinco pasos del pipeline de evaluación',
  },
  'images/evaluacion-de-agentes/WhatsApp Image 2026-12-04 at 09.48.22.jpeg': {
    copies: ['copies/foto8.jpeg'],
  },
  'images/evaluacion-de-agentes/WhatsApp Image 2026-12-04 at 09.48.22 (1).jpeg': {
    copies: ['copies/foto9.jpeg'],
  },
  'videos/interfaces-inteligentes/video2.mp4': {
    copies: ['copies/video3.mp4'],
  },
  'videos/interfaces-inteligentes/video5.mp4': {
    title: 'Demostración de avisos en un canal público',
    description:
      'El ponente prueba los avisos del chat y muestra los umbrales de Gemma 4 y Gemini Decision 1.',
    copies: ['copies/WhatsApp Video 2026-12-04 at 09.48.22.mp4'],
  },
  'videos/granja-de-agentes/preguntas/WhatsApp Video 2026-12-04 at 09.54.49 (1).mp4': {
    title: 'Preguntas a Nikol Vannesa Castañeda',
    description:
      'El equipo registró esta ronda de preguntas como evidencia independiente del taller Granja de Agentes.',
  },
}
