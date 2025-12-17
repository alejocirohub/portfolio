// src/data.js
import { Code2, Globe, Database, Server, ShieldCheck, Terminal, Brain, Sparkles, Atom } from 'lucide-react';

export const data = {
  en: {
    nav: { about: "About", exp: "Experience", skills: "Skills", education: "Education", contact: "Contact" },
    hero: {
      role: "Systems Engineer",
      subtitle: "Specialized in development and optimization of payment solutions.",
      download: "Download CV",
      contact: "Contact Me"
    },
    about: {
      title: "About Me",
      description: "Systems Engineer with over 3 years of experience, specialized in development and optimization of payment solutions. Proficient in a diverse range of technologies, including PHP, JavaScript, Vue, and Laravel. Committed to continuous professional growth and collaboration."
    },
    experience: {
      title: "Work Experience",
      jobs: [
        {
          company: "Evertec",
          role: "Systems Engineer / Full Stack Specialist",
          period: "July 2022 - Present",
          description: "Focusing on the development and optimization of payment solutions for a leading payment platform.",
          achievements: [
            "Modernized legacy Symfony applications to Vue.js frameworks.",
            "Developed intuitive frontends using Vue.js and Tailwind CSS.",
            "Integrated payment solutions with WooCommerce, PrestaShop, Magento, and Shopify.",
            "Designed scalable payment processes improving client satisfaction."
          ]
        },
        {
          company: "Freelance",
          role: "Full Stack Web Developer",
          period: "2021 - Present",
          description: "Independent developer specializing in complete web applications and e-commerce plugin components.",
          achievements: [
            "Developed complete web applications from scratch, covering both frontend and backend.",
            "Created custom components and modules for PrestaShop plugins.",
            "Developed extensions and customizations for Magento 2 platforms.",
            "Built and customized WooCommerce plugins and components.",
            "Delivered scalable solutions tailored to client needs."
          ]
        }
      ]
    },
    skills: { title: "Technical Skills" },
    languages: {
      title: "Languages",
      items: [
        {
          name: "Spanish",
          level: "Native",
          proficiency: 100
        },
        {
          name: "English",
          level: "Conversational",
          proficiency: 75
        }
      ]
    },
    hobbies: {
      title: "Hobbies & Interests",
      items: [
        { name: "Video Games", icon: "Gamepad2" },
        { name: "Family", icon: "Heart" },
        { name: "Food", icon: "UtensilsCrossed" },
        { name: "Travel", icon: "Plane" },
        { name: "Learning", icon: "BookOpen" }
      ]
    },
    education: {
      title: "Education",
      items: [
        {
          institution: "Universidad de Antioquia",
          degree: "Systems Engineer",
          period: "Oct 2018 — Sept 2024"
        }
      ]
    },
    references: { 
      title: "References",
      items: [
        {
          name: "Jairo Villamarin",
          role: "Senior Developer",
          phone: "+57 320 286 3326",
          email: "jhva10@hotmail.com"
        },
        {
          name: "Susana Santamaria",
          role: "Middle Developer",
          phone: "+57 305 319 0397",
          email: "susana.s7@hotmail.com"
        },
        {
          name: "Valeria Granada",
          role: "Senior Developer",
          phone: "+57 312 815 0756",
          email: "vale_0722@live.com"
        }
      ]
    }
  },
  es: {
    nav: { about: "Perfil", exp: "Experiencia", skills: "Habilidades", education: "Educación", contact: "Contacto" },
    hero: {
      role: "Ingeniero de Sistemas",
      subtitle: "Especializado en el desarrollo y optimización de soluciones de pago.",
      download: "Descargar CV",
      contact: "Contáctame"
    },
    about: {
      title: "Sobre Mí",
      description: "Ingeniero de Sistemas con más de 3 años de experiencia, especializado en desarrollo y optimización de soluciones de pago. Experto en diversas tecnologías, incluyendo PHP, JavaScript, Vue y Laravel. Comprometido con el crecimiento profesional continuo y la colaboración."
    },
    experience: {
      title: "Experiencia Laboral",
      jobs: [
        {
          company: "Evertec",
          role: "Ingeniero de Sistemas / Especialista Full Stack",
          period: "Julio 2022 - Presente",
          description: "Enfocado en el desarrollo y optimización de soluciones para una plataforma de pagos líder.",
          achievements: [
            "Modernización de aplicaciones legacy de Symfony a Vue.js.",
            "Desarrollo de interfaces intuitivas usando Vue.js y Tailwind CSS.",
            "Integración de pasarelas de pago en WooCommerce, PrestaShop, Magento y Shopify.",
            "Diseño de procesos de pago escalables mejorando la satisfacción del cliente."
          ]
        },
        {
          company: "Freelance",
          role: "Desarrollador Web Full Stack",
          period: "2021 - Presente",
          description: "Desarrollador independiente especializado en aplicativos web completos y componentes para plugins de e-commerce.",
          achievements: [
            "Desarrollo de aplicativos web completos desde cero, cubriendo frontend y backend.",
            "Creación de componentes y módulos personalizados para plugins de PrestaShop.",
            "Desarrollo de extensiones y personalizaciones para plataformas Magento 2.",
            "Construcción y personalización de plugins y componentes para WooCommerce.",
            "Entrega de soluciones escalables adaptadas a las necesidades del cliente."
          ]
        }
      ]
    },
    skills: { title: "Habilidades Técnicas" },
    languages: {
      title: "Idiomas",
      items: [
        {
          name: "Español",
          level: "Nativo",
          proficiency: 100
        },
        {
          name: "Inglés",
          level: "Conversacional",
          proficiency: 75
        }
      ]
    },
    hobbies: {
      title: "Pasatiempos e Intereses",
      items: [
        { name: "Videojuegos", icon: "Gamepad2" },
        { name: "Familia", icon: "Heart" },
        { name: "Comida", icon: "UtensilsCrossed" },
        { name: "Viajar", icon: "Plane" },
        { name: "Aprender", icon: "BookOpen" }
      ]
    },
    education: {
      title: "Educación",
      items: [
        {
          institution: "Universidad de Antioquia",
          degree: "Ingeniero de Sistemas",
          period: "Oct 2018 — Sept 2024"
        }
      ]
    },
    references: { 
      title: "Referencias",
      items: [
        {
          name: "Jairo Villamarin",
          role: "Desarrollador Senior",
          phone: "+57 320 286 3326",
          email: "jhva10@hotmail.com"
        },
        {
          name: "Susana Santamaria",
          role: "Desarrollador Middle",
          phone: "+57 305 319 0397",
          email: "susana.s7@hotmail.com"
        },
        {
          name: "Valeria Granada",
          role: "Desarrollador Senior",
          phone: "+57 312 815 0756",
          email: "vale_0722@live.com"
        }
      ]
    }
  }
};

