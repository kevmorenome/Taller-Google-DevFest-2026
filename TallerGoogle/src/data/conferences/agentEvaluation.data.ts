import type { Conference } from '../../models/conferences/Conference.model'

export const agentEvaluation: Conference = {
  slug: 'evaluacion-de-agentes',
  type: 'Conferencia',
  topic: 'evaluation',
  title:
    'El juez también se equivoca: lo que aprendimos evaluando agentes en producción con GEval y Claude',
  shortTitle: 'El juez también se equivoca',
  speaker: { name: 'Ana María Rincón', role: 'Machine Learning Engineer en Provectus' },
  summary:
    'Cuatro casos de producción muestran cómo localizar errores en el agente, en el modelo que lo califica y en las referencias humanas.',
  concepts: ['LLM como juez', 'Ground truth', 'Rúbricas', 'Regresiones', 'Supervisión humana'],
  technologies: ['DeepEval', 'GEval', 'Claude', 'RAGAS', 'DSPy', 'MCP'],
  source: {
    title: 'El juez también se equivoca — versión GDG',
    publisher: 'Ana María Rincón · Provectus · DevFest Bogotá 2026',
    kind: 'primary',
    note: 'Presentación PDF facilitada para la actividad académica, 25 páginas. La copia original está pendiente de autorización para publicarse en la aplicación.',
  },
  readings: [
    {
      title: 'G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment',
      publisher: 'Liu et al. · 2023 · arXiv',
      kind: 'documentation',
      url: 'https://arxiv.org/abs/2303.16634',
      note: 'Trabajo que propone usar un modelo evaluador con criterios y pasos de evaluación para texto generado.',
    },
    {
      title: 'GEval en DeepEval',
      publisher: 'Confident AI',
      kind: 'documentation',
      url: 'https://deepeval.com/docs/metrics-llm-evals',
      note: 'Documentación complementaria de la implementación de la métrica y sus parámetros.',
    },
  ],
  report: {
    overview:
      'Rincón describe un asistente de un medio periodístico que responde preguntas sobre el Congreso de Estados Unidos. Su equipo reejecuta preguntas del dominio y usa DeepEval con Claude para puntuar respuestas abiertas. En cuatro casos, revisar el pipeline permitió distinguir errores del sistema, del juez y de las referencias humanas.',
    sections: [
      {
        id: 'contexto',
        title: 'Problema y propósito',
        source: 'PDF, págs. 2–8',
        paragraphs: [
          'Los suscriptores toman decisiones apoyados en las respuestas. Un orquestador asigna preguntas a 11 agentes especializados que consultan fuentes públicas, como registros legislativos y electorales, y fuentes privadas, como artículos, encuestas y transcripciones. Los especialistas usan herramientas como SQL o búsqueda vectorial y entregan respuestas con fuentes.',
          'La charla explica cómo construir evaluaciones repetibles para respuestas que pueden variar entre ejecuciones. Un experto valida qué respuesta se espera y el equipo usa el puntaje y su justificación para priorizar cambios y detectar regresiones.',
        ],
      },
      {
        id: 'conceptos',
        title: 'Qué mide cada herramienta',
        source: 'PDF, págs. 6–11',
        paragraphs: [
          'Accuracy, precision y recall sirven para comprobar si una pregunta fue al agente correcto cuando se conoce su etiqueta. GEval, la métrica de DeepEval, usa un criterio en lenguaje natural, deriva pasos de evaluación y entrega una nota y una justificación para la respuesta abierta. En el pipeline de la charla el caso incluye la respuesta esperada del cliente.',
          'La ponente ubica las evaluaciones A/B, la revisión humana y las rúbricas entre las opciones disponibles. El equipo inició con métricas como RAGAS y pasó a criterios que reflejaban mejor las expectativas del cliente. DSPy aparece como herramienta de optimización de prompts en otro proyecto de Provectus.',
        ],
      },
      {
        id: 'flujo',
        title: 'Pipeline de evaluación',
        source: 'PDF, págs. 7–8, 12–13 y 24',
        paragraphs: [
          'La presentación reporta 370 o más ejecuciones desde abril de 2025 y más de 10.000 respuestas calificadas, con 15 dominios evaluados en el histórico. El flujo vuelve a evaluar el sistema tras cada cambio y registra el despliegue para poder comparar.',
        ],
        diagram: {
          title: 'De la respuesta del agente a la revisión humana',
          description:
            'Selecciona una etapa para ver qué entrada, criterio o registro usa el equipo.',
          steps: [
            {
              title: 'Ground truth',
              label: 'CSV por agente',
              description:
                'Reúne una pregunta y la respuesta que espera un experto del cliente. La referencia se verifica contra los datos.',
            },
            {
              title: 'Respuesta del agente',
              label: 'Endpoint del portal',
              description:
                'Ejecuta los casos contra el mismo endpoint que usa el portal para medir el comportamiento que recibe el usuario.',
            },
            {
              title: 'Rúbrica',
              label: 'Criterio de evaluación',
              description:
                'Expresa qué información espera el cliente y cómo valorar la respuesta. El caso de la fecha ilustra por qué documentar el contexto que necesita el criterio.',
            },
            {
              title: 'Juez',
              label: 'GEval · Sonnet 4.5',
              description:
                'Claude Sonnet 4.5 aplica el criterio del equipo con DeepEval. La revisión del juez incluye mantener el criterio y la fecha bajo control.',
            },
            {
              title: 'Resultado',
              label: 'Puntaje y razón',
              description:
                'El juez entrega una calificación de 0 a 1 y la justificación. El equipo presentado marcaba el caso como aprobado a partir de 0,5.',
            },
            {
              title: 'Histórico',
              label: 'Fecha y cambios',
              description:
                'Registra resultado, agente y versión del despliegue. Las justificaciones ayudan a investigar diferencias al repetir la prueba.',
            },
            {
              title: 'Revisión humana',
              label: 'Supervisión transversal',
              description:
                'Una persona verifica las respuestas de referencia contra los datos, inspecciona fallos del juez y decide cuánto validar según el impacto del error.',
            },
          ],
        },
      },
      {
        id: 'casos',
        title: 'Cuatro casos del sistema evaluado',
        source: 'PDF, págs. 4–6 y 14–22',
        paragraphs: [
          'Las evaluaciones detectaron una regresión de búsqueda antes de liberar el cambio, guiaron ajustes en el agente de encuestas e hicieron visibles una interpretación temporal errónea y una rúbrica mal alineada con el cliente.',
        ],
        notes: [
          {
            title: 'Caso 1 · Una migración cambió el reranking',
            text: 'El agente de artículos pasó de un gateway y API a un servidor MCP. El reranking con la pregunta completa dio relevancias bajas y el filtro descartó artículos recuperados. En las mismas 42 preguntas se pasó de 33 a 24 aprobaciones, de una media de 0,67 a 0,57 y de σ 0,21 a 0,38. Recuperar las palabras clave dejó 29 aprobadas y una media de 0,65. El equipo también encontró 13 de 42 referencias que pedían datos ausentes en los artículos.',
          },
          {
            title: 'Caso 2 · Mejoras al agente de encuestas',
            text: 'En dos semanas el resultado pasó de 20 de 30 (67 %) a 30 de 31 (97 %). Primero corrigieron cuatro ground truths, dos preguntas y agregaron un caso. Luego ajustaron la orquestación y el prompt. El cambio de examen explica por qué la primera transición se interpreta con cuidado.',
          },
          {
            title: 'Caso 3 · El juez se equivocó con la fecha',
            text: 'El 1 de octubre de 2026, el juez interpretó el 18 de junio de 2026 como una fecha futura. El caso pasó de 0,85 a 1,0 cuando el equipo añadió la fecha de ejecución al criterio.',
          },
          {
            title: 'Caso 4 · Una rúbrica sin transcripción',
            text: 'Claude Sonnet 4.6 valoró resúmenes con cinco dimensiones y una escala de 0 a 10. Sin transcripción ni respuesta esperada, la plausibilidad factual se quedó entre 3,5 y 5,0 en una ejecución de cuatro eventos. Una referencia humana concisa recibió 5,2 porque la rúbrica daba peso al detalle por orador. El cliente también valoró la percepción de los suscriptores al elegir el modelo.',
          },
        ],
        table: {
          caption: 'Estudio de resúmenes legislativos · nota y costo reportados (págs. 4 y 21)',
          columns: ['Salida evaluada', 'Nota sobre 10', 'Costo medio por resumen'],
          rows: [
            ['DeepSeek V3.2', '7,5', 'USD 0,034'],
            ['Claude Sonnet 4.6', '7,3', 'USD 0,196'],
            ['Claude Haiku 4.5', '6,5', 'USD 0,052'],
            ['Referencia humana', '5,2', 'Sin costo reportado'],
          ],
        },
      },
      {
        id: 'limites',
        title: 'Variación, comparabilidad y límites',
        source: 'PDF, págs. 18–24',
        paragraphs: [
          'La charla muestra dos ejecuciones del mismo despliegue y día con medias de 0,573 y 0,607, y estima que alrededor de 10 de cada 100 preguntas cambian de resultado entre dos ejecuciones idénticas. Esto motiva las repeticiones y mantener el juez constante en comparaciones.',
          'Al comparar Sonnet 4.5 y 5.5 como modelo de los agentes, se usaron 225 preguntas en 15 dominios, tres ejecuciones por modelo, el mismo entorno y el mismo juez. Las cifras presentadas pasan de 185 a 196 aprobaciones, de 0,76 a 0,81 en promedio y de 53 a 39 segundos por pregunta.',
          'La justificación de GEval facilita investigar una calificación. Su fiabilidad depende de la evidencia disponible, del diseño de la rúbrica y del juez. Una referencia humana también puede contradecir lo que dicen los datos, como sucedió con cuatro respuestas esperadas del caso de encuestas.',
        ],
      },
      {
        id: 'aplicacion',
        title: 'Aplicación y reflexión',
        perspective: 'academic',
        paragraphs: [
          'En un asistente de software, versionaríamos por separado el conjunto de casos, la rúbrica, el juez y el agente. Esto permite atribuir un cambio de nota y volver a ejecutar las mismas entradas tras una migración.',
          'Un control de calidad puede combinar métricas exactas para el enrutamiento, una rúbrica para respuestas abiertas y revisión humana para resultados de mayor impacto. El costo de un error orienta cuánto validar antes de automatizar.',
        ],
      },
      {
        id: 'conclusion',
        title: 'Aprendizajes y conclusión',
        source: 'PDF, págs. 23–25',
        paragraphs: [
          'Evaluar un agente implica revisar al sistema, al juez y a los expertos que escriben las referencias como responsables de posibles fallos. El equipo conserva la validación humana y compara ejecuciones porque una sola nota puede cambiar por causas distintas al despliegue.',
        ],
      },
    ],
    terms: [
      {
        term: 'Ground truth',
        definition:
          'Respuesta o etiqueta esperada que se contrasta con datos del dominio para evaluar un caso.',
      },
      {
        term: 'Rúbrica',
        definition: 'Criterios y escala que definen cómo se califica una salida.',
      },
      {
        term: 'LLM como juez',
        definition:
          'Modelo de lenguaje al que se le pide evaluar una salida con criterios definidos.',
      },
      {
        term: 'Varianza',
        definition:
          'Dispersión de los resultados. Para interpretar la estabilidad también se compara cuántos casos cambian entre ejecuciones equivalentes.',
      },
      {
        term: 'Human in the Loop',
        definition:
          'Participación humana durante la definición, revisión o aprobación de una decisión del sistema.',
      },
      {
        term: 'Reranking',
        definition:
          'Reordenamiento de documentos recuperados mediante una segunda estimación de relevancia.',
      },
      {
        term: 'Regresión',
        definition:
          'Pérdida de desempeño de una versión nueva en casos donde antes se obtenían mejores resultados.',
      },
    ],
    activity: {
      kind: 'results',
      title: 'Resultados de las evaluaciones',
      description:
        'Compara la proporción de casos aprobados en los experimentos de artículos y encuestas. La media de GEval se muestra por separado.',
      series: [
        {
          label: 'Agente de artículos',
          note: 'Las tres versiones responden el mismo examen de 42 preguntas. Consulta las páginas 14–15 del PDF.',
          points: [
            { label: 'Anterior', passed: 33, total: 42, mean: '0,67' },
            { label: 'Migración', passed: 24, total: 42, mean: '0,57' },
            { label: 'Con arreglo', passed: 29, total: 42, mean: '0,65' },
          ],
        },
        {
          label: 'Agente de encuestas',
          note: 'El conjunto se revisó y pasó de 30 a 31 casos a partir de la segunda ejecución. Consulta la página 16 del PDF.',
          points: [
            { label: 'Base', passed: 20, total: 30, mean: '0,63', interval: '49–81 %' },
            { label: 'Examen revisado', passed: 23, total: 31, mean: '0,62', interval: '57–86 %' },
            { label: 'Orquestación', passed: 27, total: 31, mean: '0,77', interval: '71–95 %' },
            { label: 'Prompt', passed: 30, total: 31, mean: '0,87', interval: '84–99 %' },
          ],
        },
      ],
    },
  },
}
