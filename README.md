![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![TypeScript](https://shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=TypeScript&logoColor=FFF) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)

# ⚛️ Panel Universitario — React + TypeScript (Módulo 3)

> Interfaz web fuertemente tipada con tabla de datos genérica editable y utilidades de fechas externas.

Aplicación frontend desarrollada con **React**, **TypeScript** y **Vite** como cierre de la serie de laboratorios de arquitectura estricta. Implementa un componente reutilizable `DataTable<T>`, edición de filas mediante tipos de utilidad (`Partial<T>`) e integración tipada de la librería externa **`date-fns`**.

| Recurso | URL |
| :--- | :--- |
| Repositorio | [GitHub](https://github.com/AntonicoG/react) |

---

## Características

* **Tabla de datos genérica (`DataTable<T>`):** Componente reutilizable que acepta cualquier entidad con propiedad `id` y valida las columnas en tiempo de compilación mediante `keyof T`.
* **Edición en línea con `Partial<T>`:** Gestión del estado temporal de edición permitiendo modificar campos de forma parcial antes de guardar o cancelar los cambios.
* **Cálculo de fechas tipado (`date-fns`):** Función utilitaria `calcularDiferenciaDias(fechaInicio, fechaFin): number` para mostrar los días transcurridos desde el inicio de curso.
* **Verificación estricta sin emisión:** Comprobación completa del tipado en todo el proyecto con `npx tsc --noEmit` (0 errores).
* **Documentación final:** Análisis comparativo en `docs/arquitectura-final.md` sobre cómo los genéricos, uniones discriminadas, `never` y `Partial<T>` reducen errores en *runtime*.

---

## Tecnologías

| Frontend | Uso |
| :--- | :--- |
| React | Biblioteca de interfaz de usuario y gestión de estado (`useState`) |
| TypeScript | Tipado estricto de props, estados, `keyof T` y `Partial<T>` |
| Vite | Entorno de desarrollo rápido y empaquetado (`react-ts`) |

| Auxiliares | Uso |
| :--- | :--- |
| `date-fns` | Cálculo de diferencias entre fechas con tipos integrados |
| ESLint | Análisis estático de código y buenas prácticas de React |
| Git & GitHub | Control de versiones |

---

## Estructura del proyecto

```text
react/
├── docs/
│   └── arquitectura-final.md   # Defensa técnica: TypeScript vs JavaScript
├── src/
│   ├── components/
│   │   └── DataTable.tsx       # Componente genérico DataTable<T> con edición Partial<T>
│   ├── utils/
│   │   └── date-utils.ts       # Utilidad calcularDiferenciaDias con date-fns
│   ├── App.tsx                 # Panel principal y datos de prueba
│   └── main.tsx                # Punto de entrada de React
├── index.html                  # Documento HTML base
├── package.json                # Dependencias y scripts
├── tsconfig.json               # Configuración de TypeScript
├── vite.config.ts              # Configuración de Vite
└── README.md                   # Documentación del repositorio
```

---

## Descargar y ejecutar

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/AntonicoG/react.git
   cd react
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

3. **Verificar tipos con TypeScript (sin compilar):**

   ```bash
   npx tsc --noEmit
   ```

4. **Arrancar el servidor de desarrollo:**

   ```bash
   npm run dev
   ```
   La aplicación quedará disponible en `http://localhost:5173/`.

---

*Desarrollado por **Antonio G.** — Módulo 3 (React + TypeScript) — 2026*