export const skillsIcons = [
  { 
    name: "Laravel / PHP", 
    icon: Server,
    en: {
      title: "Laravel / PHP",
      description: "Backend development with modern PHP frameworks and best practices.",
      highlights: [
        "Test-Driven Development (TDD) with PHPUnit",
        "RESTful API design and implementation",
        "Laravel Eloquent ORM and migrations",
        "Service-oriented architecture",
        "Performance optimization and caching strategies",
        "Integration with payment gateways and third-party APIs"
      ]
    },
    es: {
      title: "Laravel / PHP",
      description: "Desarrollo backend con frameworks modernos de PHP y mejores prácticas.",
      highlights: [
        "Desarrollo guiado por pruebas (TDD) con PHPUnit",
        "Diseño e implementación de APIs RESTful",
        "Laravel Eloquent ORM y migraciones",
        "Arquitectura orientada a servicios",
        "Optimización de rendimiento y estrategias de caché",
        "Integración con pasarelas de pago y APIs de terceros"
      ]
    }
  },
  { 
    name: "Vue.js / JS", 
    icon: Code2,
    en: {
      title: "Vue.js / JavaScript",
      description: "Modern frontend development with reactive frameworks and ES6+ features.",
      highlights: [
        "Vue 3 Composition API and reactivity system",
        "Component-based architecture",
        "State management with Pinia/Vuex",
        "Modern JavaScript (ES6+, async/await, destructuring)",
        "Build tools: Vite, Webpack",
        "Progressive Web Apps (PWA) development"
      ]
    },
    es: {
      title: "Vue.js / JavaScript",
      description: "Desarrollo frontend moderno con frameworks reactivos y características ES6+.",
      highlights: [
        "Vue 3 Composition API y sistema de reactividad",
        "Arquitectura basada en componentes",
        "Gestión de estado con Pinia/Vuex",
        "JavaScript moderno (ES6+, async/await, destructuring)",
        "Herramientas de build: Vite, Webpack",
        "Desarrollo de Progressive Web Apps (PWA)"
      ]
    }
  },
  { 
    name: "React", 
    icon: Atom,
    en: {
      title: "React",
      description: "Modern React development with hooks, context, and component composition.",
      highlights: [
        "React Hooks (useState, useEffect, useContext, custom hooks)",
        "Component composition and reusability",
        "Context API for state management",
        "React Router for navigation",
        "Integration with modern build tools (Vite, Create React App)",
        "Performance optimization with React.memo and useMemo"
      ]
    },
    es: {
      title: "React",
      description: "Desarrollo moderno con React usando hooks, context y composición de componentes.",
      highlights: [
        "React Hooks (useState, useEffect, useContext, custom hooks)",
        "Composición y reutilización de componentes",
        "Context API para gestión de estado",
        "React Router para navegación",
        "Integración con herramientas modernas de build (Vite, Create React App)",
        "Optimización de rendimiento con React.memo y useMemo"
      ]
    }
  },
  { 
    name: "Tailwind CSS", 
    icon: Terminal,
    en: {
      title: "Tailwind CSS",
      description: "Utility-first CSS framework for rapid UI development.",
      highlights: [
        "Responsive design with mobile-first approach",
        "Custom component creation",
        "Dark mode implementation",
        "Animation and transition effects",
        "Integration with PostCSS and build tools",
        "Performance optimization with purging"
      ]
    },
    es: {
      title: "Tailwind CSS",
      description: "Framework CSS utility-first para desarrollo rápido de interfaces.",
      highlights: [
        "Diseño responsive con enfoque mobile-first",
        "Creación de componentes personalizados",
        "Implementación de modo oscuro",
        "Efectos de animación y transición",
        "Integración con PostCSS y herramientas de build",
        "Optimización de rendimiento con purging"
      ]
    }
  },
  { 
    name: "API Security", 
    icon: ShieldCheck,
    en: {
      title: "API Security",
      description: "Secure API development with authentication, authorization, and best practices.",
      highlights: [
        "JWT authentication and token management",
        "OAuth 2.0 implementation",
        "Rate limiting and DDoS protection",
        "Input validation and sanitization",
        "HTTPS/TLS encryption",
        "Security headers and CORS configuration"
      ]
    },
    es: {
      title: "Seguridad de APIs",
      description: "Desarrollo seguro de APIs con autenticación, autorización y mejores prácticas.",
      highlights: [
        "Autenticación JWT y gestión de tokens",
        "Implementación de OAuth 2.0",
        "Rate limiting y protección DDoS",
        "Validación y sanitización de entrada",
        "Encriptación HTTPS/TLS",
        "Headers de seguridad y configuración CORS"
      ]
    }
  },
  { 
    name: "SQL / Database", 
    icon: Database,
    en: {
      title: "SQL / Database",
      description: "Database design, optimization, and management with SQL and NoSQL solutions.",
      highlights: [
        "MySQL, PostgreSQL database design",
        "Query optimization and indexing",
        "Database migrations and versioning",
        "Relational database normalization",
        "Data modeling and schema design",
        "Backup and recovery strategies"
      ]
    },
    es: {
      title: "SQL / Base de Datos",
      description: "Diseño, optimización y gestión de bases de datos con SQL y soluciones NoSQL.",
      highlights: [
        "Diseño de bases de datos MySQL, PostgreSQL",
        "Optimización de consultas e indexación",
        "Migraciones y versionado de bases de datos",
        "Normalización de bases de datos relacionales",
        "Modelado de datos y diseño de esquemas",
        "Estrategias de backup y recuperación"
      ]
    }
  },
  { 
    name: "Scrum / Agile", 
    icon: Globe,
    en: {
      title: "Scrum / Agile",
      description: "Agile methodologies and collaborative development practices.",
      highlights: [
        "Scrum framework implementation",
        "Sprint planning and retrospectives",
        "User story creation and estimation",
        "Continuous integration and deployment (CI/CD)",
        "Collaborative code reviews",
        "Agile mindset and iterative development"
      ]
    },
    es: {
      title: "Scrum / Agile",
      description: "Metodologías ágiles y prácticas de desarrollo colaborativo.",
      highlights: [
        "Implementación del framework Scrum",
        "Planificación de sprints y retrospectivas",
        "Creación y estimación de user stories",
        "Integración y despliegue continuo (CI/CD)",
        "Code reviews colaborativos",
        "Mentalidad ágil y desarrollo iterativo"
      ]
    }
  },
  { 
    name: "AI / Productivity", 
    icon: Brain,
    en: {
      title: "AI / Productivity",
      description: "Leveraging AI tools to enhance productivity and accelerate development workflows.",
      highlights: [
        "AI as a productivity multiplier, not a replacement",
        "Code generation assistance and refactoring",
        "Automated testing and documentation",
        "Intelligent code review and suggestions",
        "Rapid prototyping and idea validation",
        "Learning acceleration and knowledge synthesis"
      ]
    },
    es: {
      title: "IA / Productividad",
      description: "Aprovechamiento de herramientas de IA para mejorar la productividad y acelerar flujos de trabajo.",
      highlights: [
        "IA como multiplicador de productividad, no como reemplazo",
        "Asistencia en generación y refactorización de código",
        "Testing y documentación automatizados",
        "Code review inteligente y sugerencias",
        "Prototipado rápido y validación de ideas",
        "Aceleración del aprendizaje y síntesis de conocimiento"
      ]
    }
  }
];

export const personalInfo = {
  name: "Alejandro Castrillon Ciro",
  email: "alejocc528@gmail.com",
  phone: "+57 3001240245",
  location: "Medellin, Colombia",
  linkedin: "https://www.linkedin.com/in/alejandro-castrillon-ciro-9539491ba/",
  github: "https://github.com/alejociro"
};