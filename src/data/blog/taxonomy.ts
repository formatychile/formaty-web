/**
 * Catálogo editorial central de Formaty.
 * Los IDs son estables y se usan en los frontmatter de los artículos.
 * No añadir categorías, subcategorías o etiquetas sin revisar duplicados.
 */

export const categories = [
  { id: "computacion", name: "Computación", description: "Hardware, componentes, arquitectura, periféricos y compatibilidad." },
  { id: "mantenimiento", name: "Mantenimiento", description: "Diagnóstico, limpieza, reparación, temperaturas y prevención de fallas." },
  { id: "software", name: "Software", description: "Sistemas operativos, aplicaciones, controladores y configuración." },
  { id: "seguridad-digital", name: "Seguridad digital", description: "Malware, privacidad, protección y recuperación de información." },
  { id: "guias-tutoriales", name: "Guías y tutoriales", description: "Procedimientos prácticos y soluciones paso a paso." },
  { id: "tecnologia", name: "Tecnología", description: "Innovación, inteligencia artificial, tendencias y análisis." },
] as const;

export const subcategories = [
  { id: "procesadores", categoryId: "computacion", name: "Procesadores" },
  { id: "tarjetas-graficas", categoryId: "computacion", name: "Tarjetas gráficas" },
  { id: "memoria-ram", categoryId: "computacion", name: "Memoria RAM" },
  { id: "almacenamiento", categoryId: "computacion", name: "Almacenamiento" },
  { id: "placas-madre", categoryId: "computacion", name: "Placas madre" },
  { id: "perifericos", categoryId: "computacion", name: "Periféricos" },
  { id: "compatibilidad-actualizaciones", categoryId: "computacion", name: "Compatibilidad y actualizaciones" },

  { id: "diagnostico-fallas", categoryId: "mantenimiento", name: "Diagnóstico de fallas" },
  { id: "limpieza-fisica", categoryId: "mantenimiento", name: "Limpieza física" },
  { id: "temperaturas-refrigeracion", categoryId: "mantenimiento", name: "Temperaturas y refrigeración" },
  { id: "reparacion", categoryId: "mantenimiento", name: "Reparación" },
  { id: "mantenimiento-preventivo", categoryId: "mantenimiento", name: "Mantenimiento preventivo" },

  { id: "windows", categoryId: "software", name: "Windows" },
  { id: "linux", categoryId: "software", name: "Linux" },
  { id: "drivers-controladores", categoryId: "software", name: "Drivers y controladores" },
  { id: "instalacion-configuracion", categoryId: "software", name: "Instalación y configuración" },
  { id: "aplicaciones-productividad", categoryId: "software", name: "Aplicaciones y productividad" },

  { id: "virus-malware", categoryId: "seguridad-digital", name: "Virus y malware" },
  { id: "antivirus", categoryId: "seguridad-digital", name: "Antivirus" },
  { id: "privacidad", categoryId: "seguridad-digital", name: "Privacidad" },
  { id: "phishing-fraudes", categoryId: "seguridad-digital", name: "Phishing y fraudes" },
  { id: "copias-seguridad-recuperacion", categoryId: "seguridad-digital", name: "Copias de seguridad y recuperación" },

  { id: "formateo-instalacion", categoryId: "guias-tutoriales", name: "Formateo e instalación" },
  { id: "optimizacion", categoryId: "guias-tutoriales", name: "Optimización" },
  { id: "configuracion", categoryId: "guias-tutoriales", name: "Configuración" },
  { id: "recuperacion-datos", categoryId: "guias-tutoriales", name: "Recuperación de datos" },
  { id: "soluciones-paso-a-paso", categoryId: "guias-tutoriales", name: "Soluciones paso a paso" },

  { id: "inteligencia-artificial", categoryId: "tecnologia", name: "Inteligencia artificial" },
  { id: "innovacion-tecnologica", categoryId: "tecnologia", name: "Innovación tecnológica" },
  { id: "tendencias", categoryId: "tecnologia", name: "Tendencias" },
  { id: "analisis-divulgacion", categoryId: "tecnologia", name: "Análisis y divulgación" },
] as const;

/** Etiquetas iniciales controladas. Ampliar según necesidades editoriales reales. */
export const tags = [
  "windows-10", "windows-11", "linux", "ubuntu",
  "intel", "amd", "nvidia", "asus", "hp", "lenovo",
  "procesador", "tarjeta-grafica", "ram", "ddr4", "ddr5",
  "hdd", "ssd", "ssd-nvme", "sata",
  "bios", "uefi", "tpm", "wifi", "bluetooth",
  "rendimiento", "temperatura", "sobrecalentamiento", "pantalla-azul",
  "lentitud", "drivers", "formateo", "clonacion",
  "instalacion", "optimizacion", "recuperacion-de-datos",
  "malware", "antivirus", "phishing", "privacidad", "copias-de-seguridad",
] as const;

export const topics = [
  { id: "optimizacion-de-computadores", name: "Optimización de computadores", description: "Diagnóstico y mejora del rendimiento general de equipos." },
  { id: "instalacion-de-windows", name: "Instalación de Windows", description: "Preparación, instalación, configuración y puesta a punto de Windows." },
  { id: "almacenamiento-y-datos", name: "Almacenamiento y datos", description: "Unidades, rendimiento, clonación, respaldos y recuperación." },
  { id: "seguridad-informatica-domestica", name: "Seguridad informática doméstica", description: "Protección de equipos, cuentas e información personal." },
  { id: "mantenimiento-de-notebooks", name: "Mantenimiento de notebooks", description: "Limpieza, refrigeración, batería y diagnóstico de portátiles." },
] as const;

export const contentTypes = [
  { id: "quick-solution", name: "Solución rápida", description: "Respuesta breve y accionable a un problema concreto." },
  { id: "guide", name: "Guía práctica", description: "Procedimiento completo, ordenado y reproducible." },
  { id: "technical-article", name: "Artículo técnico", description: "Explicación profunda con fundamentos y limitaciones." },
  { id: "comparison", name: "Comparativa y análisis", description: "Evaluación de alternativas mediante criterios explícitos." },
  { id: "explainer", name: "Divulgación tecnológica", description: "Explicación didáctica de conceptos y tecnologías." },
] as const;

export const relationshipTypes = [
  "parent",
  "related",
  "prerequisite",
  "next",
  "alternative",
  "reference",
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export type SubcategoryId = (typeof subcategories)[number]["id"];
export type TopicId = (typeof topics)[number]["id"];
export type ContentTypeId = (typeof contentTypes)[number]["id"];
export type RelationshipType = (typeof relationshipTypes)[number];
