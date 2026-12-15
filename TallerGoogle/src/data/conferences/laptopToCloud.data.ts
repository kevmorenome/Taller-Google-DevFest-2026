import type { Conference } from '../../models/conferences/Conference.model'

const slideBase = 'https://tu-agente-bogota.vercel.app/'

export const laptopToCloud: Conference = {
  slug: 'laptop-a-la-nube',
  type: 'Conferencia',
  topic: 'cloud',
  title: 'Tu agente, de tu laptop a la nube: herramientas para crearlo y dónde ejecutarlo',
  shortTitle: 'De la laptop a la nube',
  speaker: { name: 'Juan Pablo Guerra', role: 'Arquitecto de soluciones en NVIDIA' },
  summary:
    'Un mapa de las decisiones que separan el prototipo local de un servicio operable, desde los modelos y protocolos hasta la ejecución, el aislamiento y los costos.',
  concepts: ['Despliegue', 'Inferencia', 'Aislamiento', 'Observabilidad'],
  technologies: [
    'Google ADK',
    'Agent Runtime',
    'Cloud Run',
    'GKE',
    'Gemini',
    'Gemma',
    'Nemotron',
    'MCP',
    'A2A',
    'OpenShell',
    'OpenTelemetry',
  ],
  source: {
    title: 'Tu agente, de tu laptop a la nube · presentación',
    publisher: 'Juan Pablo Guerra · Build with AI Bogotá 2026',
    kind: 'primary',
    url: slideBase + '#/01-portada',
    note: 'Presentación web de 29 diapositivas. La revisión incluye las notas del ponente y el diagrama de NVIDIA Deep Researcher.',
  },
  readings: [
    {
      title: 'Comparación de entornos de ejecución',
      publisher: 'Juan Pablo Guerra · diapositiva 20',
      kind: 'related',
      url: slideBase + '#/13-comparativa',
    },
    {
      title: 'Deep Researcher · arquitectura de referencia',
      publisher: 'NVIDIA · diagrama enlazado en la diapositiva 15',
      kind: 'related',
      url: 'https://assets.ngc.nvidia.com/products/api-catalog/aiq/diagram1.jpg',
    },
    {
      title: 'Agent Runtime',
      publisher: 'Google Cloud',
      kind: 'documentation',
      url: 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime',
      note: 'Referencia complementaria para el servicio gestionado de Gemini Enterprise Agent Platform.',
    },
  ],
  report: {
    overview:
      'La presentación trata la ejecución del agente y el servicio del modelo como dos decisiones independientes. Guerra recorre las capas del stack y compara Agent Runtime, Cloud Run y GKE según la infraestructura que el equipo necesita controlar y la capacidad que tiene para operarla.',
    sections: [
      {
        id: 'contexto',
        title: 'Problema y propósito',
        source: 'Diapositivas 3–8',
        paragraphs: [
          'En un prototipo un usuario puede trabajar con un proceso y credenciales locales. Compartir ese agente con miles de usuarios introduce concurrencia, sesiones persistentes, identidad, permisos, aislamiento y la necesidad de rastrear costos por tarea.',
          'La presentación ofrece criterios para escoger herramientas, llevar la lógica a otro entorno y adaptar las integraciones operativas. En soporte, por ejemplo, interpretar que un producto llegó dañado es una decisión. Consultar el pedido, revisar la política y proponer una solución requiere un agente con herramientas y condiciones de salida.',
        ],
      },
      {
        id: 'conceptos',
        title: 'Las capas del stack',
        source: 'Diapositivas 8–14',
        paragraphs: [
          'El mapa incluye infraestructura, servicio de inferencia, modelos, frameworks, protocolos, entorno de ejecución y gobierno. Gemini, Gemma y Nemotron se presentan como opciones para pasos con requisitos diferentes, como capacidad multimodal, control del despliegue o razonamiento.',
          'La infraestructura de Google Cloud se ilustra con L4 y RTX PRO 6000 para ciertas cargas y con H100, H200, B200 o GB200 en familias de mayor capacidad. El acceso depende de la región y las cuotas. La inferencia se puede consumir vía API gestionada, Model Garden, NVIDIA NIM o vLLM.',
          'ADK aparece como enfoque centrado en código y Managed Agents API como opción centrada en configuración. LangGraph y CrewAI son alternativas abiertas, mientras que NeMo Agent Toolkit se menciona para perfilar y optimizar agentes. MCP integra herramientas y datos, y A2A facilita la colaboración entre agentes independientes.',
        ],
        notes: [
          {
            title: 'Modelos especializados y políticas',
            text: 'La charla muestra extracción estructurada de PDFs con Nemotron 3.5 Parse, clasificación de alcance temático con Llama Nemotron Topic Guard y moderación con Nemotron Content Safety Reasoning. NeMo Guardrails aplica las políticas a partir de señales como esas clasificaciones.',
          },
          {
            title: 'Delegación y grafos en ADK',
            text: 'El ejemplo en Python compara un Agent que delega en sub_agents con un Workflow cuyo grafo fija la secuencia de búsqueda y resumen. La función de consulta es simulada y una ejecución real necesita un runner, una sesión y acceso al modelo.',
          },
        ],
      },
      {
        id: 'flujo',
        title: 'Del entorno local a producción',
        source: 'Diapositivas 6–8, 16–22 y 24–25',
        paragraphs: [
          'El agente razona sobre el contexto, planifica, invoca herramientas y revisa resultados hasta resolver la tarea, pedir aclaración o alcanzar un límite. Puede consumir un endpoint de inferencia gestionado o un servidor de modelos abierto desde otro entorno.',
        ],
        diagram: {
          title: 'Cuatro decisiones del despliegue',
          description:
            'Recorrido conceptual de la presentación. Las decisiones de ejecución e inferencia pueden tomarse por separado.',
          steps: [
            {
              title: 'Prototipo local',
              label: 'Lógica y herramientas',
              description:
                'Prueba el objetivo, las herramientas y la salida esperada en la laptop. Un prototipo funcional define la lógica inicial.',
            },
            {
              title: 'Envoltura de producción',
              label: 'Sesiones y permisos',
              description:
                'Decide cómo conservar el estado, aislar procesos y autorizar accesos al pasar a varios usuarios.',
            },
            {
              title: 'Ejecución',
              label: 'Runtime · Run · GKE',
              description:
                'Elige entre un entorno gestionado, un contenedor propio o Kubernetes según el control operativo que necesite el agente.',
            },
            {
              title: 'Inferencia',
              label: 'Endpoint de modelos',
              description:
                'La llamada al modelo puede ir a Gemini API, Model Garden o un servidor compatible como NIM o vLLM. La ubicación se elige de forma independiente.',
            },
          ],
        },
      },
      {
        id: 'casos',
        title: 'Entornos y arquitecturas de referencia',
        source: 'Diapositivas 14–21 y 24–27',
        table: {
          caption: 'Comparación cualitativa de los tres entornos de ejecución · diapositiva 20',
          columns: ['Criterio', 'Agent Runtime', 'Cloud Run', 'GKE'],
          rows: [
            [
              'Costo',
              'Pago por uso gestionado',
              'Pago por uso con opción de escalar a cero',
              'Clúster y recursos',
            ],
            [
              'Control',
              'Runtime, sesiones y memoria gestionados',
              'Control sobre la imagen del contenedor',
              'Control de redes, nodos y plataforma',
            ],
            ['Escalado', 'Gestionado', 'Automático', 'Configurable'],
            [
              'Modelos y GPU',
              'Endpoints de inferencia, incluidos externos',
              'GPU según disponibilidad y compatibilidad',
              'Mayor selección de GPUs, sujeta a cuotas y región',
            ],
            [
              'Operación',
              'Menor carga de infraestructura',
              'Baja carga operativa del servidor',
              'Requiere operar la plataforma Kubernetes',
            ],
            [
              'Caso de uso',
              'Agentes con operación gestionada',
              'Servicios web, APIs y agentes en contenedores',
              'Plataformas y cargas grandes de GPU',
            ],
          ],
        },
        notes: [
          {
            title: 'Blueprints de NVIDIA',
            text: 'Además del investigador empresarial, la charla muestra flujos de referencia para RAG con datos multimodales y análisis de vulnerabilidades en contenedores. Cada blueprint aporta arquitectura, código y documentación que se adapta a los requisitos del servicio.',
          },
          {
            title: 'Deep Researcher de NVIDIA',
            text: 'El blueprint clasifica la intención y deriva la consulta a investigación rápida, aclaración humana o investigación profunda. Un orquestador coordina un plan, investigadores concurrentes y redacción. El diagrama integra fuentes, archivos de investigación, estado compartido y un sandbox.',
          },
          {
            title: 'OpenShell y los permisos de ejecución',
            text: 'El diagrama separa un plano de control con políticas y un plano de ejecución aislado. Un supervisor media el acceso a red y credenciales para conectar la carga con servicios autorizados. Este control opera sobre acciones del sistema.',
          },
        ],
      },
      {
        id: 'limites',
        title: 'Observabilidad, costo y límites',
        source: 'Diapositivas 20–25',
        paragraphs: [
          'La presentación plantea instrumentar llamadas al modelo, herramientas y errores con trazas como las de OpenTelemetry. Para optimizar sugiere medir calidad, latencia y costo por tarea completada, ajustar el contexto, usar caché y elegir modelos según el paso.',
          'La tabla de destinos sirve para tomar decisiones cualitativas. Cuotas, regiones, memoria y compatibilidad de GPU condicionan cada despliegue. Las notas piden validar el alcance de capacidades como Agent Substrate y la disponibilidad de herramientas como NeMo Switchyard.',
        ],
      },
      {
        id: 'aplicacion',
        title: 'Aplicación y reflexión',
        perspective: 'academic',
        paragraphs: [
          'Para un proyecto académico que recibe consultas de documentos, podemos versionar el contrato de herramientas y medirlo antes de elegir una plataforma. Una API de inferencia separada facilita comparar modelos sin rediseñar el flujo del agente.',
          'La decisión de migrar cobra sentido cuando existe una necesidad concreta, como privacidad de red, concurrencia o control de recursos. Conviene conservar casos representativos y comparar el comportamiento antes y después.',
        ],
      },
      {
        id: 'conclusion',
        title: 'Aprendizajes y conclusión',
        source: 'Diapositivas 24–29',
        paragraphs: [
          'El punto de partida es la opción que el equipo puede operar. El agente conserva parte de su lógica al cambiar el entorno, mientras que identidad, persistencia y despliegue exigen adaptaciones. La charla cierra volviendo a la independencia entre ejecución e inferencia.',
        ],
      },
    ],
    terms: [
      {
        term: 'Runtime',
        definition:
          'Entorno que ejecuta la lógica, las herramientas y el ciclo de vida del agente.',
      },
      {
        term: 'Inferencia',
        definition:
          'Ejecución de un modelo sobre una entrada para producir una predicción o una salida.',
      },
      {
        term: 'Blueprint',
        definition:
          'Flujo de referencia reutilizable con código, arquitectura y documentación que se adapta al caso de uso.',
      },
      {
        term: 'Sandbox',
        definition:
          'Entorno aislado donde las capacidades de un proceso se limitan mediante controles de infraestructura.',
      },
      {
        term: 'OpenTelemetry',
        definition:
          'Estándares y herramientas abiertas para instrumentar trazas, métricas y registros.',
      },
    ],
    activity: {
      kind: 'scenarios',
      title: 'Qué entorno encaja con tu caso',
      description: 'Explora las tres arquitecturas orientativas de las diapositivas 24 y 25.',
      scenarios: [
        {
          label: 'Operación gestionada',
          title: 'Agent Runtime',
          description:
            'La lógica del agente y la evaluación son la prioridad. Las sesiones y la memoria pueden quedar a cargo del entorno gestionado.',
          facts: [
            { label: 'Ejecución', value: 'ADK en Agent Runtime' },
            { label: 'Inferencia de ejemplo', value: 'Gemini API' },
          ],
        },
        {
          label: 'Contenedor propio',
          title: 'Cloud Run',
          description:
            'El equipo controla sus imágenes y separa el agente, el servidor MCP y el servicio de inferencia según los requisitos de cada uno.',
          facts: [
            { label: 'Ejecución', value: 'Servicios en Cloud Run' },
            { label: 'Inferencia de ejemplo', value: 'Servidor compatible con GPU' },
          ],
        },
        {
          label: 'Plataforma a medida',
          title: 'GKE',
          description:
            'Un equipo de plataforma opera Kubernetes para controlar redes, GPUs, escalado y comunicación con agentes de otros entornos.',
          facts: [
            { label: 'Ejecución', value: 'Agentes detrás de un gateway' },
            { label: 'Inferencia de ejemplo', value: 'NIM con GPUs' },
          ],
        },
      ],
    },
  },
}
