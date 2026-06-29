# Programación con Agentes de IA

> Repositorio del curso **DEV IA Agentes**: ejercicios prácticos, configuraciones y proyectos construidos mediante programación asistida por agentes de inteligencia artificial.

## 📋 Descripción

Este repositorio documenta mi proceso de aprendizaje en el curso de **Programación con Agentes de IA**, enfocado en el diseño, configuración y uso de agentes autónomos para tareas de desarrollo de software. Incluye configuraciones de agentes, *skills* personalizadas y proyectos de aplicación práctica que demuestran flujos de trabajo asistidos por IA de principio a fin.

## 🎯 Objetivos del curso

- Comprender el funcionamiento de los agentes de IA aplicados a la programación.
- Configurar y personalizar agentes mediante archivos de contexto (`AGENTS.md`) y *skills* reutilizables.
- Practicar flujos de trabajo donde el agente asiste en la planificación, escritura y revisión de código.
- Construir proyectos funcionales que evidencien el uso real de estas herramientas.

## 📂 Estructura del repositorio

```
├── .agents/
│   └── skills/
│       └── frontend-design/      # Skill personalizada para diseño frontend
├── .opencode/
│   └── commands/                 # Comandos configurados para el agente (OpenCode)
├── timeline-predictions/         # Proyecto: línea de tiempo interactiva
├── AGENTS.md                     # Contexto y convenciones del proyecto para agentes
├── AGENTS_TEMPLATE.MD            # Plantilla base para definir agentes
├── index.html                    # Página principal del proyecto de línea de tiempo
├── opencode.json                 # Configuración del agente OpenCode
└── skills-lock.json              # Registro de versiones de las skills instaladas
```

## 🛠️ Tecnologías y herramientas

- **OpenCode** — agente de IA para tareas de desarrollo (configuración, comandos y *skills*).
- **HTML5 / CSS3** — maquetación e interfaces de los proyectos.
- **TypeScript** — lógica y tipado en los componentes interactivos.
- Sistema de **skills** y archivos `AGENTS.md` para dar contexto y reglas de trabajo al agente.

## 🚀 Proyectos destacados

### Línea de tiempo: Predicciones vs. Realidad
Página interactiva (`index.html`) que recopila declaraciones públicas de líderes de la industria tecnológica sobre el futuro de la programación, contrastadas con datos verificables sobre lo que realmente ocurrió. Construida con scroll progresivo, animaciones de revelado y diseño editorial responsive.

## 📖 Sobre los archivos `AGENTS.md`

Este repositorio utiliza el estándar `AGENTS.md` para proporcionar contexto persistente a los agentes de IA: convenciones del proyecto, comandos clave y guías de trabajo, de forma que cualquier agente que opere sobre el código entienda las reglas del juego antes de actuar.

## 👤 Autor

**Andrés Giraldo Ramírez** ([@giralrez](https://github.com/giralrez))
Software Engineer en transición hacia Data Analytics, ML y Data Engineering.

## 📄 Licencia

Este repositorio tiene fines educativos, en el marco del curso de Programación con Agentes de IA.
