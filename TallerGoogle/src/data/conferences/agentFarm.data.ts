import type { Conference } from '../../models/conferences/Conference.model'

export const agentFarm: Conference = {
  slug: 'granja-de-agentes',
  type: 'Taller',
  topic: 'agents',
  title: 'Granja de Agentes: ¡La IA también necesita un equipo!',
  shortTitle: 'Granja de agentes',
  speaker: {
    name: 'Leonardo Del Valle',
    role: 'Ponente del taller',
    attribution: 'Registrado por el equipo',
  },
  summary:
    'Una granja de cuatro roles usa contratos, verificación independiente y una autorización humana para revisar lo que un agente propone.',
  concepts: [
    'Orquestación',
    'Contratos de salida',
    'Verificación independiente',
    'Supervisión humana',
  ],
  technologies: ['Google ADK', 'Gemini', 'Pydantic', 'Python', 'MCP', 'A2A'],
  source: {
    title: 'Granja de agentes · repositorio',
    publisher: 'EXOPHOS / GDE-AppSheet',
    kind: 'primary',
    url: 'https://github.com/GDE-AppSheet/Granja-de-Agentes',
    note: 'Se revisaron el README, el código de la demo visual y las salidas de ejemplo del cuaderno. El enlace a la demo publicada devolvió 404 durante la consulta. El repositorio acredita a EXOPHOS. El nombre del ponente procede del registro del equipo.',
  },
  readings: [
    {
      title: 'Granja de agentes · cuaderno con Google ADK',
      publisher: 'EXOPHOS / GDE-AppSheet',
      kind: 'related',
      url: 'https://github.com/GDE-AppSheet/Granja-de-Agentes/blob/main/notebooks/granja_de_agentes_adk.ipynb',
      note: 'Contratos, composición secuencial, puerta humana y comparación ilustrativa con y sin Shadow.',
    },
    {
      title: 'Granja de agentes · código de la demo visual',
      publisher: 'EXOPHOS / GDE-AppSheet',
      kind: 'related',
      url: 'https://github.com/GDE-AppSheet/Granja-de-Agentes/blob/main/docs/index.html',
      note: 'Define tres escenarios y un mapa didáctico de ocho capas. Las trazas, tiempos y costos de esa demo son simulados.',
    },
    {
      title: 'Flujos secuenciales en ADK',
      publisher: 'Agent Development Kit',
      kind: 'documentation',
      url: 'https://adk.dev/agents/workflow-agents/sequential-agents/',
      note: 'Documentación complementaria para entender la ejecución en un orden fijo.',
    },
  ],
  report: {
    overview:
      'EXOPHOS propone repartir una misión entre cuatro agentes con funciones explícitas. La secuencia convierte una solicitud en un plan, reúne evidencia, somete esa evidencia a una revisión crítica y emite un veredicto. Una regla en Python puede detener el flujo para que decida una persona con autoridad.',
    sections: [
      {
        id: 'contexto',
        title: 'Problema y propósito',
        source: 'README y cuaderno, secciones 0 y 3',
        paragraphs: [
          'Una respuesta convincente puede ocultar supuestos y cifras sin sustento. El material propone identificar quién produjo cada dato y con qué criterio se tomó la decisión, algo importante para operaciones que tienen consecuencias fuera de la conversación.',
          'El objetivo didáctico es observar si los roles, los contratos y la revisión independiente hacen más visible el error. La metodología plantea una hipótesis que puede ponerse a prueba en condiciones comparables.',
        ],
      },
      {
        id: 'conceptos',
        title: 'Conceptos y herramientas',
        source: 'README y cuaderno, secciones 1, 4, 5 y 9',
        paragraphs: [
          'El cuaderno usa Python, Google ADK 2.15.1, Pydantic y Gemini. Los cuatro roles comparten el mismo modelo Gemini y reciben instrucciones y contexto diferentes. Pydantic define la forma esperada de cada entrega. Un contrato válido comprueba la estructura. Verificar los hechos requiere contrastarlos.',
          'El diseño conceptual usa MCP para conectar agentes a herramientas y fuentes con permisos acotados. El cuaderno emplea datos didácticos embebidos. A2A tendría sentido para un especialista remoto de otro equipo. En el ejercicio los roles se ejecutan dentro del mismo proceso.',
        ],
      },
      {
        id: 'flujo',
        title: 'Flujo de trabajo y contratos',
        source: 'Cuaderno, secciones 4–7',
        paragraphs: [
          'SequentialAgent fija el orden del equipo. El estado de la sesión registra las entregas con output_key. Las instrucciones interpolan solo las claves necesarias y, para los especialistas, include_contents restringe el historial. InMemoryRunner ejecuta el ejemplo con una sesión en memoria y expone los eventos de cada rol.',
        ],
        code: {
          label: 'Pseudocódigo académico de la puerta humana',
          text: 'si veredicto = aprobar y hallazgos_graves = 0:\n    registrar que la misión puede continuar\nsi no:\n    detener el flujo y solicitar revisión humana',
        },
        diagram: {
          title: 'Del plan a la decisión',
          description:
            'Selecciona un rol para consultar qué recibe y qué entrega en la secuencia EXOPHOS.',
          steps: [
            {
              title: 'Orquestador',
              label: 'PlanMision',
              description:
                'Recibe la misión de la persona, delimita la afirmación y fija criterios medibles. El Explorador usa su plan y el Juez recupera sus criterios.',
            },
            {
              title: 'Explorador',
              label: 'Evidencias',
              description:
                'Usa el plan y los datos del caso. Etiqueta el origen de cada evidencia y distingue observaciones de suposiciones.',
            },
            {
              title: 'Shadow',
              label: 'ReporteShadow',
              description:
                'Contrasta el plan y las evidencias. Si encuentra una generalización o una cifra sin medición, registra gravedad y un modo de verificarla.',
            },
            {
              title: 'Juez',
              label: 'Veredicto',
              description:
                'Recibe los criterios del Orquestador, las evidencias y los hallazgos del Shadow. Entrega un veredicto para aprobar, rechazar o escalar.',
            },
            {
              title: 'Persona',
              label: 'Puerta de decisión',
              description:
                'Revisa el plan, las evidencias, los hallazgos y el veredicto cuando se activa la puerta humana. Su decisión se registra en la traza.',
            },
          ],
        },
      },
      {
        id: 'casos',
        title: 'Casos de la demostración',
        source: 'Cuaderno, secciones 3 y 8, y código de la demo',
        paragraphs: [
          'En «Cero filas» se evalúa si un piloto permite publicar la promesa de eliminar todas las filas. Solo el 40 % de clientes reservó por la app. Para ese grupo, la espera media pasó de 18 a 4 minutos. Para quienes llegaron sin cita, el piloto ficticio carece de una medición.',
        ],
        notes: [
          {
            title: 'Cobro duplicado',
            text: 'La demo en HTML enfrenta dos movimientos que parecen duplicados. Uno es una captura y el otro, una preautorización liberada. Consultar el estado de ambos cambia la decisión sobre el reembolso.',
          },
          {
            title: 'Resumen de inventario',
            text: 'La demo usa una tarea de bajo riesgo para examinar cuándo basta un flujo más simple. El costo de coordinación forma parte de la decisión de diseño.',
          },
          {
            title: 'Capas alrededor del flujo',
            text: 'El mapa del repositorio cubre canal, orquestación, especialistas, herramientas, interoperabilidad, estado, evaluación y gobierno. Es una síntesis didáctica de EXOPHOS.',
          },
        ],
      },
      {
        id: 'practica',
        title: 'Práctica con agentes del sector bancario',
        perspective: 'field-notes',
        paragraphs: [
          'El equipo registró un ejercicio con agentes para un caso bancario. El punto de partida fue escuchar al cliente, delimitar su necesidad, descomponer el problema y asignar una responsabilidad clara a cada rol. La nota de campo destaca el contexto y la forma de hablar del usuario para plantear la misión.',
          'Los apuntes también señalan la importancia de contar con personas que detecten y corrijan fallas. En el flujo documentado por EXOPHOS, la etapa Persona cumple una función específica: revisar decisiones de alto impacto con acceso al plan, las evidencias, los hallazgos y el veredicto.',
        ],
      },
      {
        id: 'limites',
        title: 'Ventajas y límites',
        source: 'README y cuaderno, secciones 0 y 8–9',
        paragraphs: [
          'La traza permite saber qué rol introdujo una afirmación y qué evidencia la respalda. La revisión crítica puede revelar riesgos omitidos, aunque un modelo revisor puede repetir los mismos errores.',
          'Cada rol añade llamadas y latencia. El experimento guardado representa un solo caso con salidas ilustrativas. El repositorio propone comparar variantes con el mismo contexto y presupuesto, medir errores, falsas aprobaciones, costo y latencia, y repetir las ejecuciones.',
        ],
      },
      {
        id: 'aplicacion',
        title: 'Aplicación y reflexión',
        perspective: 'academic',
        paragraphs: [
          'En un equipo de software, cada contrato puede convertirse en una interfaz de integración comprobable. Para un informe que se publica externamente, se podría exigir que cada cifra apunte a una observación y que una persona revise las afirmaciones de alto impacto.',
          'La comparación empieza con la variante más simple capaz de cumplir el objetivo. Un equipo de agentes se justifica cuando los casos de prueba muestran que la revisión adicional compensa el costo de coordinación.',
        ],
      },
      {
        id: 'conclusion',
        title: 'Aprendizajes y conclusión',
        source: 'README y cierre del cuaderno',
        paragraphs: [
          'La separación de responsabilidades facilita examinar una decisión de principio a fin. El aprendizaje del ejercicio es diseñar entregas que se puedan inspeccionar y una condición de parada explícita. El efecto de sumar un revisor se comprueba con evidencia de casos repetibles.',
        ],
      },
    ],
    terms: [
      {
        term: 'Contrato de salida',
        definition:
          'Estructura que especifica los campos y tipos que entrega un agente para que el siguiente componente pueda validarlos.',
      },
      {
        term: 'Shadow',
        definition:
          'Rol crítico de EXOPHOS encargado de buscar generalizaciones, omisiones y afirmaciones sin evidencia suficiente.',
      },
      {
        term: 'Traza',
        definition: 'Registro ordenado de los pasos, actores y entregas de una ejecución.',
      },
      {
        term: 'MCP',
        definition:
          'Model Context Protocol. Conecta una aplicación con herramientas y fuentes de datos.',
      },
      {
        term: 'A2A',
        definition: 'Agent2Agent. Protocolo para la comunicación entre agentes independientes.',
      },
    ],
    activity: {
      kind: 'scenarios',
      title: 'Qué cambia al quitar el Shadow',
      description:
        'Compara las salidas guardadas del caso didáctico «Cero filas». El cuaderno mantiene el caso, el modelo y la instrucción del Juez. Una ejecución real puede producir otra decisión.',
      scenarios: [
        {
          label: 'Con Shadow',
          title: 'Escala la decisión',
          description:
            'El Shadow cuestiona el alcance del 100 %. La espera del 60 % que llegó sin reserva sigue sin medirse. La puerta de decisión solicita revisión humana.',
          facts: [
            { label: 'Hallazgos de severidad alta', value: '1' },
            { label: 'Llamadas al modelo', value: '4' },
          ],
        },
        {
          label: 'Sin Shadow',
          title: 'Aprueba la afirmación',
          description:
            'En esta salida ilustrativa el Juez acepta la afirmación a pesar de que falta medir la espera del grupo sin cita. El cuaderno usa el caso para examinar la falsa seguridad.',
          facts: [
            { label: 'Hallazgos de severidad alta registrados', value: '0' },
            { label: 'Llamadas al modelo', value: '3' },
          ],
        },
      ],
    },
  },
}
