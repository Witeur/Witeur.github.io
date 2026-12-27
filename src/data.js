// Tout le contenu du portfolio est ici : modifie ce fichier pour mettre à jour le site.
import geriaImg from './assets/projet-geria.webp'
import codeRunnersImg from './assets/projet-code-runners.webp'
import {
  siPython, siJavascript, siOpenjdk, siPhp, siGnubash, siHtml5, siCss,
  siVuedotjs, siReact, siNodedotjs, siExpress, siFlask, siTailwindcss, siBootstrap, siJquery,
  siMysql, siPostgresql, siSqlite, siMongodb,
  siLinux,
  siGit, siGithubactions, siDocker, siFigma, siDiagramsdotnet, siN8n, siOllama,
  siOwasp, siBurpsuite, siElasticstack,
} from 'simple-icons'

export const profile = {
  name: 'Enzo Bavigne',
  role: 'Étudiant en cybersécurité',
  school: 'Bachelor Epitech',
  location: 'La Réunion',
  availability: 'Recherche un stage en cybersécurité du 4 avril au 31 juillet 2027',
  intro:
    "Je m'intéresse au pentest, à la détection d'intrusions et à la sécurité des applications web. Je suis en 2e année à Epitech, spécialité cybersécurité.",
  about: [
    "Je dépanne des ordinateurs depuis 2022, sous Windows comme sous Linux. J'ai aussi monté mon propre serveur Debian, avec Nextcloud et un accès par VPN.",
    "Pour mon stage, je veux consolider mes bases en systèmes, réseaux et sécurité en entreprise.",
    "En dehors de l'informatique, je joue aux échecs en ligne.",
  ],
  email: 'enzobavigne@gmail.com',
  github: 'https://github.com/Witeur',
  linkedin: 'https://www.linkedin.com/in/bavigne-enzo/',
  cv: '/CV-Enzo-BAVIGNE.pdf',
}

