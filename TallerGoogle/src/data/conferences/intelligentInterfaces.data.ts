import type { Conference } from '../../models/conferences/Conference.model'

export const intelligentInterfaces: Conference = {
  slug: 'interfaces-inteligentes',
  type: 'Conferencia',
  topic: 'interfaces',
  title: 'Interfaces que entienden lo que queremos hacer',
  shortTitle: 'Interfaces que entienden',
  speaker: {
    name: 'Agustin Barrientos',
    role: 'Ingeniero frontend, diseñador UI/UX y Google Developer Expert en Tecnologías Web',
  },
  summary:
    'Modelos de decisión para convertir la intención en acciones diseñadas, con umbrales que cambian según el costo de equivocarse.',
  concepts: [
    'Intención del usuario',
    'Modelos de decisión',
    'Umbral de confianza',
    'Experiencia de usuario',
  ],
  technologies: [
    'Decisions API de Chrome',
    'Gemini Decision 1',
    'Gemma',
    'EmbeddingGemma',
    'MediaPipe',
    'Jev',
  ],
  source: {
    title: 'Interfaces que entienden lo que queremos hacer · diapositivas de Bogotá',
    publisher: 'Agustin Barrientos · DevFest Bogotá 2026',
    kind: 'primary',
    url: 'https://agustinbarrientos.com/talks/interfaces-that-understand-what-we-want-to-do/2026-11-28/slides',
    note: '68 diapositivas del 28 de noviembre, desde la búsqueda de hotel hasta las demostraciones, la pregunta de cierre y los recursos.',
  },
  readings: [
    {
      title: 'Building Interfaces That Understand What We Want to Do',
      publisher: 'Agustin Barrientos · The Senior Eye',
      kind: 'related',
      url: 'https://agustinbarrientos.com/writing/senior-eye/interfaces-that-understand-what-we-want',
      note: 'Versión escrita de la charla con código, demos, metodología y datos del benchmark.',
    },
    {
      title: 'Explainer for the Decisions API',
      publisher: 'Google Chrome Built-in AI Team',
      kind: 'documentation',
      url: 'https://github.com/explainers-by-googlers/decisions-api',
      note: 'Propuesta técnica para decisiones locales en el navegador. Su explainer mantiene el estado experimental.',
    },
  ],
  report: {
    overview:
      'Una interfaz puede traducir lo que alguien escribe a filtros, advertencias o acciones concretas. El modelo de decisión puntúa las opciones definidas por el equipo. La interfaz aplica reglas de producto, decide cómo manejar la incertidumbre y conserva alternativas para quien usa el sistema.',
    sections: [
      {
        id: 'contexto',
        title: 'Problema y propósito',
        source: 'Introducción y bloque «Experiencia de usuario»',
        paragraphs: [
          'Las interfaces suelen obligar a la persona a aprender cómo se nombraron las acciones. Una búsqueda de hotel puede empezar con el deseo de oír el mar, descansar y viajar con un perro. La interfaz traduce esa intención a filtros del catálogo, como «frente al mar», «zona tranquila» y «acepta mascotas».',
          'La charla explora cuándo una clasificación semántica ayuda y cómo limitar sus efectos. El equipo define las opciones y escribe las respuestas posibles. Así puede revisar, traducir y probar cada acción incluso si cambia la interpretación del modelo.',
        ],
      },
      {
        id: 'conceptos',
        title: 'Conceptos y herramientas',
        source: 'Bloque «Qué es un modelo de decisión»',
        paragraphs: [
          'Un modelo de decisión recibe la entrada y las opciones del producto. La aplicación puede plantear una pregunta binaria, presentar varias categorías o pedir una puntuación en una escala. Un modelo generativo también puede escoger una categoría si se le restringe la salida, aunque el ejemplo inicial de la charla muestra un mayor costo y tiempo para esa configuración.',
          'En Bogotá, Barrientos presentó la Decisions API de Chrome como experimental y detrás de un flag. Una decisión local evita enviar el borrador al proveedor y reutiliza el modelo integrado en el navegador. MediaPipe representa otra opción local con descarga por sitio. Gemini Decision 1, OpenAI, Claude y Jev se discuten como alternativas en la nube.',
        ],
        notes: [
          {
            title: 'Cuándo basta una regla',
            text: 'El vencimiento de un cupón o un campo vacío se comprueban de forma determinista. En expresiones ambiguas, las mismas palabras pueden comunicar intenciones distintas y una clasificación semántica puede ser más útil.',
          },
          {
            title: 'Integración descrita en el artículo del autor',
            text: 'El artículo complementario propone definir el esquema, consultar la disponibilidad de DecisionModel, abrir una sesión y pedir una decisión. El código de producto usa las etiquetas y probabilidades para mostrar una acción definida de antemano.',
          },
        ],
      },
      {
        id: 'flujo',
        title: 'De la intención a una acción',
        source: 'Bloques «Cómo funciona» y «Cómo elegir el umbral»',
        diagram: {
          title: 'Interpretación, umbral y respuesta',
          description:
            'El modelo aporta una señal para la interfaz. Selecciona cada etapa para ver qué parte corresponde al código de producto.',
          steps: [
            {
              title: 'Intención',
              label: 'Lenguaje natural',
              description:
                'La persona escribe, habla o selecciona texto. El producto adjunta el contexto que necesita para interpretar la acción.',
            },
            {
              title: 'Decisión',
              label: 'Opciones diseñadas',
              description:
                'El modelo evalúa las opciones permitidas y entrega una etiqueta y probabilidades.',
            },
            {
              title: 'Reglas y umbral',
              label: 'Costo del error',
              description:
                'El código revisa confianza y restricciones. Si la señal es insuficiente o el contexto lo pide, solicita aclaración.',
            },
            {
              title: 'Interfaz',
              label: 'Acciones controladas',
              description:
                'El producto aplica filtros, ofrece un botón o muestra una confirmación. Las acciones manuales siguen disponibles.',
            },
          ],
        },
      },
      {
        id: 'casos',
        title: 'Tres demostraciones de la charla',
        source: 'Bloques de ejemplos 1–3',
        paragraphs: [
          'La sesión muestra tres usos con consecuencias distintas: la reacción de un personaje, una advertencia antes de enviar un mensaje y una sugerencia de calendario. Los filtros, las confirmaciones y las acciones disponibles se diseñan en la aplicación.',
        ],
        notes: [
          {
            title: 'Un guardia en un videojuego',
            text: 'El modelo elige una de siete reacciones y clasifica si el jugador respondió a la pregunta. Las reglas retienen decisiones como pedir quién lo envía si el guardia no lo conoce. En 140 frases de prueba, la diapositiva reporta para Gemma 4 un 67,2 % sin reglas y 87,1 % con ellas. En Gemini Decision 1 se obtuvieron 70,7 % y 87,9 %, respectivamente.',
          },
          {
            title: 'Advertencias en un canal público',
            text: 'El primer aviso aparece durante la redacción. Si la persona pulsa enviar, hay una confirmación que permite editar o continuar. Se consideran el mensaje, el canal y la audiencia. Los ejemplos de la charla usan umbrales del 98 % con Gemma 4 y del 70 % con Gemini Decision 1.',
          },
          {
            title: 'Acciones al seleccionar un comentario',
            text: 'Citar aparece de inmediato. El modelo puede añadir una acción de calendario si detecta una reunión. La charla muestra 0,03 s con EmbeddingGemma, 0,5 s con Gemini Decision 1 y 0,9 s con Gemma 4 para esa sugerencia.',
          },
        ],
      },
      {
        id: 'limites',
        title: 'Resultados, ventajas y límites',
        source: 'Tabla de modelos de la presentación y metodología del artículo del ponente',
        paragraphs: [
          'El ponente probó ocho modelos en cinco pruebas con 270.096 preguntas contabilizadas a lo largo de tres rondas. La tabla resume los puntajes de la ronda final. El artículo explica la selección de pruebas, el equipo de medición y la incertidumbre de las diferencias pequeñas.',
          'La calidad, la rapidez y la privacidad plantean decisiones distintas. Para elegir un umbral, el ponente propone probar entradas conocidas y observar la confianza de los errores. Un falso aviso repetido puede molestar y una sugerencia opcional puede tolerar mayor incertidumbre. Las cifras corresponden a las condiciones de esa prueba y al costo por millón que muestra la diapositiva.',
        ],
        table: {
          caption:
            'Resultados del benchmark del ponente. Costos estimados por un millón de decisiones en las condiciones de su prueba.',
          columns: ['Modelo', 'Ejecución', 'Puntaje', 'Tiempo', 'Costo en la prueba'],
          rows: [
            ['Gemma 4 en CPU', 'Local · Chrome', '41,1 %', '1,85 s', 'Sin cobro por llamada'],
            ['EmbeddingGemma', 'Local · Chrome', '21,3 %', '0,38 s', 'Sin cobro por llamada'],
            ['EmbeddingGemma 2', 'Local · MediaPipe', '32,3 %', '1,13 s', 'Sin cobro por llamada'],
            ['Gemma 4 31B', 'Nube', '49,3 %', '2,27 s', 'Solo modalidad gratuita'],
            ['Gemini Decision 1', 'Nube', '52,4 %', '0,31 s', 'USD 86'],
            ['Jev 1.14', 'Nube', '54,1 %', '0,20 s', 'USD 47'],
            ['GPT-6 Luna', 'Nube', '47,3 %', '0,28 s', 'USD 84'],
            ['Claude Haiku 5.5', 'Nube', '41,3 %', '0,96 s', 'USD 176'],
          ],
        },
      },
      {
        id: 'aplicacion',
        title: 'Aplicación y reflexión',
        perspective: 'academic',
        paragraphs: [
          'Una búsqueda académica puede usar lenguaje natural para sugerir filtros. Mostrar cuáles quedaron activos y permitir quitarlos facilita entender y corregir la interpretación. La búsqueda manual queda disponible en todo momento.',
          'Un conjunto de casos para revisar esta interfaz incluiría variantes locales del español, ironía, solicitudes con varias intenciones y entradas ambiguas. También mediría el tiempo hasta que la acción es visible y la frecuencia con que la persona la corrige.',
        ],
      },
      {
        id: 'conclusion',
        title: 'Aprendizajes y conclusión',
        source: 'Cierre y recursos de la presentación',
        paragraphs: [
          'Una interfaz puede adaptarse al lenguaje de la persona con acciones acotadas y comprobables. La arquitectura debe decidir dónde ocurre la inferencia, qué ocurre ante incertidumbre y cómo mantener una experiencia útil si la predicción llega tarde o falla.',
        ],
      },
    ],
    terms: [
      {
        term: 'Modelo de decisión',
        definition:
          'Modelo que puntúa alternativas de un conjunto definido por la aplicación para interpretar una entrada.',
      },
      {
        term: 'Umbral de confianza',
        definition: 'Valor mínimo exigido para aceptar una predicción o ejecutar una acción.',
      },
      {
        term: 'Fallback',
        definition:
          'Camino alternativo cuando el proveedor principal o una capacidad requerida no está disponible.',
      },
      {
        term: 'Latencia',
        definition: 'Tiempo entre una interacción y la disponibilidad del resultado.',
      },
    ],
    activity: {
      kind: 'threshold',
      title: 'Compara una regla con una decisión por intención',
      description:
        'Simulación educativa con datos locales. La frase irónica conserva las probabilidades de la presentación. El segundo ejemplo usa probabilidades ilustrativas. Puedes cambiar el umbral de la interfaz.',
      initialThreshold: 50,
      keywords: [
        { word: 'genial', label: 'Positivo' },
        { word: 'error', label: 'Negativo' },
      ],
      examples: [
        {
          label: 'Comentario irónico',
          message: 'Genial, otra demora.',
          options: [
            { label: 'Positivo', probability: 46 },
            { label: 'Negativo', probability: 41 },
            { label: 'Mixto', probability: 8 },
            { label: 'Neutro', probability: 5 },
          ],
        },
        {
          label: 'Problema sin palabra clave',
          message: 'El formulario lleva un rato sin dejarme avanzar.',
          options: [
            { label: 'Positivo', probability: 2 },
            { label: 'Negativo', probability: 86 },
            { label: 'Mixto', probability: 3 },
            { label: 'Neutro', probability: 9 },
          ],
        },
      ],
    },
  },
}
