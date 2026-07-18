/* ==========================================
   FUENTE ÚNICA DE VERDAD — PORTAFOLIO JUAN RODRIGO CALLO HUAYNA
   Tipado estricto, sin duplicaciones ni texto quemado en UI
   ========================================== */

export type ProjectStatus =
  | "completado"
  | "en-desarrollo"
  | "investigacion"
  | "concepto"
  | "planificado";

export interface SocialLink {
  name: string;
  username?: string;
  url: string;
  icon: string;
  category: "professional" | "social";
  label: string;
  ariaLabel: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export type MetricItem = ProjectMetric;

export interface Project {
  id?: string;
  title: string;
  subtitle?: string;
  slug: string;
  category: string;
  description: string;
  problem?: string;
  solution?: string;
  responsibility?: string;
  result?: string;
  status: ProjectStatus;
  featured: boolean;
  technologies: string[];
  metrics?: ProjectMetric[];
  repository?: string;
  demo?: string;
  image?: string;
}

export interface ExperienceItem {
  title: string;
  organization?: string;
  period?: string;
  description: string;
  highlights: string[];
}

export interface Specialty {
  title: string;
  description: string;
  icon: string;
  badge: string;
}

export interface SkillGroup {
  title: string;
  description?: string;
  icon?: string;
  skills: Array<{
    name: string;
    level: "utilizado" | "aprendiendo" | "interes" | "produccion" | "aprendizaje";
    context?: string;
  }>;
}

// Retrocompatibilidad con el tipo anterior de categoría
export interface SkillItem {
  name: string;
  status: "produccion" | "aprendizaje" | "interes" | "utilizado" | "aprendiendo";
  context: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  description: string;
  areas: string[];
}

export const email = "rodri19calhu@gmail.com";

export const contact = {
  email: "rodri19calhu@gmail.com",
  professionalNetworks: {
    linkedin: "https://linkedin.com/in/juan-rodrigo-callo-huayna-2493893a6/",
    github: "https://github.com/r19junior",
    codeforces: "https://codeforces.com/profile/Jrodri19",
    x: "https://x.com/Rod19MIT"
  },
  socialNetworks: {
    youtube: "https://www.youtube.com/@RoDriCalHu",
    instagram: "https://www.instagram.com/r19j.unior/",
    tiktok: "https://www.tiktok.com/@rodri_calhu",
    facebook: "https://www.facebook.com/profile.php?id=61572510416110"
  }
};

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/r19junior",
    icon: "github",
    category: "professional",
    label: "Perfil de GitHub de Juan Rodrigo Callo Huayna",
    ariaLabel: "Ver perfil de Juan Rodrigo en GitHub",
    username: "@r19junior"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/juan-rodrigo-callo-huayna-2493893a6/",
    icon: "linkedin",
    category: "professional",
    label: "Perfil profesional de LinkedIn de Juan Rodrigo Callo Huayna",
    ariaLabel: "Ver perfil profesional de Juan Rodrigo en LinkedIn",
    username: "Juan Rodrigo Callo Huayna"
  },
  {
    name: "Codeforces",
    url: "https://codeforces.com/profile/Jrodri19",
    icon: "codeforces",
    category: "professional",
    label: "Perfil de programación competitiva en Codeforces de Juan Rodrigo",
    ariaLabel: "Ver perfil de programación competitiva en Codeforces",
    username: "Jrodri19"
  },
  {
    name: "X",
    url: "https://x.com/Rod19MIT",
    icon: "x",
    category: "professional",
    label: "Perfil de X (Twitter) de Juan Rodrigo Callo Huayna",
    ariaLabel: "Ver perfil de Juan Rodrigo en X",
    username: "@Rod19MIT"
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@RoDriCalHu",
    icon: "youtube",
    category: "social",
    label: "Canal de YouTube de Juan Rodrigo Callo Huayna",
    ariaLabel: "Ver canal de Juan Rodrigo en YouTube",
    username: "@RoDriCalHu"
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/r19j.unior/",
    icon: "instagram",
    category: "social",
    label: "Perfil de Instagram de Juan Rodrigo Callo Huayna",
    ariaLabel: "Ver perfil de Juan Rodrigo en Instagram",
    username: "@r19j.unior"
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@rodri_calhu",
    icon: "tiktok",
    category: "social",
    label: "Perfil de TikTok de Juan Rodrigo Callo Huayna",
    ariaLabel: "Ver perfil de Juan Rodrigo en TikTok",
    username: "@rodri_calhu"
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61572510416110",
    icon: "facebook",
    category: "social",
    label: "Perfil de Facebook de Juan Rodrigo Callo Huayna",
    ariaLabel: "Ver perfil de Juan Rodrigo en Facebook",
    username: "Juan Rodrigo Callo Huayna"
  }
];

export const SOCIAL_LINKS = socialLinks;

