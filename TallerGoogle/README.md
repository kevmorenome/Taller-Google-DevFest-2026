# Cuaderno DevFest · Bogotá 2026

SPA académica sobre el taller y las tres conferencias a las que asistió el equipo el 28 de noviembre de 2026 en la Universidad de La Sabana, Chía. Los informes conectan la coordinación de agentes de IA, la infraestructura de ejecución, los modelos de decisión en interfaces y la evaluación de sistemas en producción. El cuaderno es un proyecto académico independiente.

**Equipo** · Gonzalo García, Kevin Moreno y Vannesa Castañeda.

## Ejecutar y verificar

Se requiere Node.js 22.13 o posterior dentro de la rama 22, o Node.js 24 o posterior.

```sh
npm ci
npm run dev
```

Abre la URL que imprime Vite. La aplicación usa datos, tipografías y recursos multimedia locales. Los enlaces bibliográficos abren las fuentes en sus sitios originales.

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run preview
```

La compilación ejecuta `tsc` con modo estricto y genera `dist/`. `npm run format` aplica Prettier. En el despliegue de clase, el servidor debe entregar `index.html` para las rutas internas y servir los archivos estáticos normalmente. Si se publica bajo un subdirectorio, compila con `npm run build -- --base=/nombre-del-repositorio/` y configura el mismo prefijo en el servidor.

## Rutas

| Ruta                                    | Contenido                                      |
| --------------------------------------- | ---------------------------------------------- |
| `/`                                     | Bienvenida, equipo y mapa de sesiones          |
| `/conferencias`                         | Explorador y filtros                           |
| `/conferencias/granja-de-agentes`       | Granja de Agentes                              |
| `/conferencias/laptop-a-la-nube`        | Tu agente, de tu laptop a la nube              |
| `/conferencias/interfaces-inteligentes` | Interfaces que entienden lo que queremos hacer |
| `/conferencias/evaluacion-de-agentes`   | El juez también se equivoca                    |
| `/multimedia`                           | Evidencias del evento                          |
| `/conclusiones`                         | Síntesis académica                             |
| `/referencias`                          | Fuentes originales y lecturas complementarias  |

## Arquitectura

| Ruta en `src/`                | Responsabilidad                                                                              |
| ----------------------------- | -------------------------------------------------------------------------------------------- |
| `components/`                 | Vistas por dominio, componentes compartidos y CSS Modules                                    |
| `context/`                    | Búsqueda y filtros de conferencias, filtros de evidencias y visor global                     |
| `data/`                       | Informes, fuentes, actividades, equipo, síntesis y metadatos opcionales                      |
| `models/`                     | Tipos para conferencias, informes, referencias, equipo y evidencias                          |
| `services/multimedia/`        | Detección de archivos con el `import.meta.glob()` tipado de Vite y construcción del catálogo |
| `hooks/`, `routes/`, `utils/` | Tema, título, progreso de lectura, rutas y funciones de búsqueda                             |
| `styles/`                     | Tipografías locales, variables, normalización y estilos comunes                              |

Los informes tienen índice y progreso de lectura, diagramas, glosario, fuentes y evidencias de su sesión. Las actividades usan datos locales. La comparación de decisiones en interfaces está identificada como simulación educativa. El tema inicial sigue el sistema y el selector de la barra recuerda el tema que se elija.

## Evidencias y carga automática

Añade archivos en `src/assets/images/<grupo>/` o `src/assets/videos/<grupo>/`. Usa `intro` para el registro general y el slug del informe para una sesión. Se admiten `jpg`, `jpeg`, `png`, `webp`, `mp4`, `webm` y `mov`. La reproducción depende del códec que admita el navegador. Las tarjetas de video posponen la carga del archivo hasta que se abre el visor.

Puedes añadir un archivo `.vtt` con el mismo nombre base al lado de un video para activar subtítulos, o una miniatura JPEG en `src/assets/posters/<grupo>/` con la misma ruta relativa y el sufijo `.jpg` agregado al nombre del video. `src/data/multimedia/media.data.ts` permite describir una evidencia, elegir la foto destacada de una sesión o enlazar una copia del archivo. Los archivos sin metadatos se titulan con su tipo, posición y sesión. El visor alerta cuando el archivo no se puede mostrar.

### Inventario conservado

Se compararon los nombres y las huellas SHA-256 de los **44 archivos de fotografía y 9 de video** del ZIP con los archivos integrados. La galería ofrece **42 fotografías y 7 videos únicos**. Las cuatro copias idénticas originales se conservan en subcarpetas `copies/` y se descargan desde la evidencia que comparten. Las miniaturas se extrajeron de los videos originales y están fuera del inventario.

| Grupo verificado            | Fotos únicas | Videos únicos |
| --------------------------- | -----------: | ------------: |
| Bienvenida y evento general |            4 |             0 |
| Granja de Agentes           |           22 |             2 |
| De la laptop a la nube      |            2 |             1 |
| Interfaces que entienden    |            7 |             4 |
| El juez también se equivoca |            7 |             0 |

- Dos fotos repetidas en la carpeta de interfaces muestran diapositivas de evaluación y se asocian con el informe de Ana María Rincón.
- `video2.mp4` y `video3.mp4` contienen los mismos bytes. `video5.mp4` coincide con el video archivado en la carpeta de evaluación. Los fotogramas de ese clip confirman que corresponde a la demostración de interfaces de Agustin Barrientos.
- La carpeta `videos/granja-de-agentes/preguntas/` conserva la ronda de preguntas a Nikol Vannesa Castañeda como evidencia independiente dentro del informe y como video en el catálogo general.

## Editar los informes

Cada sesión tiene datos propios en `src/data/conferences/`. Modifica el resumen, las secciones, los términos o la actividad de la sesión para actualizar su vista. `perspective: 'field-notes'` identifica observaciones del evento y `perspective: 'academic'` identifica análisis del equipo. Los slugs y los IDs de las secciones mantienen los enlaces directos.

### Material original y alcance de la revisión

- Se revisaron el README, el cuaderno de ADK con sus resultados ilustrativos y el código de la demostración de EXOPHOS. El sitio de la demo devolvió 404 durante la revisión. La atribución del ponente y el ejercicio bancario proceden de los registros del equipo. [Repositorio de Granja de Agentes](https://github.com/GDE-AppSheet/Granja-de-Agentes)
- Se revisaron las 29 diapositivas de Juan Pablo Guerra, sus notas y el diagrama de Deep Researcher. La presentación se acredita a Build with AI Bogotá 2026. [Presentación de la laptop a la nube](https://tu-agente-bogota.vercel.app/#/01-portada)
- Se revisaron las 68 diapositivas de Bogotá y el artículo de Agustin Barrientos para verificar los modelos, las demostraciones y la metodología de su benchmark. [Diapositivas de interfaces](https://agustinbarrientos.com/talks/interfaces-that-understand-what-we-want-to-do/2026-11-28/slides) · [Artículo del ponente](https://agustinbarrientos.com/writing/senior-eye/interfaces-that-understand-what-we-want)
- Se revisaron las 25 páginas de _El juez también se equivoca — versión GDG_, de Ana María Rincón (Provectus), incluidos los gráficos y los diagramas. La referencia está incluida en el informe. Cuando se autorice la distribución del PDF, guarda la copia en `public/material/` y añade su ruta `source.url` en `agentEvaluation.data.ts` para habilitar la consulta.

El código, el lockfile y las evidencias están preparados para incorporar al repositorio [GonzaloG950/Evento_Google](https://github.com/GonzaloG950/Evento_Google), que requiere permisos de escritura del equipo.
