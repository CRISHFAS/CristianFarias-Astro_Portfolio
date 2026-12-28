export const languages = {
	en: "English",
	es: "Español",
	pt: "Português",
};

export const defaultLang = "en";

export const ui = {
	en: {
		"site.title": "Cristian Farias - Full-Stack Developer",
		"site.description":
			"Full-Stack Developer. I design, build and deploy web applications with React, Next.js, Java and Spring Boot, focused on performance and security.",
		"site.404-title": "Cristian Farias - Page not found",
		"site.404-description": "This route does not exist or has been moved.",
		"seo.og-image-alt": "Portrait of Cristian Farias, Full-Stack Developer.",
		"seo.job-title": "Full-Stack Developer",
		"header.about-me": "About me",
		"header.projects": "Projects",
		"header.security": "Security",
		"header.technologies": "Technologies",
		"header.credentials": "Credentials",
		"header.select-label": "Select language",
		"header.close-button-label": "Close navigation",
		"header.open-menu-label": "Open menu",
		"hero.headline": "Full-Stack Developer",
		"hero.description":
			"Full Stack Developer with over 3 years of experience in the design, development, and deployment of web applications, with a focus on performance, scalability, and security.",
		"hero.download-button": "Download CV",
		"projects.prefix": "Selected",
		"projects.title": "Projects",
		"projects.list": [
			{
				title: "Seat reservation system with Kafka",
				label: "Personal project",
				imageAlt: "Screenshot of the Kafka seat reservation system",
				achievements: [
					"Designed event-based concurrency control: when several requests target the same seat at once, only one succeeds.",
					"Implemented live updates over WebSocket and 11 integration tests with Testcontainers.",
					"Deployed on AWS EC2 with Docker.",
				],
			},
			{
				title: "Markdown Editor Online",
				label: "Personal project",
				imageAlt: "Screenshot of the Markdown editor",
				achievements: [
					"Editor with real-time preview, running entirely in the browser.",
					"Deployed on Vercel, with the source code available on GitHub.",
				],
			},
			{
				title: "CI/CD pipeline on AWS",
				label: "AWS Workshop lab",
				imageAlt: "Screenshot of the GitLab CI/CD pipeline on AWS",
				achievements: [
					"Documented and reproduced a GitLab CI/CD pipeline (build, test and deploy to S3) with a Runner on EC2 and an IAM Instance Profile.",
					"Diagnosed and fixed three chained failures in the original workshop.",
				],
			},
			{
				title: "Crypto Price Tracker",
				label: "Event-driven micro-app",
				imageAlt: "Screenshot of the Crypto Price Tracker",
				achievements: [
					"A simulator publishes cryptocurrency prices to a Kafka topic; three independent consumers process them: one records each price and handles failures with a Dead Letter Topic, another streams prices to a web dashboard using Server-Sent Events, and a third calculates percentage changes and publishes them to a second topic.",
				],
			},			
		
		],
		"projects.view-code": "View code",
		"projects.view-site": "View site",
		"security.prefix": "Case study",
		"security.title": "Web security audit",
		"security.intro":
			"Black-box penetration test on the web infrastructure of a public institution, with a formal contract and authorization, following the PTES methodology.",
		"security.totals": [
			{ value: 6, label: "Critical" },
			{ value: 9, label: "High" },
			{ value: 4, label: "Medium" },
			{ value: 6, label: "Informational" },
		],
		"security.totals-caption": "25 findings, scored with CVSS v3.1",
		"security.findings-title": "Types of findings",
		"security.findings": [
			"Unsupported component with a remote code execution vulnerability (verified by version, not exploited).",
			"Personal data exposed without authentication.",
			"Outdated remote access service with password authentication enabled.",
			"CSRF token present in the form but never validated on the server.",
			"No account lockout or rate limiting.",
			"User enumeration through a public API.",
		],
		"security.observation":
			"The application code was reasonably well configured, but the underlying infrastructure had accumulated critical technical debt. Administrator passwords withstood brute force, and there was no exploitable SQL injection or XSS.",
		"security.deliverables":
			"Deliverables: report with evidence, CVSS v3.1 scoring, an end-to-end attack chain and remediations per platform.",
		"security.note": "Information anonymized for confidentiality.",
		"technologies.prefix": "My",
		"technologies.title": "Stack",
		"technologies.list": [
			{
				name: "React",
				subtitle: "JavaScript library for building UIs",
				description:
					"Library for building interfaces from reusable components. It is the foundation of my frontends.",
			},
			{
				name: "Next.js",
				subtitle: "The React framework for the web",
				description:
					"Framework for applications with server-side rendering, routing and optimized deployment. I use it in my Markdown editor.",
			},
			{
				name: "TypeScript",
				subtitle: "JavaScript with types",
				description:
					"Adds static typing to JavaScript to catch errors before running the code and keep large codebases maintainable.",
			},
			{
				name: "Tailwind CSS",
				subtitle: "Utility-first CSS framework",
				description:
					"Lets me build consistent, responsive interfaces quickly without leaving the HTML.",
			},
			{
				name: "Java",
				subtitle: "Backend language",
				description:
					"The language behind my reservation system, built with Java 21.",
			},
			{
				name: "Spring Boot",
				subtitle: "Java framework for backend services",
				description:
					"Framework for REST APIs and services. It is the core of my reservation system.",
			},
			{
				name: "Node.js",
				subtitle: "JavaScript on the server",
				description:
					"Runtime for APIs and tooling in JavaScript and TypeScript.",
			},
			{
				name: "PostgreSQL",
				subtitle: "Relational database",
				description:
					"Database I use to persist data with transactional integrity.",
			},
			{
				name: "Apache Kafka",
				subtitle: "Event streaming platform",
				description:
					"I use it to coordinate concurrent reservations through events.",
			},
			{
				name: "Docker",
				subtitle: "Containers",
				description:
					"I package and deploy my applications in a reproducible way.",
			},
			{
				name: "AWS",
				subtitle: "Cloud platform",
				description: "Deployment on EC2, plus hands-on labs with S3 and IAM.",
			},
		],
		"credentials.prefix": "Training and",
		"credentials.title": "Credentials",
		"credentials.ibm-title": "IBM Mainframe (z/OS)",
		"credentials.in-progress": "In training: COBOL",
		"credentials.aws-title": "AWS",
		"credentials.aws-text":
			"Deployment on EC2, a CI/CD pipeline with GitLab Runner and S3, and labs in Workshop Studio.",
		"credentials.others-title": "Certifications",
		"footer.self-description":
			"Complete web applications, from the interface to the backend, with a focus on performance and security.",
		"footer.blog-title": "Technical articles",
		"footer.blog-description":
			"I write about what I build: design patterns in TypeScript and asynchronous programming in JavaScript.",
		"footer.blog-button-text": "Read the blog",
		"footer.copyright": "Developed by Cristian Farias.",
		"footer.back-to-top-label": "Back to top",
		"404.title": "Page Not Found",
		"404.description":
			"The page you are looking for does not exist or has been moved.",
		"404.button-text": "Back to home",
	},
	es: {
		"site.title": "Cristian Farias - Desarrollador Full-Stack",
		"site.description":
			"Desarrollador Full-Stack. Diseño, desarrollo y despliego aplicaciones web con React, Next.js, Java y Spring Boot, con foco en rendimiento y seguridad.",
		"site.404-title": "Cristian Farias - Página no encontrada",
		"site.404-description": "Esta ruta no existe o fue movida.",
		"seo.og-image-alt": "Retrato de Cristian Farias, Desarrollador Full-Stack.",
		"seo.job-title": "Desarrollador Full-Stack",
		"header.about-me": "Sobre mí",
		"header.projects": "Proyectos",
		"header.security": "Seguridad",
		"header.technologies": "Tecnologías",
		"header.credentials": "Formación",
		"header.select-label": "Selecciona idioma",
		"header.close-button-label": "Cerrar navegación",
		"header.open-menu-label": "Abrir menú",
		"hero.headline": "Desarrollador Full-Stack",
		"hero.description":
			"Desarrollador Full Stack con más de 3 años de experiencia en el diseño, desarrollo y despliegue de aplicaciones web con foco en rendimiento, escalabilidad y seguridad.",
		"hero.download-button": "Descargar CV",
		"projects.prefix": "Selección de",
		"projects.title": "Proyectos",
		"projects.list": [
			{
				title: "Sistema de reservas de asientos con Kafka",
				label: "Proyecto personal",
				imageAlt: "Captura de pantalla del sistema de reservas de asientos con Kafka",
				achievements: [
					"Diseñé un control de concurrencia basado en eventos: ante solicitudes simultáneas por un mismo asiento, solo una prospera.",
					"Implementé actualización en vivo por WebSocket y 11 tests de integración con Testcontainers.",
					"Lo desplegué en AWS EC2 con Docker.",
				],
			},
			{
				title: "Editor Markdown Online",
				label: "Proyecto personal",
				imageAlt: "Captura de pantalla del editor Markdown",
				achievements: [
					"Editor con previsualización en tiempo real, ejecutado íntegramente en el navegador.",
					"Desplegado en Vercel, con el código disponible en GitHub.",
				],
			},
			{
				title: "Pipeline CI/CD en AWS",
				label: "AWS Workshop",
				imageAlt: "Captura de pantalla del pipeline CI/CD de GitLab en AWS",
				achievements: [
					"Documenté y reproduje un pipeline GitLab CI/CD (build, test y despliegue a S3) con Runner en EC2 e IAM Instance Profile.",
					"Diagnostiqué y resolví tres fallos encadenados del workshop original.",
				],
			},
			{
				title: "Crypto Price Tracker",
				label: "Micro app de arquitectura orientada a eventos",
				imageAlt: "Captura de pantalla de Crypto Price Tracker",
				achievements: [
					"Un simulador publica precios de criptomonedas en un topic de Kafka; tres consumidores independientes los procesan: uno registra cada precio y aplica reintentos con Dead Letter Topic, otro los reenvía en vivo a un panel web mediante Server-Sent Events, y un tercero calcula la variación porcentual y la publica en un segundo topic.",
				],
			},
		],
		"projects.view-code": "Ver código",
		"projects.view-site": "Ver sitio",
		// Security
		"security.prefix": "Caso de estudio",
		"security.title": "Auditoría de seguridad web",
		"security.intro":
			"Prueba de penetración de caja negra sobre la infraestructura web de una institución pública, con contrato y autorización formal, bajo metodología PTES.",
		"security.totals": [
			{ value: 6, label: "Críticos" },
			{ value: 9, label: "Altos" },
			{ value: 4, label: "Medios" },
			{ value: 6, label: "Informativos" },
		],
		"security.totals-caption": "25 hallazgos, valorados con CVSS v3.1",
		"security.findings-title": "Tipos de hallazgo",
		"security.findings": [
			"Componente sin soporte con vulnerabilidad de ejecución remota de código (verificada por versión, sin explotación).",
			"Exposición de datos personales sin autenticación.",
			"Servicio de acceso remoto desactualizado, con autenticación por contraseña habilitada.",
			"Protección CSRF presente en el formulario pero sin validación en el servidor.",
			"Ausencia de bloqueo de cuentas y limitación de intentos.",
			"Enumeración de usuarios a través de una API pública.",
		],
		"security.observation":
			"El código de las aplicaciones estaba razonablemente bien configurado, pero la infraestructura subyacente acumulaba deuda técnica crítica. Las contraseñas administrativas resistieron la fuerza bruta y no hubo inyección SQL ni XSS explotable.",
		"security.deliverables":
			"Entregables: informe con evidencias, valoración CVSS v3.1, cadena de ataque de punta a punta y remediaciones por plataforma.",
		"security.note": "Información anonimizada por confidencialidad.",
		// Technologies
		"technologies.prefix": "Mi",
		"technologies.title": "Stack",
		"technologies.list": [
			{
				name: "React",
				subtitle: "Biblioteca para interfaces web",
				description:
					"Biblioteca para construir interfaces a partir de componentes reutilizables. Es la base de mis frontends.",
			},
			{
				name: "Next.js",
				subtitle: "Framework de React para la web",
				description:
					"Framework para aplicaciones con renderizado en servidor, rutas y despliegue optimizado. Lo uso en mi editor Markdown.",
			},
			{
				name: "TypeScript",
				subtitle: "JavaScript con tipos",
				description:
					"Añade tipado estático a JavaScript para detectar errores antes de ejecutar y mantener el código mantenible a medida que crece.",
			},
			{
				name: "Tailwind CSS",
				subtitle: "Framework CSS basado en utilidades",
				description:
					"Me permite construir interfaces responsive y consistentes con rapidez, sin salir del HTML.",
			},
			{
				name: "Java",
				subtitle: "Lenguaje de backend",
				description:
					"El lenguaje con el que desarrollé mi sistema de reservas, en su versión 21.",
			},
			{
				name: "Spring Boot",
				subtitle: "Framework de Java para backend",
				description:
					"Framework para APIs REST y servicios. Es el núcleo de mi sistema de reservas.",
			},
			{
				name: "Node.js",
				subtitle: "JavaScript en el servidor",
				description:
					"Entorno de ejecución para APIs y herramientas en JavaScript y TypeScript.",
			},
			{
				name: "PostgreSQL",
				subtitle: "Base de datos relacional",
				description:
					"Base de datos que uso para persistir información con integridad transaccional.",
			},
			{
				name: "Apache Kafka",
				subtitle: "Plataforma de eventos",
				description:
					"La uso para coordinar reservas concurrentes a través de eventos.",
			},
			{
				name: "Docker",
				subtitle: "Contenedores",
				description:
					"Empaqueto y despliego mis aplicaciones de forma reproducible.",
			},
			{
				name: "AWS",
				subtitle: "Nube",
				description: "Despliegue en EC2 y laboratorios prácticos con S3 e IAM.",
			},
		],
		// Credentials
		"credentials.prefix": "Credenciales y",
		"credentials.title": "Formación",
		"credentials.ibm-title": "IBM Mainframe (z/OS)",
		"credentials.in-progress": "En formación: COBOL",
		"credentials.aws-title": "AWS",
		"credentials.aws-text":
			"Despliegue en EC2, pipeline CI/CD con GitLab Runner y S3, y laboratorios en Workshop Studio.",
		"credentials.others-title": "Certificaciones",
		// Footer
		"footer.self-description":
			"Aplicaciones web completas, de la interfaz al backend, con foco en rendimiento y seguridad.",
		"footer.blog-title": "Artículos técnicos",
		"footer.blog-description":
			"Escribo sobre lo que aprendo: patrones de diseño en TypeScript y programación asíncrona en JavaScript.",
		"footer.blog-button-text": "Leer el blog",
		"footer.copyright": "Desarrollado por Cristian Farias.",
		"footer.back-to-top-label": "Volver arriba",
		// 404
		"404.title": "Página no encontrada",
		"404.description": "La dirección que buscas no existe o fue movida.",
		"404.button-text": "Volver al inicio",
	},
	pt: {
		// Site
		"site.title": "Cristian Farias - Desenvolvedor Full-Stack",
		"site.description":
			"Desenvolvedor Full-Stack. Projeto, desenvolvo e implanto aplicações web com React, Next.js, Java e Spring Boot, com foco em desempenho e segurança.",
		"site.404-title": "Cristian Farias | Página não encontrada",
		"site.404-description": "Esta rota não existe ou foi movida.",
		"seo.og-image-alt": "Retrato de Cristian Farias, Desenvolvedor Full-Stack.",
		"seo.job-title": "Desenvolvedor Full-Stack",
		// Header
		"header.about-me": "Sobre mim",
		"header.projects": "Projetos",
		"header.security": "Segurança",
		"header.technologies": "Tecnologias",
		"header.credentials": "Formação",
		"header.select-label": "Selecione o idioma",
		"header.close-button-label": "Fechar navegação",
		"header.open-menu-label": "Abrir menu",
		// Hero
		"hero.headline": "Desenvolvedor Full-Stack",
		"hero.description":
			"Desenvolvedor Full Stack com mais de 3 anos de experiência no design, desenvolvimento e implantação de aplicações web, com foco em desempenho, escalabilidade e segurança.",
		"hero.download-button": "Baixar CV",
		// Projects
		"projects.prefix": "Seleção de",
		"projects.title": "Projetos",
		"projects.list": [
			{
				title: "Sistema de reservas de assentos com Kafka",
				label: "Projeto pessoal",
				imageAlt: "Captura de tela do sistema de reservas de assentos com Kafka",
				achievements: [
					"Projetei um controle de concorrência baseado em eventos: diante de solicitações simultâneas pelo mesmo assento, apenas uma é bem-sucedida.",
					"Implementei atualização em tempo real via WebSocket e 11 testes de integração com Testcontainers.",
					"Implantei na AWS EC2 com Docker.",
				],
			},
			{
				title: "Editor Markdown Online",
				label: "Projeto pessoal",
				imageAlt: "Captura de tela do editor Markdown",
				achievements: [
					"Editor com pré-visualização em tempo real, executado inteiramente no navegador.",
					"Implantado na Vercel, com o código disponível no GitHub.",
				],
			},
			{
				title: "Pipeline CI/CD na AWS",
				label: "Laboratório do AWS Workshop",
				imageAlt: "Captura de tela do pipeline CI/CD do GitLab na AWS",
				achievements: [
					"Documentei e reproduzi um pipeline GitLab CI/CD (build, teste e deploy no S3) com Runner no EC2 e IAM Instance Profile.",
					"Diagnostiquei e resolvi três falhas encadeadas do workshop original.",
				],
			},
			{
				title: "Crypto Price Tracker",
				label: "Micro app de arquitetura orientada a eventos",
				imageAlt: "Captura de tela do Crypto Price Tracker",
				achievements: [
					"Um simulador publica preços de criptomoedas em um tópico do Kafka; três consumidores independentes os processam: um registra cada preço e trata falhas com um Dead Letter Topic, outro transmite os preços em tempo real para um painel web via Server-Sent Events, e um terceiro calcula a variação percentual e a publica em um segundo tópico.",
				],
			},
		],
		"projects.view-code": "Ver código",
		"projects.view-site": "Ver site",
		// Security
		"security.prefix": "Estudo de caso",
		"security.title": "Auditoria de segurança web",
		"security.intro":
			"Teste de intrusão de caixa-preta na infraestrutura web de uma instituição pública, com contrato e autorização formal, seguindo a metodologia PTES.",
		"security.totals": [
			{ value: 6, label: "Críticos" },
			{ value: 9, label: "Altos" },
			{ value: 4, label: "Médios" },
			{ value: 6, label: "Informativos" },
		],
		"security.totals-caption": "25 achados, avaliados com CVSS v3.1",
		"security.findings-title": "Tipos de achados",
		"security.findings": [
			"Componente sem suporte com vulnerabilidade de execução remota de código (verificada pela versão, sem exploração).",
			"Exposição de dados pessoais sem autenticação.",
			"Serviço de acesso remoto desatualizado, com autenticação por senha habilitada.",
			"Proteção CSRF presente no formulário, mas sem validação no servidor.",
			"Ausência de bloqueio de contas e limitação de tentativas.",
			"Enumeração de usuários por meio de uma API pública.",
		],
		"security.observation":
			"O código das aplicações estava razoavelmente bem configurado, mas a infraestrutura subjacente acumulava dívida técnica crítica. As senhas administrativas resistiram à força bruta, e não houve injeção SQL nem XSS explorável.",
		"security.deliverables":
			"Entregáveis: relatório com evidências, avaliação CVSS v3.1, cadeia de ataque de ponta a ponta e remediações por plataforma.",
		"security.note": "Informações anonimizadas por confidencialidade.",
		// Technologies
		"technologies.prefix": "Meu",
		"technologies.title": "Stack",
		"technologies.list": [
			{
				name: "React",
				subtitle: "Biblioteca JavaScript para interfaces",
				description:
					"Biblioteca para construir interfaces a partir de componentes reutilizáveis. É a base dos meus frontends.",
			},
			{
				name: "Next.js",
				subtitle: "O framework React para a web",
				description:
					"Framework para aplicações com renderização no servidor, rotas e deploy otimizado. Uso no meu editor Markdown.",
			},
			{
				name: "TypeScript",
				subtitle: "JavaScript com tipos",
				description:
					"Adiciona tipagem estática ao JavaScript para detectar erros antes de executar e manter o código sustentável conforme cresce.",
			},
			{
				name: "Tailwind CSS",
				subtitle: "Framework CSS baseado em utilitários",
				description:
					"Permite construir interfaces responsivas e consistentes com rapidez, sem sair do HTML.",
			},
			{
				name: "Java",
				subtitle: "Linguagem de backend",
				description:
					"A linguagem com a qual desenvolvi meu sistema de reservas, na versão 21.",
			},
			{
				name: "Spring Boot",
				subtitle: "Framework Java para backend",
				description:
					"Framework para APIs REST e serviços. É o núcleo do meu sistema de reservas.",
			},
			{
				name: "Node.js",
				subtitle: "JavaScript no servidor",
				description:
					"Ambiente de execução para APIs e ferramentas em JavaScript e TypeScript.",
			},
			{
				name: "PostgreSQL",
				subtitle: "Banco de dados relacional",
				description:
					"Banco de dados que uso para persistir informações com integridade transacional.",
			},
			{
				name: "Apache Kafka",
				subtitle: "Plataforma de eventos",
				description:
					"Uso para coordenar reservas concorrentes por meio de eventos.",
			},
			{
				name: "Docker",
				subtitle: "Contêineres",
				description:
					"Empacoto e implanto minhas aplicações de forma reproduzível.",
			},
			{
				name: "AWS",
				subtitle: "Nuvem",
				description: "Deploy no EC2 e laboratórios práticos com S3 e IAM.",
			},
		],
		// Credentials
		"credentials.prefix": "Credenciais e",
		"credentials.title": "Formação",
		"credentials.ibm-title": "IBM Mainframe (z/OS)",
		"credentials.in-progress": "Em formação: COBOL",
		"credentials.aws-title": "AWS",
		"credentials.aws-text":
			"Deploy no EC2, pipeline CI/CD com GitLab Runner e S3, e laboratórios no Workshop Studio.",
		"credentials.others-title": "Certificações",
		// Footer
		"footer.self-description":
			"Aplicações web completas, da interface ao backend, com foco em desempenho e segurança.",
		"footer.blog-title": "Artigos técnicos",
		"footer.blog-description":
			"Escrevo sobre o que construo: padrões de projeto em TypeScript e programação assíncrona em JavaScript.",
		"footer.blog-button-text": "Ler o blog",
		"footer.copyright": "Desenvolvido por Cristian Farias.",
		"footer.back-to-top-label": "Voltar ao topo",
		// 404
		"404.title": "Página Não Encontrada",
		"404.description": "O endereço que você procura não existe ou foi movido.",
		"404.button-text": "Voltar ao início",
	},
};
