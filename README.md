# Backcard

Boilerplate académico que explica paso a paso cómo configurar un proyecto backend con **Node.js**, **TypeScript**, **Express.js** y **Prisma**, organizado bajo una arquitectura **feature-based**.

---

## Tabla de contenidos

1. [Descripción](#descripción)
2. [Tecnologías](#tecnologías)
3. [Requisitos previos](#requisitos-previos)
4. [Instalación](#instalación)
5. [Scripts disponibles](#scripts-disponibles)
6. [Estructura del proyecto](#estructura-del-proyecto)
7. [Arquitectura feature-based](#arquitectura-feature-based)
8. [Configuración de TypeScript](#configuración-de-typescript)
9. [Configuración de Prisma](#configuración-de-prisma)

---

## Descripción

**Backcard** es un proyecto de referencia para estudiantes y desarrolladores que quieren aprender a montar una API REST con buenas prácticas desde cero. Cubre:

- Configuración de TypeScript sobre Node.js
- Servidor HTTP con Express.js
- ORM con Prisma para la capa de datos
- Organización del código por funcionalidades (feature-based)

---

## Tecnologías

| Herramienta     | Versión mínima | Rol                          |
|-----------------|----------------|------------------------------|
| Node.js         | 18+            | Runtime                      |
| TypeScript      | 5+             | Tipado estático              |
| Express.js      | 5+             | Framework HTTP               |
| Prisma          | 6+             | ORM / acceso a base de datos |
| ts-node-dev     | 2+             | Recarga en desarrollo        |

---

## Requisitos previos

- [Node.js](https://nodejs.org/) >= 18
- npm >= 9
- Una base de datos compatible con Prisma (PostgreSQL, MySQL, SQLite, etc.)

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd backcards

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de variables de entorno
cp .env.example .env
# Editar .env con la cadena de conexión a tu base de datos

# 4. Generar el cliente de Prisma
npx prisma generate

# 5. Ejecutar las migraciones
npx prisma migrate dev
```

---

## Scripts disponibles

| Script       | Comando            | Descripción                              |
|--------------|--------------------|------------------------------------------|
| Desarrollo   | `npm run dev`      | Inicia el servidor con recarga automática|
| Compilar     | `npm run build`    | Compila TypeScript a `dist/`             |
| Producción   | `npm start`        | Ejecuta el código compilado              |

---

## Estructura del proyecto

```
src/
├── config/           # Variables de entorno y configuración global
├── middlewares/      # Middlewares reutilizables (auth, errores, etc.)
├── modules/          # Funcionalidades de la aplicación (feature-based)
│   ├── auth/
│   ├── cards/
│   │   ├── card.controller.ts
│   │   ├── card.repository.ts
│   │   ├── card.routes.ts
│   │   └── card.service.ts
│   └── users/
│       ├── user.controller.ts
│       ├── user.repository.ts
│       ├── user.routes.ts
│       └── user.service.ts
└── utils/            # Helpers y utilidades compartidas
```

---

## Arquitectura feature-based

En lugar de agrupar el código por tipo técnico (`controllers/`, `services/`, etc.), se agrupa por **funcionalidad de negocio**. Cada módulo es autónomo y contiene todas las capas necesarias:

```
modules/users/
├── user.routes.ts      → Define los endpoints del módulo
├── user.controller.ts  → Recibe la petición HTTP y devuelve la respuesta
├── user.service.ts     → Contiene la lógica de negocio
└── user.repository.ts  → Interactúa con la base de datos vía Prisma
```

**Flujo de una petición:**

```
Request → routes → controller → service → repository → DB
```

Este patrón facilita la escalabilidad: añadir una nueva funcionalidad implica crear una nueva carpeta dentro de `modules/` sin tocar el resto del código.

---

## Configuración de TypeScript

El archivo `tsconfig.json` usa las siguientes opciones clave:

| Opción                       | Valor       | Propósito                                   |
|------------------------------|-------------|---------------------------------------------|
| `rootDir`                    | `./src`     | Carpeta raíz del código fuente              |
| `outDir`                     | `./dist`    | Carpeta de salida del compilador            |
| `module`                     | `nodenext`  | Resolución de módulos compatible con Node   |
| `target`                     | `esnext`    | Versión de JavaScript de salida             |
| `sourceMap`                  | `true`      | Genera source maps para depuración          |
| `noUncheckedIndexedAccess`   | `true`      | Tipado estricto en accesos por índice       |
| `exactOptionalPropertyTypes` | `true`      | Diferencia entre propiedad ausente y `undefined` |

---

## Configuración de Prisma

1. **Inicializar Prisma** (solo la primera vez):
   ```bash
   npx prisma init
   ```

2. **Definir el esquema** en `prisma/schema.prisma`:
   ```prisma
   model User {
     id    Int    @id @default(autoincrement())
     email String @unique
     name  String
   }
   ```

3. **Aplicar cambios a la base de datos:**
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Usar el cliente en el repositorio:**
   ```typescript
   import { PrismaClient } from '@prisma/client';
   const prisma = new PrismaClient();

   export const findAllUsers = () => prisma.user.findMany();
   ```
