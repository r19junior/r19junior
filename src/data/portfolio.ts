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
// PROYECTOS DESTACADOS REALES
// ==========================================
export const PROJECTS: Project[] = [
  {
    title: "ChromaDB HNSW + Micro KD-Tree + BKD",
    subtitle: "HNSW + micro kd-tree + almacenamiento BKD en disco",
    slug: "chromadb-hnsw-bkd",
    category: "Algoritmos · Bases de datos vectoriales · C++",
    description:
      "Modificación experimental del núcleo de ChromaDB 0.6.3 que reemplaza el índice en memoria por una arquitectura híbrida HNSW + micro kd-tree con persistencia binaria BKD en disco.",
    problem:
      "El índice original HNSW consume excesiva memoria RAM al escalar y carece de persistencia binaria optimizada.",
    solution:
      "Modificación del core en C++ con motor binario BKD de 132.81 KB para 2,000 vectores y servidor de benchmarks.",
    responsibility:
      "Diseño e implementación del almacenamiento binario BKD en C++, pruebas de rendimiento e interfaz comparativa.",
    result:
      "Búsqueda 5x más rápida (0.0046 s vs 0.0009 s) y persistencia en disco real sin desborde de memoria.",
    status: "completado",
    featured: true,
    image: undefined,
    repository: undefined,
    demo: "#backend-demo",
    technologies: [
      "C++",
      "Python",
      "ChromaDB 0.6.3",
      "HNSW",
      "kd-tree",
      "BKD",
      "Almacenamiento binario",
      "Git",
    ],
    metrics: [
      { label: "Vectores Indexados", value: "2,000 (Dim: 16)", detail: "Base vectorial" },
      { label: "Inserción Modificada", value: "0.613640 s", detail: "vs 0.400693 s original" },
      { label: "Búsqueda Promedio", value: "0.004622 s", detail: "vs 0.000909 s original" },
      { label: "Almacenamiento BKD", value: "136,000 bytes", detail: "132.81 KB en 2,000 bloques" },
    ],
  },
  {
    title: "Benchmark Web de ChromaDB",
    subtitle: "Consola de prueba comparativa vectorial",
    slug: "chromadb-benchmark-studio",
    category: "Herramientas · Visualización · Testing",
    description:
      "Interfaz web local para configurar, ejecutar y comparar latencias vectoriales en tiempo real bajo distintos hiperparámetros.",
    problem:
      "Necesidad de inspeccionar visualmente y medir el throughput de búsqueda y consumo de recursos bajo hiperparámetros variables.",
    solution:
      "Panel de observabilidad en JavaScript y Python que ejecuta suites automatizadas y registra métricas comparativas.",
    responsibility:
      "Diseño y programación de la consola web interactiva en JS/Python y conexión con el motor de pruebas.",
    result:
      "Visualización inmediata de curvas de latencia y throughput para comparar el motor original vs modificado.",
    status: "completado",
    featured: false,
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "ChromaDB",
      "C++",
    ],
  },
  {
    title: "Ludo multijugador con Phoenix y OTP",
    subtitle: "Arquitectura concurrente y sistemas distribuidos",
    slug: "ludo-phoenix-otp",
    category: "Backend · Concurrencia · Sistemas distribuidos",
    description:
      "Juego multijugador en Elixir y Phoenix que gestiona concurrencia y estado de salas mediante árboles de supervisión OTP.",
    problem:
      "Gestión concurrente del estado de múltiples partidas simultáneas en tiempo real sin bloqueos globales ni condiciones de carrera.",
    solution:
      "Arquitectura con DynamicSupervisor para salas, Registry para ruteo por código y Phoenix PubSub sobre WebSockets.",
    responsibility:
      "Diseño de procesos GenServer y supervisión OTP en Elixir para la lógica de partidas y eventos WebSocket.",
    result:
      "Aislamiento total de fallos por sala y comunicación instantánea de turnos sin cuellos de botella en el servidor.",
    status: "completado",
    featured: false,
    technologies: [
      "Elixir",
      "Phoenix",
      "OTP",
      "GenServer",
      "DynamicSupervisor",
      "Registry",
      "PubSub",
      "WebSockets",
    ],
  },
  {
    title: "Smart Arequipa — Simulación de tráfico urbano",
    subtitle: "Modelado computacional e inspección vial",
    slug: "smart-arequipa-simulacion",
    category: "Simulación · Física · Modelado computacional",
    description:
      "Simulador de flujo vehicular urbano basado en el modelo Nagel-Schreckenberg con variables de velocidad, reacción y pendiente.",
    problem:
      "Modelado de atascos viales considerando reacciones físicas impredecibles, frenado aleatorio y cuellos de botella urbanos.",
    solution:
      "Autómatas celulares unidimensionales en Python parametrizados con leyes físicas de aceleración y fricción.",
    responsibility:
      "Desarrollo del motor de transición NaSch en Python y calibración matemática de variables físicas viales.",
    result:
      "Simulación gráfica que cuantifica la formación de embotellamientos y evalúa flujos continuos en redes viales.",
    status: "completado",
    featured: false,
    technologies: [
      "Python",
      "Simulación",
      "Modelo NaSch",
      "Física Computacional",
      "Autómatas Celulares",
    ],
  },
  {
    title: "Simulador de precios y viabilidad en Excel VBA",
    subtitle: "Automatización empresarial y herramientas financieras",
    slug: "simulador-precios-vba",
    category: "Automatización · Educación · VBA",
    description:
      "Herramienta de viabilidad financiera con catálogo visual e interfaz de usuario construida mediante UserForms en Excel VBA.",
    problem:
      "Cálculo lento y propenso a errores manuales de márgenes comerciales, costos unitarios y punto de equilibrio por producto.",
    solution:
      "Automatización con macros VBA y formularios modulares UserForms con validación de datos financieros en tiempo real.",
    responsibility:
      "Programación de las interfaces UserForms en VBA, diseño de la lógica contable y automatización de tablas.",
    result:
      "Cálculo automatizado e instantáneo del margen de rentabilidad y viabilidad de productos de forma visual y accesible.",
    status: "completado",
    featured: false,
    technologies: [
      "Microsoft Excel",
      "VBA",
      "UserForms",
      "Automatización",
    ],
  },
];

