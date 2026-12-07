// Tout le contenu du portfolio est ici : remplace les textes entre crochets.

export const site = {
  name: "Paul-Erwin Koffi",
  shortName: "PEK",
  role: "[Ton rôle — ex. Développeur web & étudiant en informatique]",
  email: "[ton.email@exemple.com]",
  location: "[Ville, Pays]",
  links: {
    github: "https://github.com/[ton-pseudo]",
    linkedin: "https://www.linkedin.com/in/[ton-profil]",
  },

  hero: {
    // Le mot surligné en jaune
    before: "Je code",
    highlight: "des sites",
    after: "qui marquent",
    intro:
      "[Une ou deux phrases sur toi : ce que tu fais, ce que tu cherches (stage, emploi, projets) et ce qui te rend unique.]",
  },

  stack: [
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Python",
    "Node.js",
    "Git",
    "Figma",
  ],

  stats: [
    { value: "[0]", label: "projets réalisés" },
    { value: "[0]", label: "années de code" },
    { value: "[0]", label: "langages maîtrisés" },
    { value: "∞", label: "tasses de café" },
  ],

  services: [
    {
      title: "Développement web",
      text: "[Sites et applications rapides, accessibles, du design au déploiement.]",
      color: "bg-sun",
    },
    {
      title: "Interfaces",
      text: "[Intégration fidèle de maquettes, animations, responsive.]",
      color: "bg-bubble",
    },
    {
      title: "Données & scripts",
      text: "[Automatisation, analyse de données, outils internes.]",
      color: "bg-sky",
    },
  ],

  projects: [
    {
      title: "[Projet 1]",
      text: "[Ce que fait le projet, ton rôle, le résultat.]",
      tags: ["Next.js", "TypeScript"],
      href: "#",
      color: "bg-sun",
    },
    {
      title: "[Projet 2]",
      text: "[Ce que fait le projet, ton rôle, le résultat.]",
      tags: ["Python", "Data"],
      href: "#",
      color: "bg-mint",
    },
    {
      title: "[Projet 3]",
      text: "[Ce que fait le projet, ton rôle, le résultat.]",
      tags: ["React", "API"],
      href: "#",
      color: "bg-bubble",
    },
    {
      title: "[Projet 4]",
      text: "[Ce que fait le projet, ton rôle, le résultat.]",
      tags: ["Figma", "UI"],
      href: "#",
      color: "bg-sky",
    },
  ],

  timeline: [
    {
      period: "[2025 — aujourd'hui]",
      title: "[Poste ou diplôme]",
      place: "[Entreprise ou école]",
      text: "[Une phrase sur ce que tu y fais.]",
    },
    {
      period: "[2023 — 2025]",
      title: "[Poste ou diplôme]",
      place: "[Entreprise ou école]",
      text: "[Une phrase sur ce que tu y fais.]",
    },
    {
      period: "[2021 — 2023]",
      title: "[Poste ou diplôme]",
      place: "[Entreprise ou école]",
      text: "[Une phrase sur ce que tu y fais.]",
    },
  ],
} as const;