// `category` : 'cyber', 'dev' ou 'hackathon' (filtres).
// `image` : capture du projet (facultatif).
// `link` : lien externe (itch.io, démo…), `repo` : lien GitHub, `download` : fichier dans public/.
export const projects = [
  {
    title: 'SecDojo',
    category: 'cyber',
    context: 'Compétition cybersécurité',
    description:
      'Challenges offensifs : exploitation de vulnérabilités web (injections SQL, XSS) et escalade de privilèges sous Linux.',
    tags: ['SQLi', 'XSS', 'Privesc Linux'],
  },
  {
    title: 'Sécurité d’une IA',
    category: 'cyber',
    context: 'Projet cybersécurité · IA',
    description:
      "Déploiement d'un modèle de langage en local avec Ollama et mise en place de défenses contre l'injection de prompt.",
    tags: ['Ollama', 'LLM', 'Prompt injection'],
  },
  {
    title: 'Aegis · robustesse de filigranes IA',
    category: 'cyber',
    context: "Projet d'équipe · IA & sécurité",
    description:
      "Étude de la robustesse d'un filigrane d'images (watermarking). Ma partie : le pipeline d'évaluation et les métriques de qualité (PSNR, SSIM, LPIPS) pour mesurer si une attaque efface vraiment la marque sans dégrader l'image.",
    tags: ['Python', 'PSNR', 'SSIM', 'LPIPS', 'Évaluation'],
    repo: 'https://github.com/Witeur/aegis-writeup',
  },
  {
    title: 'SentinelX · supervision Wazuh',
    category: 'cyber',
    context: "Projet d'équipe · cyber & full-stack",
    description:
      "Mise en place de Wazuh pour la détection d'intrusions et écriture de règles d'alerte personnalisées.",
    tags: ['Wazuh', 'MITRE ATT&CK', 'SIEM', 'Détection'],
    repo: 'https://github.com/Witeur/sentinelx-writeup',
  },
  {
    title: 'Needle · enquête OSINT',
    category: 'cyber',
    context: 'Cybersécurité',
    description:
      "Enquête en sources ouvertes (OSINT) : collecte, recoupement et cartographie des informations avec OSINTracker.",
    tags: ['OSINT', 'Sherlock', 'exiftool', 'OSINTracker'],
    repo: 'https://github.com/Witeur/needle-writeup',
  },
  {
    title: 'Exegol · 5 machines Boot2Root',
    category: 'cyber',
    context: 'Projet Epitech · pentest',
    description:
      "Attaque de 5 machines, de la reconnaissance à l'accès initial : injection SQL sur WordPress, injection de commandes, exécution de code à distance. Passage en root sur 3 d'entre elles grâce à des règles sudo mal configurées. 8 rapports rédigés, avec les corrections à appliquer.",
    tags: ['Nmap', 'Gobuster', 'RCE', 'Privesc Linux', 'Rapports'],
    repo: 'https://github.com/Witeur/exegol-writeups',
  },
  {
    title: 'Serveur perso',
    category: 'cyber',
    context: 'Projet personnel',
    description:
      'Serveur Debian hébergeant Nextcloud, avec accès SSH par clé et VPN Tailscale.',
    tags: ['Debian', 'Nextcloud', 'SSH', 'Tailscale'],
  },
  {
    title: 'GERIA-THON · Volcano Game Jam 2026',
    category: 'hackathon',
    context: 'Game jam · 2026',
    description:
      "Jeu d'action en pixel art, vu du dessus, où le héros vieillit à chaque boss vaincu. Développé à 4 en Java avec libGDX, en temps limité. Je me suis occupé de la programmation des ennemis.",
    tags: ['Java', 'libGDX', 'Game jam'],
    image: geriaImg,
    link: 'https://lighaak.itch.io/geria-thon',
    linkLabel: 'Voir sur itch.io',
  },
  {
    title: 'Code Runners · hackathon Alvéoles 2026',
    category: 'hackathon',
    context: 'Hackathon · 2026',
    description:
      "Hackathon d'une journée organisé par Alvéoles et Epitech La Réunion. Notre défi : un assistant qui pilote une climatisation à partir de capteurs, avec une IA locale. J'ai développé une grande partie du tableau de bord : températures, énergie, occupants et journal des décisions.",
    tags: ['Python', 'Streamlit', 'n8n', 'Ollama', 'Docker'],
    repo: 'https://github.com/Lophi974/hackathon-defi-3-assistant-clim',
    link: 'https://fr.linkedin.com/posts/alveoles-scic_coderunners-alv%C3%A9oles-epitechr%C3%A9union-activity-7534149633627926528-gaao',
    linkLabel: 'Voir la publication LinkedIn',
    image: codeRunnersImg,
  },
  {
    title: 'Workflow IA',
    category: 'dev',
    context: 'Automatisation',
    description: "Conception d'un workflow automatisé intégrant de l'IA avec n8n.",
    tags: ['n8n', 'IA', 'Automatisation'],
  },
  {
    title: 'Job Aggregator',
    category: 'dev',
    context: "Projet d'équipe · 4 personnes",
    description:
      "Plateforme d'offres d'emploi : import des offres via API, routes et connexion.",
    tags: ['Node.js', 'Express', 'PostgreSQL'],
    repo: 'https://github.com/Witeur/Job-Aggregator',
  },
]