// ==========================================
// LABORATORIO Y PRÓXIMOS PROYECTOS (PROPUESTAS)
// ==========================================
export const FUTURE_PROJECTS: Project[] = [
  {
    title: "Asistente académico RAG para materiales universitarios",
    slug: "asistente-academico-rag",
    category: "Propuesta · RAG & Embeddings",
    description:
      "Sistema de recuperación aumentada que permitiría consultar libros, diapositivas, apuntes y documentos académicos utilizando embeddings, búsqueda vectorial y respuestas con referencias al material original.",
    status: "concepto",
    featured: false,
    technologies: [
      "Python",
      "FastAPI",
      "ChromaDB",
      "Embeddings",
      "RAG",
      "Astro",
      "TypeScript",
    ],
  },
  {
    title: "Plataforma de gestión para la Copa San Pablo",
    slug: "copa-san-pablo-plataforma",
    category: "Propuesta · Gestión Estudiantil",
    description:
      "Aplicación para organizar estudiantes, equipos, categorías, disciplinas, fechas, resultados y comunicaciones relacionadas con la Copa San Pablo.",
    status: "planificado",
    featured: false,
    technologies: [
      "Astro / Next.js",
      "TypeScript",
      "PostgreSQL",
      "API backend",
      "Autenticación",
    ],
  },
  {
    title: "UCSP Computing Connect",
    slug: "ucsp-computing-connect",
    category: "Propuesta · Comunidad Estudiantil",
    description:
      "Plataforma independiente orientada a conectar estudiantes de diferentes semestres, compartir oportunidades, mostrar proyectos, formar equipos y difundir actividades académicas.",
    status: "investigacion",
    featured: false,
    technologies: [
      "Astro",
      "TypeScript",
      "Tailwind CSS",
      "Base de Datos Relacional",
    ],
  },
  {
    title: "Vector Search Benchmark Lab",
    slug: "vector-search-benchmark-lab",
    category: "Propuesta · Laboratorio Algorítmico",
    description:
      "Laboratorio web para comparar algoritmos y motores de búsqueda vectorial (HNSW, kd-tree, búsqueda exhaustiva, ChromaDB, pgvector) bajo diferentes escalas de datos y dimensiones.",
    status: "concepto",
    featured: false,
    technologies: [
      "C++",
      "Python",
      "ChromaDB",
      "pgvector",
      "Visualización de Datos",
    ],
  },
];

