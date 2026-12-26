/**
 * INFORMATIONS DU PROFIL
 * =======================
 * Données issues du CV et du profil LinkedIn d'Abdoul Fatao Savadogo.
 */

export const profileData = {
  name: "Abdoul Fatao Savadogo",
  role: "Développeur Full Stack & Étudiant L3 Réseaux",
  headline:
    "Étudiant en Licence 3 Réseaux et Systèmes Informatiques à l'IST et formé en développement Full Stack à l'Orange Digital Center (Angular et Spring). Basé à Ouagadougou, Burkina Faso.",

  photo: {
    src: "/profile.jpg",
    fallback: "/images/domain-dev.jpg",
    alt: "Portrait de Abdoul Fatao Savadogo",
  },

  languages: ["Français", "Anglais", "Mooré"],

  about: {
    summary: [
      "Étudiant en Licence 3 Réseaux et Systèmes Informatiques à l'Institut Supérieur de Technologies (IST), je m'intéresse particulièrement à l'architecture réseau et à la sécurité informatique.",
      "Ma formation Full Stack à l'Orange Digital Center (Angular et Spring) m'a permis de bâtir des applications complètes : interfaces structurées, APIs REST en Java et persistance PostgreSQL.",
      "Installé à Ouagadougou, je souhaite contribuer à des projets techniques exigeants et développer des outils utiles à l'écosystème numérique au Burkina Faso.",
    ],
    highlights: [
      {
        title: "Formation Full Stack",
        organization: "Orange Digital Center · 2026",
        description: "Applications web complètes développées avec Angular et Spring Boot.",
      },
      {
        title: "Licence 3 RSI",
        organization: "IST · 2024 – 2026",
        description: "Réseaux et Systèmes Informatiques, protocoles et infrastructures.",
      },
      {
        title: "Sécurité informatique",
        organization: "Spécialisation en cours",
        description: "Protection des systèmes, bonnes pratiques et résilience applicative.",
      },
      {
        title: "Ancrage local",
        organization: "Ouagadougou, Burkina Faso",
        description: "Ouvert aux stages, collaborations techniques et projets entrepreneuriaux.",
      },
    ],
  },

  experiences: [
    {
      title: "Assoué — Projet Full Stack",
      organization: "Plateforme de gestion de produits recyclés",
      period: "2025 – 2026",
      tasks: [
        "Conception du frontend Angular et du backend Java / Spring Boot relié à PostgreSQL.",
        "Rédaction et validation des scénarios de test des APIs REST avec Postman.",
        "Mise en place des parcours de vente et de suivi des produits recyclés.",
      ],
    },
    {
      title: "Stagiaire technique",
      organization: "Burkina Electronique",
      period: "Août – Sept. 2025",
      tasks: [
        "Maintenance et diagnostic d'équipements électroniques.",
        "Participation aux installations techniques sur le terrain.",
        "Appui aux techniciens lors des interventions curatives.",
      ],
    },
  ],

  education: [
    {
      degree: "Licence 3 Réseaux et Systèmes Informatiques (RSI)",
      school: "Institut Supérieur de Technologies (IST)",
      period: "2024 – 2026",
    },
    {
      degree: "Formation Full Stack (Angular & Spring)",
      school: "Orange Digital Center",
      period: "Juillet – Sept. 2026",
    },
    {
      degree: "Baccalauréat Série D",
      school: "Lycée Privé Arc-en-Ciel (LPARC)",
      period: "2024",
    },
  ],

  contact: {
    email: "abdoulfataosvdg@gmail.com",
    phone: "+226 63 04 00 15",
    location: "Ouagadougou, Secteur 37",
    formSubmitToken: "df66de2efd897dca0f4b8f445319dfdc",
    github: "https://github.com/abdoulfataosvdg-maker",
    linkedin: "https://www.linkedin.com/in/abdoul-fatao-savadogo",
    cvPath: "/cv.pdf",
  },
};
