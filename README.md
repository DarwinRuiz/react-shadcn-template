<!-- Badges -->

# react-shadcn-template 🚀

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)
[![pnpm](https://img.shields.io/badge/pnpm-%20-%23F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![React](https://img.shields.io/badge/React-%5E18-blue?logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-%5E4.0-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-%5E4.0-brightgreen?logo=vite&logoColor=white)](https://vitejs.dev/)

---

---

English (🇺🇸 / 🇬🇧)
:

Overview 🧭
:
`react-shadcn-template` is a lightweight starter template for building interfaces with React and TypeScript, optimized for Vite. It is designed as a base for admin panels and applications with common layouts (sidebar + top navigation) and provides a clear organization for components, pages and services.

Key features ✨
:

-   Modular and scalable structure.
-   Components and theme adapters centralized under `src/shadcn/ui`.
-   Example services and TypeScript contracts.
-   Ready-to-use development setup with HMR.

Quick commands
:

| Command            | Description                      |
| ------------------ | -------------------------------- |
| `pnpm install`     | Install dependencies             |
| `pnpm run dev`     | Start development server (HMR)   |
| `pnpm run build`   | Build production bundle          |
| `pnpm run preview` | Preview production build locally |

Project structure (summary) 📁
:
The source code is located in `src/` and is organized to separate the presentation layer (UI), views (pages) and data-access logic (services). Visual adapters and component wrappers are placed under `src/shadcn/ui`.

Technical summary 🛠️
:

-   Stack: React + TypeScript + Vite
-   Recommended package manager: `pnpm`
-   Pattern: components + pages + services (API)

Quick start ▶️
:

1. Clone the repository

```powershell
git clone <REPO_URL>
cd react-shadcn-template
```

2. Install dependencies and start

```powershell
pnpm install
pnpm run dev
```

Design notes
:

-   Clear separation between UI, views and services to make it easier to maintain and to replace the data layer when needed.
-   `shadcn` is used as the base component collection; its adapters are centralized so visual changes do not affect business logic.

---

Español (ES)
:

Descripción general 🧭
:
`react-shadcn-template` es una plantilla ligera para crear interfaces con React y TypeScript, optimizada para Vite. Está pensada como base para paneles administrativos y aplicaciones con layouts comunes (sidebar + top navigation) y ofrece una organización clara para componentes, páginas y servicios.

Características principales ✨
:

-   Estructura modular y escalable.
-   Componentes y adaptaciones centralizadas en `src/shadcn/ui`.
-   Lista de ejemplo de servicios y contratos TypeScript.
-   Configuración lista para desarrollo con HMR.

Vista rápida — Comandos útiles
:
| Comando | Descripción |
|---|---|
| `pnpm install` | Instala dependencias |
| `pnpm run dev` | Inicia servidor de desarrollo (HMR) |
| `pnpm run build` | Genera la build de producción |
| `pnpm run preview` | Previsualiza la build localmente |

Estructura (resumen) 📁
:
El código fuente principal está en `src/` y está organizado para separar claramente la capa de presentación (UI), las vistas (páginas) y la lógica de acceso a datos (servicios). También contiene `src/shadcn/ui` para adaptaciones visuales y wrappers.

Resumen técnico 🛠️
:

-   Stack: React + TypeScript + Vite
-   Gestor recomendado: `pnpm`
-   Patrón: componentes + páginas + servicios (API)

Quick start ▶️
:

1. Clonar el repositorio

```powershell
git clone <REPO_URL>
cd react-shadcn-template
```

2. Instalar dependencias y arrancar

```powershell
pnpm install
pnpm run dev
```

Notas sobre diseño y decisiones
:

-   Separación clara entre UI, vistas y servicios para facilitar mantenibilidad y cambios en la capa de datos.
-   `shadcn` se usa como colección base y sus adaptaciones están centralizadas para permitir cambios visuales sin tocar lógica de negocio.

---