// ==========================================
// DATOS PERSONALES & CONFIGURACIÓN
// ==========================================
export const PERSONAL_INFO = {
  fullName: "Juan Rodrigo Callo Huayna",
  shortName: "Juan Rodrigo",
  creditName: "Rodrigo Callo",
  location: "Arequipa, Perú",
  institution: "Universidad Católica San Pablo",
  roleTitle: "Desarrollador de Software · Ciencia de la Computación · C++ · Python · UI/UX",
  headline: "Construyo soluciones técnicas con rendimiento, diseño y una identidad visual sólida.",
  description:
    "Estudiante de Ciencia de la Computación y desarrollador de software en Arequipa, Perú. Me enfoco en construir soluciones técnicas combinando programación algorítmica, optimización de sistemas y diseño UI/UX.",
  availabilityBadge: "Abierto a prácticas, proyectos y colaboraciones",
  email: email,
  githubUrl: "https://github.com/r19junior",
  linkedinUrl: "https://linkedin.com/in/juan-rodrigo-callo-huayna-2493893a6/",
  cvPath: "/Juan_Rodrigo_Callo_CV.pdf",
  photoPath: "/images/profile.png",
};

// ==========================================
// ÁREAS DE ESPECIALIZACIÓN
// ==========================================
export const SPECIALTIES: Specialty[] = [
  {
    title: "Backend y Arquitectura",
    description:
      "Diseño de lógica de servidor, organización modular, comunicación entre componentes y construcción de aplicaciones mantenibles.",
    icon: "server",
    badge: "Sistemas & APIs",
  },
  {
    title: "Algoritmos y Estructuras de Datos",
    description:
      "Implementación y análisis de estructuras de búsqueda, grafos, árboles, almacenamiento y algoritmos de recuperación.",
    icon: "code",
    badge: "Bajo Nivel / C++",
  },
  {
    title: "Bases de Datos Vectoriales",
    description:
      "Experimentación con ChromaDB, HNSW, kd-tree, persistencia binaria y búsqueda de vecinos aproximados.",
    icon: "database",
    badge: "Vector Indexing",
  },
  {
    title: "Inteligencia Artificial",
    description:
      "Interés en sistemas RAG, recuperación semántica, embeddings y herramientas de apoyo académico.",
    icon: "cpu",
    badge: "RAG / Embeddings",
  },
  {
    title: "Simulación Computacional",
    description:
      "Modelado de tráfico, sistemas dinámicos, autómatas celulares y aplicación de parámetros físicos.",
    icon: "activity",
    badge: "Física & Modelado",
  },
  {
    title: "Desarrollo Web",
    description:
      "Construcción de interfaces modernas, adaptables y orientadas a presentar proyectos tecnológicos de manera clara.",
    icon: "globe",
    badge: "Astro & TypeScript",
  },
];

// ==========================================
// EXPERIENCIA, LIDERAZGO Y PARTICIPACIÓN
// ==========================================
export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Representación Estudiantil de Ciencia de la Computación",
    organization: "Universidad Católica San Pablo / NEXUS",
    period: "Actualidad",
    description:
      "Coordinación de actividades e integración estudiantil promoviendo el intercambio académico entre distintos semestres.",
    highlights: [
      "Coordinación de eventos y articulación entre semestres.",
      "Apoyo en representación y difusión de iniciativas de la carrera.",
    ],
  },
  {
    title: "Promotor de Proyectos Tecnológicos Universitarios",
    organization: "Comunidad Estudiantil UCSP",
    period: "Proyectos en Desarrollo",
    description:
      "Impulso a iniciativas e ideas de software para solucionar necesidades reales dentro del campus y mostrar el talento técnico del departamento.",
    highlights: [
      "Formulación de propuestas tecnológicas para la comunidad universitaria.",
    ],
  },
  {
    title: "Desarrollo Web y UI/UX en Proyectos Académicos",
    organization: "Iniciativas Estudiantiles & Prisma Global Club",
    period: "2024 — Presente",
    description:
      "Diseño e implementación de interfaces web limpias enfocadas en usabilidad y visualización de datos técnicos.",
    highlights: [
      "Maquetación modular, responsive y estructuración visual clara.",
    ],
  },
  {
    title: "Organización de Actividades & Copa San Pablo",
    organization: "Actividades Universitarias",
    period: "Eventos Estudiantiles",
    description:
      "Gestión de equipos, logística y coordinación general en actividades conjuntas y deportivas de la universidad.",
    highlights: [
      "Liderazgo organizativo y fomento del trabajo en equipo.",
    ],
  },
];