// ==========================================
// HABILIDADES Y COMPETENCIAS
// ==========================================
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Lenguajes de Programación",
    icon: "code",
    description: "Base sintáctica, lógica algorítmica y programación multiparadigma.",
    skills: [
      { name: "C++", level: "utilizado", context: "Estructuras de datos, HNSW y algoritmos de búsqueda." },
      { name: "Python", level: "utilizado", context: "Backend, automatización, simulación e IA." },
      { name: "TypeScript / JS", level: "utilizado", context: "Desarrollo web moderno y lógica asíncrona." },
      { name: "Elixir", level: "aprendiendo", context: "Concurrencia, procesos OTP y sistemas distribuidos." },
      { name: "Haskell", level: "aprendiendo", context: "Programación funcional pura y evaluación perezosa." },
      { name: "Prolog", level: "interes", context: "Programación lógica e inferencia algorítmica." },
      { name: "VBA", level: "utilizado", context: "Automatización de hojas de cálculo y UserForms." },
    ],
  },
  {
    title: "Backend y Sistemas",
    icon: "server",
    description: "Concurrencia, arquitectura de servidor y almacenamiento de alto rendimiento.",
    skills: [
      { name: "Phoenix / OTP", level: "aprendiendo", context: "GenServer, DynamicSupervisor, Registry & WebSockets." },
      { name: "APIs REST", level: "utilizado", context: "Diseño e implementación modular con FastAPI y Node." },
      { name: "Programación Concurrente", level: "aprendiendo", context: "Manejo de estado distribuido e hilos." },
      { name: "Almacenamiento Binario", level: "utilizado", context: "Persistencia vectorial en disco (BKD / custom binary)." },
    ],
  },
  {
    title: "Algoritmos y Datos",
    icon: "cpu",
    description: "Indexación vectorial, simulación matemática y análisis computacional.",
    skills: [
      { name: "HNSW", level: "utilizado", context: "Hierarchical Navigable Small World graphs para búsqueda vectorial." },
      { name: "kd-tree & micro kd-tree", level: "utilizado", context: "Partición espacial para recuperación aproximada." },
      { name: "ChromaDB", level: "utilizado", context: "Modificación de core engine e integración vectorial." },
      { name: "Simulación & NaSch", level: "utilizado", context: "Modelado físico y autómatas celulares de tráfico." },
    ],
  },
  {
    title: "Frontend y Web",
    icon: "globe",
    description: "Construcción de interfaces claras, ligeras y accesibles.",
    skills: [
      { name: "Astro 5", level: "utilizado", context: "Arquitectura Islands, SSG y alto rendimiento web." },
      { name: "Tailwind CSS v4", level: "utilizado", context: "Maquetación moderna, diseño adaptable y tokens limpios." },
      { name: "HTML Semántico & CSS", level: "utilizado", context: "Accesibilidad universal y estándares web." },
      { name: "UI/UX Técnico", level: "utilizado", context: "Presentación clara de datos y consolas interactivas." },
    ],
  },
  {
    title: "Herramientas y Entornos",
    icon: "tool",
    description: "Flujos de desarrollo, control de versiones y compilación.",
    skills: [
      { name: "Git & GitHub", level: "utilizado", context: "Control de versiones, ramas y documentación técnica." },
      { name: "VS Code & MSYS2", level: "utilizado", context: "Entornos de compilación C++ en Windows/Linux." },
      { name: "LaTeX & Overleaf", level: "utilizado", context: "Redacción formal de informes académicos y papers." },
      { name: "Postman", level: "utilizado", context: "Pruebas y verificación de endpoints HTTP." },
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
