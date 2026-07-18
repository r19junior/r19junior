# Portafolio Profesional 2026 — Juan Rodrigo Callo Huayna

![Astro 5](https://img.shields.io/badge/Astro%205-0C1222?style=for-the-badge&logo=astro&logoColor=FF5D01)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS%20v4-030712?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![TypeScript Strict](https://img.shields.io/badge/TypeScript%205-0F172A?style=for-the-badge&logo=typescript&logoColor=3178C6)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG%202.2%20AA-Accessible-059669?style=for-the-badge&logo=w3c&logoColor=white)

Portafolio web profesional de alto rendimiento diseñado y desarrollado específicamente para **Juan Rodrigo Callo Huayna**, estudiante de **Ciencia de la Computación** en la **Universidad Católica San Pablo (UCSP)** en Arequipa, Perú.

Este proyecto ha sido concebido desde cero bajo una **arquitectura de fuente única de verdad (Single Source of Truth)** en TypeScript, empleando el marco de trabajo **Astro 5** en modo estático por defecto (con soporte para endpoints serverless), estilizado con **Tailwind CSS v4** e inspirado visualmente en entornos de terminal, bajo nivel, estructuras de datos algorítmicas (`HNSW`, `Kd-Tree`, `BKD`) y ciencia de datos.

---

## 📋 Índice de Contenidos

1. [Filosofía Arquitectónica y Estética](#-filosofía-arquitectónica-y-estética)
2. [Características Clave del Portafolio](#-características-clave-del-portafolio)
3. [Fuente Única de Verdad (`src/data/portfolio.ts`)](#-fuente-única-de-verdad-srcdataportfoliots)
4. [Estructura del Repositorio y Catálogo de Componentes](#-estructura-del-repositorio-y-catálogo-de-componentes)
5. [Guía Rápida de Personalización para Juan Rodrigo](#-guía-rápida-de-personalización-para-juan-rodrigo)
   - [Actualizar Foto de Perfil y Currículum (CV PDF)](#1-actualizar-foto-de-perfil-y-currículum-cv-pdf)
   - [Gestionar Correo Oficial y las 8 Redes Públicas](#2-gestionar-correo-oficial-y-las-8-redes-públicas)
   - [Añadir o Modificar Proyectos y Métricas Reales](#3-añadir-o-modificar-proyectos-y-métricas-reales)
   - [Actualizar Habilidades por Nivel de Uso Real](#4-actualizar-habilidades-por-nivel-de-uso-real)
6. [Componente Modular `SocialLinks.astro`](#-componente-modular-sociallinksastro)
7. [Consola Interactiva y Endpoints Serverless](#-consola-interactiva-y-endpoints-serverless)
8. [Comandos CLI de Desarrollo y Validación Estricta](#-comandos-cli-de-desarrollo-y-validación-estricta)
9. [SEO Técnico, JSON-LD `Person` y Accesibilidad (WCAG)](#-seo-técnico-json-ld-person-y-accesibilidad-wcag)
10. [Guía de Despliegue a Producción](#-guía-de-despliegue-a-producción)

---

## 🏛️ Filosofía Arquitectónica y Estética

* **Estética "Terminal & Low-Level Engineering"**: El diseño rechaza las plantillas genéricas corporativas. Emplea un esquema de color profundo (`#030712` como base de fondo, `#0f172a` en paneles), tipografías monoespaciadas (`font-code`) y de interfaz moderna (`font-sans`), combinadas con acentos en cian brillante (`#22d3ee`), esmeralda y violeta para evocar consolas de programación de bajo nivel e ingeniería vectorial.
* **Bento Grid Adaptable**: Los proyectos y secciones se organizan modularmente en una grilla CSS responsiva de 12 columnas. El proyecto estrella (como el índice vectorial en C++) ocupa el ancho completo para otorgarle el máximo impacto visual y jerárquico.
* **Cero Librerías de UI Pesadas**: No se cargan librerías de componentes en tiempo de ejecución (`React`, `Vue` o `Svelte` no son necesarios en el bundle del cliente). Todas las transiciones, copias al portapapeles y menús móviles están implementados con **Astro Islands** (JavaScript/TypeScript nativo ultraligero).

---

## ⭐ Características Clave del Portafolio

1. **Gestión 100% Centralizada (`src/data/portfolio.ts`)**: Ningún componente `.astro` contiene texto duro (*hardcoded*), correos electrónicos, ni enlaces manuales. Modificar un dato en `portfolio.ts` actualiza instantáneamente el Hero, la sección de Contacto, el Footer y los metadatos SEO.
2. **Métricas Verificables en Proyectos**: Las tarjetas de proyectos integran visualizadores de rendimiento exacto, como latencias comparativas (`0.0046s` vs `0.0009s`) o consumo de memoria y disco (`132.81 KB` del índice BKD).
3. **Clasificación Honesta de Habilidades**: Se eliminaron las tradicionales barras de porcentaje engañosas (e.g., "95% C++"). Las habilidades se dividen en 5 dominios y se clasifican en 3 niveles éticos de experiencia:
   - ⚡ **Utilizado en proyectos** (Dominio práctico comprobable en repositorios).
   - 🔄 **En aprendizaje activo** (Tecnologías en adopción formal actual).
   - 🔬 **Interés / Investigación** (Exploración teórica y académica).
4. **Copia Rápida en 1 Clic (One-Click Copy) y `mailto:`**: La sección de contacto ofrece dos flujos paralelos para comunicarse con `rodri19calhu@gmail.com`:
   - Copia directa al portapapeles con feedback visual en el botón (`Copiar correo` → `Correo copiado`) y anuncio de voz para lectores de pantalla mediante `aria-live="polite"`.
   - Botón `Enviar correo` que ejecuta el cliente nativo de correo del dispositivo.
5. **Consola Vectorial en Vivo (`/api/benchmark`)**: Simulación interactiva que ejecuta consultas en el índice HNSW/BKD informando recall y tiempo de respuesta en milisegundos.
6. **Degradación Elegante en Ficheros (`/public/`)**: Si el archivo PDF de currículum o la foto de perfil no se encuentran subidos, el sistema oculta dinámicamente el botón de descarga en el Hero para no generar enlaces rotos 404, y renderiza un nodo vectorial con las iniciales `JRC`.

---

## 📦 Fuente Única de Verdad (`src/data/portfolio.ts`)

El archivo **`src/data/portfolio.ts`** define todas las interfaces TypeScript estables y exporta los objetos que alimentan la interfaz:

| Contrato / Constante | Descripción | Ejemplo de Campos |
| :--- | :--- | :--- |
| `PERSONAL_INFO` | Información general de Juan Rodrigo, ubicación, carrera y rutas de activos. | `fullName`, `roleTitle`, `email`, `cvPath`, `availabilityBadge`. |
| `email` | String exacto con el correo oficial importado por componentes. | `"rodri19calhu@gmail.com"` |
| `socialLinks` | Arreglo tipado `SocialLink[]` con las 8 redes públicas oficiales divididas por categoría. | `category: "professional" \| "social"`, `url`, `username`, `icon`. |
| `PROJECTS` | Arreglo `Project[]` que alimenta el Bento Grid principal. | `metrics: [{ label, value }]`, `status`, `repository`, `technologies`. |
| `FUTURE_PROJECTS` | Propuestas de laboratorio y algoritmos en fase conceptual. | `status: "concepto" \| "investigacion" \| "planificado"`. |
| `SKILL_CATEGORIES` | Las 5 categorías de ingeniería y sus ítems clasificados. | `skills: [{ name, level, description }]`. |
| `EDUCATION_HISTORY` | Historial universitario en la UCSP y logros académicos. | `degree`, `institution`, `keyCourses: string[]`. |
| `EXPERIENCE_HISTORY`| Cargos de liderazgo estudiantil, representación y docencia. | `role`, `organization`, `period`, `achievements`. |

---

## 📂 Estructura del Repositorio y Catálogo de Componentes

```text
D:\Trabajo\Portafolio
├── public/
│   ├── favicon.svg
│   ├── cv-juan-rodrigo-callo.pdf        <-- [COLOCAR AQUÍ TU CV EN PDF]
│   └── images/
│       ├── profile.webp                 <-- [COLOCAR AQUÍ TU FOTO WEB/PNG]
│       └── vector_db_dashboard_...png   <-- [Capturas o mockups de proyectos]
├── src/
│   ├── components/
│   │   ├── Header.astro                 # Barra superior fija y enlaces de navegación
│   │   ├── MobileMenu.astro             # Menú desplegable para móviles (WCAG)
│   │   ├── Hero.astro                   # Presentación + Avatar JRC / Terminal HNSW
│   │   ├── About.astro                  # Narrativa personal y pilares técnicos
│   │   ├── Expertise.astro              # Las 6 áreas clave de especialidad
│   │   ├── Experience.astro             # Experiencia en liderazgo y comunidad UCSP
│   │   ├── Projects.astro               # Contenedor del Bento Grid de proyectos
│   │   ├── ProjectCard.astro            # Tarjeta de proyecto con botones de código/demo
│   │   ├── ProjectMetrics.astro         # Grilla de métricas cuantitativas en tarjeta
│   │   ├── BackendDemo.astro            # Interfaz de consola interactiva en tiempo real
│   │   ├── FutureProjects.astro         # Sección de ideas, laboratorio y propuestas
│   │   ├── Skills.astro                 # Renderizador de habilidades por dominio y nivel
│   │   ├── Education.astro              # Línea de tiempo de formación académica
│   │   ├── Contact.astro                # Tarjeta de copia rápida de correo y redes
│   │   ├── SocialLinks.astro            # Componente universal de redes segmentadas
│   │   ├── SectionHeader.astro          # Cabecera estandarizada para todas las secciones
│   │   ├── TechBadge.astro              # Insignia monoespaciada para etiquetas/stack
│   │   └── Footer.astro                 # Pie de página y bloque "Más redes"
│   ├── data/
│   │   └── portfolio.ts                 # FUENTE ÚNICA DE VERDAD (Tipos y Datos)
│   ├── layouts/
│   │   └── Layout.astro                 # Plantilla raíz, metadatos SEO y JSON-LD
│   ├── pages/
│   │   ├── api/
│   │   │   ├── benchmark.ts             # Endpoint serverless que simula peticiones BKD
│   │   │   └── contact.ts               # Endpoint serverless para procesar formularios
│   │   ├── index.astro                  # Página de inicio (compone las 11 secciones)
│   │   └── 404.astro                    # Página de error algorítmica 404 BKD-Tree
│   └── styles/
│       └── global.css                   # Configuración global de Tailwind v4 y variables
├── astro.config.mjs                     # Configuración de Astro 5 y adaptador de Vite
├── package.json                         # Scripts y dependencias (astro, tailwindcss)
├── tsconfig.json                        # Configuración estricta de TypeScript
└── README.md                            # Documentación técnica maestra (este archivo)
```

---

## 🛠️ Guía Rápida de Personalización para Juan Rodrigo

### 1. Actualizar Foto de Perfil y Currículum (CV PDF)
* **Para activar el botón "Descargar CV" en el Hero**:
  Guarda tu documento PDF con el nombre exacto `cv-juan-rodrigo-callo.pdf` dentro de la carpeta `/public/`. El componente `Hero.astro` verifica automáticamente en tiempo de compilación/servidor si el archivo existe (`fs.existsSync`). Si lo detecta, el botón aparece; si lo eliminas, el botón desaparece sin generar enlaces rotos.
* **Para mostrar tu fotografía real**:
  Coloca tu imagen (preferentemente en formato `.webp` o `.png` de alta resolución recortado en cuadrado) en `/public/images/profile.webp`. Si la imagen no está disponible en esa ruta, el portafolio cargará automáticamente un avatar con tus iniciales **`JRC`** envuelto en parámetros de indexación vectorial.

### 2. Gestionar Correo Oficial y las 8 Redes Públicas
Abre **`src/data/portfolio.ts`**. No necesitas tocar ningún otro archivo del proyecto.
El correo electrónico y las redes están tipadas y documentadas:

```typescript
export const email = "rodri19calhu@gmail.com";

export const socialLinks: SocialLink[] = [
  // REDES PROFESIONALES PRINCIPALES (Hero, Contacto y Footer)
  {
    name: "GitHub",
    url: "https://github.com/r19junior",
    icon: "github",
    category: "professional",
    label: "Perfil de GitHub de Juan Rodrigo Callo Huayna",
    username: "@r19junior"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/juan-rodrigo-callo-huayna-2493893a6/",
    icon: "linkedin",
    category: "professional",
    label: "Perfil profesional de LinkedIn de Juan Rodrigo Callo Huayna",
    username: "Juan Rodrigo Callo Huayna"
  },
  {
    name: "Codeforces",
    url: "https://codeforces.com/profile/Jrodri19",
    icon: "codeforces",
    category: "professional",
    label: "Perfil de programación competitiva en Codeforces de Juan Rodrigo",
    username: "Jrodri19"
  },
  {
    name: "X",
    url: "https://x.com/Rod19MIT",
    icon: "x",
    category: "professional",
    label: "Perfil de X (Twitter) de Juan Rodrigo Callo Huayna",
    username: "@Rod19MIT"
  },
  // REDES SOCIALES SECUNDARIAS (Footer)
  {
    name: "YouTube",
    url: "https://www.youtube.com/@RoDriCalHu",
    icon: "youtube",
    category: "social",
    label: "Canal de YouTube de Juan Rodrigo Callo Huayna",
    username: "@RoDriCalHu"
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/r19j.unior/",
    icon: "instagram",
    category: "social",
    label: "Perfil de Instagram de Juan Rodrigo Callo Huayna",
    username: "@r19j.unior"
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@rodri_calhu",
    icon: "tiktok",
    category: "social",
    label: "Perfil de TikTok de Juan Rodrigo Callo Huayna",
    username: "@rodri_calhu"
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61572510416110",
    icon: "facebook",
    category: "social",
    label: "Perfil de Facebook de Juan Rodrigo Callo Huayna",
    username: "Juan Rodrigo Callo Huayna"
  }
];
```

### 3. Añadir o Modificar Proyectos y Métricas Reales
Para agregar un nuevo proyecto algorítmico o de sistemas, insértalo en el arreglo `PROJECTS` dentro de `portfolio.ts`:

```typescript
{
  id: "mi-nuevo-motor",
  title: "Motor de Indexación Espacial en Rust",
  category: "Backend & Sistemas",
  description: "Descripción clara del problema técnico y la solución arquitectónica...",
  status: "completado", // Opciones permitidas: "completado" | "en-desarrollo" | "investigacion" | "concepto" | "planificado"
  technologies: ["Rust", "Tokio", "SIMD", "Parquet"],
  repository: "https://github.com/r19junior/mi-repositorio",
  // Si no tienes demo en vivo ni informe, simplemente omite o deja en undefined
  metrics: [
    { label: "Throughput", value: "140K ops/s" },
    { label: "Consumo RAM", value: "18.4 MB" }
  ]
}
```
*El sistema Bento Grid asignará automáticamente 12 columnas (ancho completo) al primer proyecto del arreglo, otorgándole protagonismo visual.*

### 4. Actualizar Habilidades por Nivel de Uso Real
En el arreglo `SKILL_CATEGORIES` de `portfolio.ts`, puedes agregar ítems en las 5 categorías existentes. El campo `level` determina la insignia visual y el color:

```typescript
{
  name: "Golang",
  level: "aprendizaje", // Opciones: "utilizado" (verde) | "aprendizaje" (cian) | "interes" (morado)
  description: "Concurrencia con Goroutines y canales para micrservicios"
}
```

---

## 🧩 Componente Modular `SocialLinks.astro`

El archivo `src/components/SocialLinks.astro` es una pieza de ingeniería altamente flexible que consume la única fuente de verdad para renderizar redes sociales sin repetir código:

### Opciones y Propiedades (`Props`):
* `category?: "professional" | "social"`: Muestra únicamente los enlaces cuya categoría coincida.
* `includeNames?: string[]`: Lista blanca explícita de nombres (ej. `["GitHub", "LinkedIn", "Codeforces"]`).
* `excludeNames?: string[]`: Lista negra para excluir ciertas redes de una vista (ej. `excludeNames: ["X"]`).
* `showUsername?: boolean`: Si es `true`, muestra el nombre de usuario (`@r19junior` o `Juan Rodrigo Callo Huayna`) bajo el título del botón.
* `variant?: "default" | "grid" | "footer"`:
  * `"default"`: Botones en línea compactos con estilo oscuro y acentos cian.
  * `"grid"`: Tarjetas amplias para grilla de 1, 2 o 4 columnas (ideal para la sección de Contacto).
  * `"footer"`: Diseño secundario ultra discreto con bordes suaves para el pie de página o barra del Hero.

### Ejemplo de Uso en Componentes `.astro`:
```astro
---
import SocialLinks from './SocialLinks.astro';
---

<!-- 1. En Hero: Solo GitHub, LinkedIn y Codeforces en formato minimalista -->
<SocialLinks includeNames={["GitHub", "LinkedIn", "Codeforces"]} variant="footer" />

<!-- 2. En Contacto: Redes profesionales principales en tarjetas Grid con usuario -->
<SocialLinks category="professional" showUsername={true} variant="grid" />

<!-- 3. En Footer: Más redes y canales sociales (X, YouTube, Instagram, TikTok, Facebook) -->
<SocialLinks includeNames={["X", "YouTube", "Instagram", "TikTok", "Facebook"]} showUsername={true} variant="footer" />
```

---

## 💻 Consola Interactiva y Endpoints Serverless

El portafolio integra capacidades dinámicas sin perder la velocidad de un sitio estático:

1. **Endpoint del Benchmark (`/api/benchmark.ts`)**:
   Devuelve en formato JSON una respuesta simulada con parámetros de indexación vectorial (M: 16, efConstruction: 200, recall: 99.48%). La consola del componente `BackendDemo.astro` realiza peticiones `fetch('/api/benchmark')` cuando el usuario hace clic en **"▶ Ejecutar consulta vectorial"**, midiendo y graficando el tiempo de respuesta en tiempo real.
2. **Endpoint de Contacto (`/api/contact.ts`)**:
   Preparado para procesar peticiones `POST` desde formularios o clientes externos, validando `name`, `email` y `message`, y retornando respuestas JSON estandarizadas (código `200` o `400`).

---

## 💻 Comandos CLI de Desarrollo y Validación Estricta

Todos los comandos se ejecutan desde la terminal en la raíz (`D:\Trabajo\Portafolio`):

| Comando | Acción | Descripción Detallada |
| :--- | :--- | :--- |
| `npm install` | Instalación de paquetes | Instala las dependencias de Astro 5, Tailwind CSS v4 y el verificador `@astrojs/check`. |
| `npm run dev` | Servidor local de desarrollo | Levanta el servidor en `http://localhost:4321` con recarga instantánea en caliente (HMR). |
| `npm run check` | **Validación estricta de tipos** | Ejecuta `astro check` y el compilador de TypeScript para comprobar que ningún tipo, interfaz, importación o atributo tenga errores. |
| `npm run build` | Compilación de producción | Genera los archivos estáticos en la carpeta `/dist/` con minificación de CSS y optimización de assets. |
| `npm run preview` | Previsualización local del build | Levanta un servidor local apuntando directamente a la carpeta `/dist/` para probar el resultado final tal como se verá en producción. |

> [!IMPORTANT]
> **Antes de realizar cualquier commit o pase a producción**, es una regla de oro del proyecto ejecutar `npm run check` y comprobar que el resultado sea `0 errors, 0 warnings`.

---

## 🔍 SEO Técnico, JSON-LD `Person` y Accesibilidad (WCAG)

### 1. JSON-LD Estricto (`Layout.astro`)
En el `<head>` de la plantilla raíz se inyecta un script `is:inline` con el esquema `Person` de `Schema.org`. Esto permite a Google, motores de búsqueda e IA identificar de forma unívoca a Juan Rodrigo y sus perfiles verificados:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Juan Rodrigo Callo Huayna",
  "email": "mailto:rodri19calhu@gmail.com",
  "sameAs": [
    "https://linkedin.com/in/juan-rodrigo-callo-huayna-2493893a6/",
    "https://github.com/r19junior",
    "https://codeforces.com/profile/Jrodri19",
    "https://x.com/Rod19MIT",
    "https://www.youtube.com/@RoDriCalHu",
    "https://www.instagram.com/r19j.unior/",
    "https://www.tiktok.com/@rodri_calhu",
    "https://www.facebook.com/profile.php?id=61572510416110"
  ]
}
```

### 2. Estándares de Accesibilidad Web (WCAG 2.2 AA)
* **Contraste Sobresaliente**: Todas las combinaciones de texto e iconos sobre el fondo `#030712` o `#0f172a` superan el ratio 4.5:1 exigido por la norma WCAG AA.
* **Soporte de Navegación por Teclado (`Tab` / `Shift+Tab`)**: Cada enlace, botón de copia, botón de navegación y menú cuenta con `focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-950`, permitiendo saber con exactitud qué elemento está activo.
* **Lectores de Pantalla (`aria-label` y `aria-live`)**: 
  - Todos los botones que contienen solo iconos tienen etiquetas descriptivas (`aria-label="Perfil de GitHub de Juan Rodrigo Callo Huayna"`).
  - Al copiar el correo oficial al portapapeles, un contenedor invisible con `aria-live="polite"` anuncia de voz el éxito de la copia al usuario (`rodri19calhu@gmail.com copiado al portapapeles`).
* **Movimiento Reducido (`prefers-reduced-motion: reduce`)**: Configuración nativa en `global.css` que desactiva animaciones de pulso y transiciones si el sistema operativo del visitante tiene activa la preferencia de reducción de movimiento.

---

## 🚀 Guía de Despliegue a Producción

El proyecto está listo para ser desplegado de forma gratuita e instantánea en cualquiera de las principales plataformas modernas:

### Despliegue en Vercel / Netlify / Cloudflare Pages
1. Sube este repositorio a una cuenta de **GitHub**.
2. Entra a tu panel de Vercel, Netlify o Cloudflare Pages y selecciona **Add New Project / Import from Git**.
3. Selecciona tu repositorio `Portafolio`.
4. La plataforma detectará automáticamente **Astro**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Node.js Version**: `22.x` o superior (`>=22.12.0`).
5. Haz clic en **Deploy**. ¡Tu portafolio estará en vivo en menos de 60 segundos con SSL y CDN global!

---

**© 2026 Juan Rodrigo Callo Huayna.** *Universidad Católica San Pablo — Arequipa, Perú.*  
*Diseñado con pasión algorítmica, código limpio y estándares web modernos.*
