/**
 * COMPÉTENCES TECHNIQUES ÉVOLUTIVES
 * ==================================
 * Organisées de manière modulaire pour vous permettre d'ajouter très simplement
 * de nouvelles compétences dès que vous les apprenez.
 * 
 * POUR AJOUTER UNE NOUVELLE COMPÉTENCE :
 * --------------------------------------
 * Ajoutez simplement une ligne dans la catégorie correspondante :
 * { name: "Nom de la technologie", description: "Courte précision (optionnelle)" },
 */

export const skillsData = [
  {
    id: "frontend",
    category: "Frontend",
    iconName: "Layout",
    description: "Conception d'interfaces web modernes, ergonomiques et responsives.",
    items: [
      {
        name: "React",
        description: "Développement d'interfaces modulaires en composants réutilisables."
      },
      {
        name: "JavaScript (ES6+)",
        description: "Programmation côté client, manipulation du DOM et appels d'APIs asynchrones."
      },
      {
        name: "HTML5 & CSS3",
        description: "Structure sémantique, accessibilité web et stylisation adaptative."
      },
      {
        name: "Tailwind CSS",
        description: "Mise en page rapide, utilitaires modernes et design réactif mobile-first."
      }
    ]
  },
  {
    id: "backend",
    category: "Backend",
    iconName: "Server",
    description: "Développement logique serveur, APIs sécurisées et gestion des bases de données.",
    items: [
      {
        name: "Java",
        description: "Programmation orientée objet solide et applications d'entreprise."
      },
      {
        name: "Spring Boot",
        description: "Développement d'APIs REST robustes, injection de dépendances et sécurité."
      },
      {
        name: "PostgreSQL",
        description: "Gestion de base de données relationnelle, requêtes SQL et intégrité des données."
      }
    ]
  },
  {
    id: "tools",
    category: "Outils & Méthodes",
    iconName: "Wrench",
    description: "Outils utilisés au quotidien pour le test, le versionnement et la collaboration.",
    items: [
      {
        name: "Git & GitHub",
        description: "Gestion des versions de code, branches et collaboration."
      },
      {
        name: "Postman",
        description: "Test, débogage et validation des endpoints d'APIs REST."
      }
    ]
  },
  {
    id: "network-security",
    category: "Réseaux & Cybersécurité",
    iconName: "Shield",
    description: "Compétences issues de votre parcours Licence 2 RIT et de votre passion pour la sécurité.",
    isUpcoming: false, // Vous pouvez désormais y ajouter librement vos outils et compétences au fur et à mesure
    items: [
      {
        name: "Architecture des Réseaux & Protocoles",
        description: "Étude et compréhension des protocoles TCP/IP, routage et modèle OSI (Licence 2 RIT)."
      },
      {
        name: "Fondamentaux de la Cybersécurité",
        description: "Principes de protection des systèmes, veille sécurité et résilience applicative."
      }
    ],
    placeholderNote: "Vous pouvez ajouter ici de nouveaux outils (ex: Linux, Wireshark, Docker, Nmap...) au cours de votre formation."
  }
];