// `icon` : logo simple-icons, ou `fallback` : nom d'une icône de Icon.vue. `hint` : petite explication.
export const skillGroups = [
  {
    title: 'Cybersécurité',
    items: [
      { name: 'Exegol', fallback: 'terminal', hint: 'Environnement de pentest' },
      { name: 'Nmap', fallback: 'radar', hint: 'Scan réseau et ports' },
      { name: 'Burp Suite', icon: siBurpsuite, hint: 'Audit d’applications web' },
      { name: 'sqlmap', fallback: 'database', hint: 'Détection d’injections SQL' },
      { name: 'Gobuster', fallback: 'folderSearch', hint: 'Découverte de répertoires' },
      { name: 'ffuf', fallback: 'search', hint: 'Fuzzing web' },
      { name: 'Hydra', fallback: 'key', hint: 'Test de mots de passe' },
      { name: 'Wazuh', fallback: 'shield', hint: 'SIEM / détection d’intrusions' },
      { name: 'ELK', icon: siElasticstack, hint: 'Analyse de logs' },
      { name: 'OSINTracker', fallback: 'globe', hint: 'Enquêtes OSINT' },
      { name: 'Sherlock', fallback: 'userSearch', hint: 'Recherche de pseudos' },
      { name: 'exiftool', fallback: 'image', hint: 'Métadonnées de fichiers' },
      { name: 'OWASP', icon: siOwasp, hint: 'Bonnes pratiques de sécurité web' },
    ],
  },
  {
    title: 'Systèmes et réseau',
    items: [
      { name: 'Linux', icon: siLinux, hint: 'Debian, Kali, Arch' },
      { name: 'SSH', fallback: 'terminal', hint: 'Accès distant sécurisé' },
      { name: 'Adressage IP', fallback: 'network', hint: 'Plans d’adressage' },
      { name: 'VLAN', fallback: 'layers', hint: 'Notions · Segmentation réseau' },
      { name: 'VPN', fallback: 'lock', hint: 'Tunnels chiffrés' },
      { name: 'Active Directory', fallback: 'users', hint: 'Notions · Annuaire Windows' },
      { name: 'GPO', fallback: 'settings', hint: 'Notions · Stratégies de groupe' },
      { name: 'DNS', fallback: 'globe', hint: 'Notions · Résolution de noms' },
      { name: 'DHCP', fallback: 'server', hint: 'Notions · Attribution d’adresses' },
    ],
  },
  {
    title: 'Langages',
    items: [
      { name: 'Python', icon: siPython },
      { name: 'Java', icon: siOpenjdk },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'PHP', icon: siPhp },
      { name: 'SQL', fallback: 'database' },
      { name: 'Bash', icon: siGnubash },
      { name: 'HTML', icon: siHtml5 },
      { name: 'CSS', icon: siCss },
    ],
  },
  {
    title: 'Frameworks',
    items: [
      { name: 'React', icon: siReact },
      { name: 'Vue.js', icon: siVuedotjs },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express', icon: siExpress },
      { name: 'Flask', icon: siFlask },
      { name: 'jQuery', icon: siJquery },
      { name: 'Tailwind CSS', icon: siTailwindcss },
      { name: 'Bootstrap', icon: siBootstrap },
    ],
  },
  {
    title: 'Bases de données',
    items: [
      { name: 'MySQL', icon: siMysql },
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'SQLite', icon: siSqlite },
      { name: 'MongoDB', icon: siMongodb },
    ],
  },
  {
    title: 'Outils',
    items: [
      { name: 'Git', icon: siGit },
      { name: 'GitHub Actions', icon: siGithubactions },
      { name: 'Docker', icon: siDocker },
      { name: 'Docker Compose', icon: siDocker },
      { name: 'Figma', icon: siFigma },
      { name: 'draw.io', icon: siDiagramsdotnet },
      { name: 'n8n', icon: siN8n },
      { name: 'Ollama', icon: siOllama },
    ],
  },
]

export const experience = [
  {
    title: 'Stagiaire informatique',
    place: 'Mairie de Saint-Paul',
    period: 'Août 2026',
    text: "Cartographie du réseau de la mairie sous draw.io, préparation et raccordement de câbles, tests des liaisons. Observation de l'administration du parc : Active Directory, GPO, DNS, DHCP et RAID.",
    tags: ['draw.io', 'Active Directory', 'GPO', 'DNS', 'DHCP', 'RAID'],
  },
  {
    title: 'Assistance informatique',
    place: 'Autonome',
    period: '2022 — aujourd’hui',
    text: 'Plus de 20 dépannages réalisés (Windows, Linux, matériel), sauvegarde et récupération de données.',
    tags: ['Windows', 'Linux', 'Dépannage'],
  },
]

export const education = [
  {
    title: 'Bachelor Epitech',
    place: 'Saint-André · 2e année, spécialité cybersécurité',
    period: '2025 — aujourd’hui',
    text: '1re année validée (60/60 crédits).',
  },
  { title: 'Baccalauréat STMG', place: 'Lycée Maison Blanche · mention Assez bien', period: '2024 — 2025' },
]

export const languages = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'B1 · TEPitech 685' },
]

export const certifications = [
  { name: 'Certification Pix', date: 'Février 2025', file: '/certification-pix-20250206.pdf' },
]
