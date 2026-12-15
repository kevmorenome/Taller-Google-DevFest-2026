import type { ConferenceTopic } from '../models/conferences/Conference.model'

export const synthesisIntro =
  'Las cuatro conferencias examinan decisiones diferentes de un mismo sistema de IA. Al ponerlas en relación, aparecen criterios para distribuir responsabilidades, elegir dónde se ejecutan y comprobar sus efectos sobre las personas.'

export const synthesisSections: { topic: ConferenceTopic; title: string; body: string }[] = [
  {
    topic: 'agents',
    title: 'La coordinación se diseña',
    body: 'Los roles de EXOPHOS muestran cómo hacer explícito el paso entre planificación, evidencia y veredicto. El caso de artículos de Rincón añade otra pregunta. Si baja el puntaje, ¿cambió la búsqueda, la fuente o la evaluación? Un contrato ayuda a inspeccionar ese paso, pero su valor se comprueba con una prueba del sistema completo.',
  },
  {
    topic: 'cloud',
    title: 'La operación tiene sus propias decisiones',
    body: 'Guerra separa el runtime del agente del endpoint del modelo. Esa separación permite comparar infraestructura sin alterar en bloque la lógica del producto. La presentación de GEval muestra cómo comparar versiones por aprobaciones, puntaje y tiempo en condiciones equivalentes. La arquitectura incluye permisos, persistencia y trazas desde que la demo se convierte en un servicio.',
  },
  {
    topic: 'interfaces',
    title: 'La incertidumbre también se diseña',
    body: 'En los ejemplos de Barrientos, un modelo puede interpretar una frase y la aplicación dispone de acciones previamente definidas. Si una sugerencia es reversible, se puede aceptar una señal menos fuerte. Una acción con consecuencias justifica pedir confirmación o elevar el umbral. Es un vínculo entre la puerta humana de EXOPHOS y el diseño de interacción.',
  },
  {
    topic: 'evaluation',
    title: 'La evaluación necesita evidencias propias',
    body: 'Los casos de Rincón muestran que un juez puede aplicar mal una fecha o puntuar sin ver la transcripción, y que el ground truth también falla. Comparar con el mismo juez, conservar la versión del criterio y revisar las referencias contra los datos hace posible interpretar resultados que, de otro modo, se reducirían a una cifra.',
  },
]

export const learningOutcomes = [
  {
    title: 'Modelar responsabilidades',
    text: 'Explicar el alcance y los permisos de cada componente con contratos verificables.',
  },
  {
    title: 'Operar cambios medibles',
    text: 'Justificar el entorno de ejecución con trazas, costo por tarea y pruebas comparables.',
  },
  {
    title: 'Conservar el control de la persona',
    text: 'Ofrecer rutas manuales y revisar con mayor cuidado las decisiones difíciles de revertir.',
  },
]