// ==========================================
// PROYECTOS DESTACADOS (ACTUALMENTE LISTO PARA AGREGAR PROYECTOS)
// ==========================================
/*
  PLANTILLA DE EJEMPLO PARA AGREGAR UN PROYECTO:
  Descomenta o copia el siguiente bloque dentro del arreglo PROJECTS cuando tengas un proyecto listo:

  {
    title: "Mi Proyecto de Ejemplo en C++",
    subtitle: "Algoritmo de optimización o sistema web",
    slug: "mi-proyecto-ejemplo",
    category: "Algoritmos · C++ · Backend",
    description: "Breve descripción general del proyecto o sistema desarrollado en 1 línea.",
    problem: "El problema técnico específico y concreto que resuelve tu proyecto.",
    solution: "La solución arquitectónica o algorítmica implementada.",
    responsibility: "Tu rol o las partes exactas del código que diseñaste y programaste.",
    result: "El resultado medible o impacto final logrado.",
    status: "completado", // "completado" | "en-progreso" | "planificado"
    featured: true,
    repository: "https://github.com/r19junior/mi-repositorio",
    demo: "https://mi-demo-enlace.com",
    technologies: ["C++", "Python", "TypeScript", "Astro"],
    metrics: [
      { label: "Métrica 1", value: "10x más rápido", detail: "Comparativa vs base" },
      { label: "Métrica 2", value: "2,000 ítems", detail: "Capacidad procesada" }
    ]
  }
*/
export const PROJECTS: Project[] = [];

// ==========================================
// LABORATORIO Y PRÓXIMOS PROYECTOS (PROPUESTAS / INVESTIGACIÓN)
// ==========================================
/*
  PLANTILLA DE EJEMPLO PARA AGREGAR UNA PROPUESTA O IDEA:
  Copia y pega bloques dentro de FUTURE_PROJECTS para tus ideas o investigaciones:

  {
    title: "Sistema Académico Inteligente",
    slug: "sistema-academico-inteligente",
    category: "Propuesta · Backend & AI",
    description: "Idea de sistema o línea de investigación propuesta para la universidad.",
    status: "concepto", // "concepto" | "investigacion" | "planificado" | "completado"
    featured: false,
    technologies: ["Python", "TypeScript", "Base de Datos", "Astro"]
  }
*/
export const FUTURE_PROJECTS: Project[] = [];

// ==========================================
// HABILIDADES Y COMPETENCIAS (SET BÁSICO PARA ESCALAR)
// ==========================================
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Lenguajes de Programación",
    icon: "code",
    description: "Base sintáctica, lógica algorítmica y programación multiparadigma.",
    skills: [
      { name: "C++", level: "utilizado", context: "Estructuras de datos, lógica algorítmica y optimización." },
      { name: "Python", level: "utilizado", context: "Desarrollo backend, análisis, automatización y scripting." },
      { name: "TypeScript / JS", level: "utilizado", context: "Desarrollo web moderno, tipado estático y asincronía." },
      // Agrega más lenguajes aquí (ej. Java, Rust, Go, SQL, C#)...
    ],
  },
  {
    title: "Desarrollo Web & Backend",
    icon: "server",
    description: "Construcción de interfaces limpias, APIs y arquitectura web.",
    skills: [
      { name: "HTML & CSS / Tailwind", level: "utilizado", context: "Maquetación moderna, diseño adaptable y estándares web." },
      { name: "Astro / Frameworks Web", level: "utilizado", context: "Arquitectura web moderna, SSG y rendimiento optimizado." },
      { name: "APIs REST", level: "utilizado", context: "Diseño e implementación de servicios web y consumo de datos." },
      // Agrega más tecnologías backend o web aquí (ej. Node.js, Next.js, Express)...
    ],
  },
  {
    title: "Herramientas & Entornos",
    icon: "tool",
    description: "Flujos de trabajo, control de versiones y entornos de desarrollo.",
    skills: [
      { name: "Git & GitHub", level: "utilizado", context: "Control de versiones, gestión de repositorios y colaboración." },
      { name: "VS Code & Terminal", level: "utilizado", context: "Configuración de entorno, comandos en consola y depuración." },
      { name: "Bases de Datos (SQL)", level: "utilizado", context: "Diseño de esquemas y consultas relacionales." },
      // Agrega más herramientas aquí (ej. Linux, Docker, Postman)...
    ],
  },
];

// Retrocompatibilidad con SKILL_CATEGORIES
export const SKILL_CATEGORIES: SkillCategory[] = SKILL_GROUPS.map((g) => ({
  category: g.title,
  icon: g.icon || "code",
  description: g.description || "",
  skills: g.skills.map((s) => ({
    name: s.name,
    status: (s.level === "utilizado" ? "produccion" : s.level === "aprendiendo" ? "aprendizaje" : "interes") as any,
    context: s.context || "",
  })),
}));

// ==========================================
// EDUCACIÓN
// ==========================================
export const EDUCATION: EducationItem = {
  institution: "Universidad Católica San Pablo",
  degree: "Grado en Ciencia de la Computación",
  location: "Arequipa, Perú",
  description:
    "Formación rigurosa en fundamentos teóricos y prácticos de Ciencia de la Computación, con énfasis en programación, matemáticas, física, algoritmos y arquitectura de software.",
  areas: [
    "Algoritmos y Estructuras de Datos",
    "Arquitectura de Software",
    "Lenguajes de Programación",
    "Programación Concurrente y Paralela",
    "Física Computacional y Simulación",
    "Bases de Datos y Almacenamiento",
    "Programación Lógica y Funcional",
    "Desarrollo Web",
  ],
};
