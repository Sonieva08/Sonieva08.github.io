
const PORTFOLIO = {
  profile: {
    name: "Sonieva Oliviera ALPHONSE",
    title: "Développeur de solutions numériques | Informatique & Cybersécurité",
    intro: "Je conçois des applications et des solutions numériques en associant développement logiciel, réflexion fonctionnelle et intérêt pour la cybersécurité. À travers mes projets académiques et personnels, j'explore la création d'outils utiles, la gestion des systèmes d'information et les enjeux de sécurité. Je suis ouvert aux opportunités professionnelles, aux stages et aux collaborations qui me permettront de contribuer à des projets concrets et de renforcer mes compétences.",
    availability: "Ouvert aux opportunités professionnelles, stages et collaborations",
    photo: "images/profile/photo.jpg",
    logo: "images/profile/logo.webp",
    contactText: "Vous avez une opportunité, un projet ou souhaitez échanger autour des technologies ? Contactez-moi.",
    about: [
      {
        icon: "school",
        title: "Parcours",
        text: "Titulaire d'une Licence en Sciences Informatiques à l'Université de Technologie d'Haïti (UNITECH) et en fin de parcours de DESS en cybersécurité dans le cadre du programme UNITECH–BRH."
      },
      {
        icon: "terminal",
        title: "Ce que je fais",
        text: "Développement d'applications, conception de solutions numériques, systèmes d'information, réseaux et découverte des pratiques de cybersécurité."
      },
      {
        icon: "lightbulb",
        title: "Ma démarche",
        text: "Analyser le besoin et les contraintes, structurer une solution, concevoir, développer, tester et améliorer progressivement."
      }
    ]
  },

  links: {
    email: "alphonseolivier07@gmail.com",
    linkedin: "https://www.linkedin.com/in/sonieva07/",
    github: "https://github.com/Sonieva08",
    cv: "documents/CV_Sonieva_Oliviera_Alphonse.pdf"
  },

  skills: [
    {
      category: "Développement",
      icon: "code",
      description: "Conception et réalisation d'applications",
      items: [
        "C#",
        "ASP.NET Web Forms",
        "Java",
        "Python",
        "HTML",
        "CSS",
        "JavaScript",
        "MVC/MVVM"
      ]
    },
    {
      category: "Bases de données",
      icon: "database",
      description: "Stockage, requêtes et gestion des données",
      items: [
        "MySQL",
        "Oracle",
        "SQL",
        "Firebase"
      ]
    },
    {
      category: "Cybersécurité",
      icon: "shield",
      description: "Principes de protection et analyse",
      items: [
        "Cyberdéfense",
        "Sécurité réseau",
        "Analyse des risques",
        "Notions de forensique"
      ]
    },
    {
      category: "Réseaux",
      icon: "network",
      description: "Configuration et observation des réseaux",
      items: [
        "Cisco Packet Tracer",
        "Wireshark",
        "Routage",
        "Analyse de trafic",
        "Supervision"
      ]
    },
    {
      category: "Systèmes",
      icon: "server",
      description: "Environnements et administration",
      items: [
        "Windows",
        "Linux Ubuntu/Debian",
        "macOS"
      ]
    },
    {
      category: "Outils",
      icon: "terminal",
      description: "Outils de développement et de productivité",
      items: [
        "Git",
        "GitHub",
        "GitLab",
        "Bash/PowerShell",
        "Microsoft Office",
        "LibreOffice",
        "Google Workspace"
      ]
    }
  ],

  projects: [
    {
      name: "GestFloreChicGirlsStore",
      badge: "Application web",
      icon: "shopping-bag",
      summary: "Application web de gestion des stocks et des ventes pour une boutique de vêtements, réalisée dans le cadre du projet de fin d'études de Licence.",
      problem: "Le suivi manuel des produits et des ventes pouvait entraîner des erreurs, des ruptures de stock et un manque de visibilité sur les opérations.",
      role: "Projet réalisé en binôme : analyse des besoins, conception et développement de fonctionnalités de gestion.",
      features: [
        "Authentification et gestion des utilisateurs par rôle",
        "Gestion des produits et des stocks",
        "Point de vente et panier",
        "Proformas, reçus et rapports",
        "Alertes de stock"
      ],
      security: "Validation côté serveur, requêtes SQL paramétrées et gestion des accès selon les rôles.",
      challenges: "Structurer les opérations de stock et de vente pour qu'elles soient cohérentes avec les besoins d'une boutique.",
      tech: [
        "C#",
        "ASP.NET Web Forms",
        "MySQL",
        "Bootstrap",
        "jQuery / AJAX"
      ],
      images: [
        "images/projects/00-gestflore-connexion.png",
        "images/projects/02-gestflore-enregistrer-produit.png",
        "images/projects/05-gestflore-liste-produits.png",
        "images/projects/08-gestflore-point-de-vente.png"
      ],
      github: "",
      demo: ""
    },

    {
      name: "LajanAnsanm",
      badge: "Projet personnel",
      icon: "users",
      summary: "Plateforme numérique destinée à faciliter l'organisation des groupes de cotisation (sòl/tontine), le suivi des échéances et l'historique des contributions déclarées.",
      problem: "Le suivi des membres, des cotisations, des échéances et des opérations peut devenir difficile lorsque tout est géré manuellement.",
      role: "Initiateur du projet et travail sur le cadrage, les fonctionnalités et l'expérience d'utilisation.",
      features: [
        "Organisation des groupes et des membres",
        "Suivi des cotisations et des échéances",
        "Historique des déclarations de contribution",
        "Outils de suivi et de gestion pour les organisateurs"
      ],
      security: "LajanAnsanm est un outil de suivi : la plateforme ne détient ni ne transfère les fonds des membres. Les contributions sont réalisées directement entre les participants.",
      tech: [
        "Projet web",
        "Conception fonctionnelle",
        "Fintech locale"
      ],
      images: [
        "images/projects/lajanansanm/logo.png",
        "images/projects/lajanansanm/screen-dashboard.jpg",
        "images/projects/lajanansanm/screen-peman.jpg",
        "images/projects/lajanansanm/screen-tontin.jpg"
      ],
      github: "",
      demo: "https://www.lajanansanm.com/"
    },

    {
      name: "LevelUp Quiz",
      badge: "Application éducative",
      icon: "graduation-cap",
      summary: "Application interactive d'apprentissage basée sur des quiz, des catégories thématiques, des niveaux progressifs et un système de récompenses.",
      problem: "Proposer une expérience d'apprentissage interactive permettant aux utilisateurs de tester leurs connaissances, de suivre leur progression et de renforcer leurs compétences à travers des quiz.",
      role: "Conception et développement de l'application.",
      features: [
        "Authentification des utilisateurs",
        "Organisation des quiz par catégories",
        "Évaluation initiale des connaissances",
        "Niveaux de difficulté progressifs",
        "Questions interactives chronométrées",
        "Système de points et XP",
        "Déblocage progressif des niveaux",
        "Suivi des performances et profil utilisateur"
      ],
      security: "Authentification sécurisée par Firebase Auth, sauvegarde des données dans Firestore et gestion des accès.",
      challenges: "Synchroniser les données en temps réel, gérer les niveaux d'XP et les transitions entre les écrans.",
      tech: [],
      images: [
        "images/projects/levelup/logo.png",
        "images/projects/levelup/login.png",
        "images/projects/levelup/categories.png",
        "images/projects/levelup/assessment.png",
        "images/projects/levelup/levels.png",
        "images/projects/levelup/question.png",
        "images/projects/levelup/result.png",
        "images/projects/levelup/profile.png"
      ],
      github: "https://github.com/Sonieva08/LevelUpQuiz",
      demo: ""
    },

    {
      name: "Analyse des risques des systèmes de paiement",
      badge: "Projet académique",
      icon: "shield-check",
      summary: "Étude des risques de cybersécurité associés aux systèmes de paiement en Haïti et réflexion sur des mesures de protection.",
      problem: "Les systèmes de paiement doivent protéger les données, assurer l'intégrité des transactions et contribuer à la continuité des services.",
      role: "Travail de recherche, identification des actifs, analyse des menaces et vulnérabilités, scénarios de risques et architecture de simulation.",
      features: [
        "Identification et classification des actifs",
        "Analyse des menaces et vulnérabilités",
        "Évaluation des risques",
        "Architecture de référence pour un environnement de simulation"
      ],
      tech: [
        "Analyse de risques",
        "ISO/IEC 27001",
        "Architecture réseau"
      ],
      images: [],
      github: "",
      demo: ""
    }
  ],

  certifications: [
    {
      title: "Développement Mobile – Niveau débutant (formation de 60 h à distance)",
      category: "Mobile",
      icon: "smartphone",
      org: "Organisation internationale de la Francophonie (projet D-CLIC)",
      date: "14 juillet 2026"
    },
    {
      title: "Développement mobile – Niveau Intermédiaire",
      category: "Mobile",
      icon: "smartphone",
      org: "Organisation internationale de la Francophonie (projet D-CLIC)",
      date: "4 octobre 2026"
    },
    {
      title: "Introduction to the Threat Landscape 3.0 (français)",
      category: "Cybersécurité",
      icon: "shield",
      org: "Fortinet Training Institute",
      date: "21 avril 2026"
    },
    {
      title: "Basics of Python",
      category: "Programmation",
      icon: "terminal",
      org: "UniAthena, en partenariat avec Cambridge International Qualifications",
      date: "30 janvier 2026"
    }
  ],

  education: [
    {
      title: "DESS en cybersécurité",
      org: "Université de Technologie d'Haïti (UNITECH) / BRH",
      period: "Mars 2025 – décembre 2026",
      description: "Spécialisation en cybersécurité dans le cadre du programme TIC-HAITI–BRH–UNITECH. Diplôme attendu fin décembre 2026.",
      tags: [
        "Cybersécurité"
      ]
    },
    {
      title: "Licence en Sciences Informatiques",
      org: "Université de Technologie d'Haïti (UNITECH)",
      period: "2020–2024",
      description: "Formation universitaire en informatique.",
      tags: [
        "Informatique"
      ]
    }
  ]
};
