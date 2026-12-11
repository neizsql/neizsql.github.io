/* ═══════════════════════════════════════════════
   ✦  CONFIG — c'est le seul fichier à modifier  ✦
   Astuce : ouvre ton site avec ?edit à la fin (ex: tonpseudo.github.io/?edit)
   → panel pour changer textes, pdp, bannière, fond, transparence et musique,
     puis « Publier sur GitHub » (pas besoin de toucher ce fichier).
   ═══════════════════════════════════════════════ */
const CONFIG = {
  /* ───────── PROFIL ───────── */
  name: "N e i Z",
  avatar: "avatar.jpg",                     // "avatar.png" dans le repo — vide = avatar Discord (si discordId) sinon initiale
  banner: "",                     // "banner.jpg" / ".gif" / ".mp4" — vide = dégradé
  enterText: "N e i Z",     // texte de l'écran d'entrée
  bio: "creator of tryrain.fun",     // ligne principale
  tagline: "dev · design · 3D",   // petite ligne en italique sous la bio ("" pour cacher)
  location: "France",
  since: "2026-06-15",            // date affichée en bas ("" pour cacher)

  // Badges à côté du pseudo — icônes : crown star zap gem code flame heart trophy sparkles music
  badges: [
    { icon: "code",  tip: "Developer" },
    { icon: "gem",   tip: "Premium" },
    { icon: "zap",   tip: "Early supporter" },
  ],

  /* ───────── COULEURS ───────── */
  accent: "#ff3d6e",              // couleur du glow, de la barre de musique…
  tint: "#1a0710",                // teinte du fond et des cartes (ex: "#0b1230" bleu nuit, "#0d0d0d" noir)

  /* ───────── FOND ───────── */
  background: "",                 // "bg.jpg" / ".gif" / ".mp4" — vide = fond dégradé animé
  backgroundDim: 0,
  backgroundBlur: 0,

  /* ───────── CARTES ───────── */
  cardOpacity: 0,              // opacité des cartes (0 = transparentes, 1 = opaques)
  cardBlur: 0,                   // flou derrière les cartes, en px

  /* ───────── LIENS (cartes en grille) ───────── */
  // icon : vide = logo du site automatique, "logo.png" = ton image,
  //        ou un nom de marque : discord github tiktok instagram x spotify youtube twitch steam
  links: [
    { title: "GitHub",    url: "https://github.com/neizsql", icon: "github" },
    { title: "Rain",      url: "https://discord.gg/tryrain", sub: "discord.gg/tryrain", icon: "discord" },
    { title: "Contact",   url: "mailto:contact@example.com", icon: "" },
  ],

  /* ───────── DISCORD ───────── */
  // Statut en direct (Lanyard, voir README) — ton ID Discord, "" pour cacher
  discordId: "",
  // Ton serveur (widget dans le carrousel) — juste le code d'invitation (discord.gg/XXXX → "XXXX"), "" pour cacher
  discordInvite: "tryrain",

  /* ───────── WIDGETS (carrousel qu'on fait glisser) ───────── */
  // mets "" pour cacher un widget — le serveur Discord (discordInvite) s'ajoute à la fin
  widgets: {
    github: "neizsql",            // ton pseudo GitHub → profil + grille de contributions
    weather: "Paris",             // une ville → météo en direct
  },

  /* ───────── MUSIQUE + PAROLES ───────── */
  // Les paroles synchronisées sont récupérées automatiquement (lrclib.net) avec le titre + l'artiste.
  // Mets tes mp3 dans le repo. Laisse la liste vide [] pour cacher le lecteur.
  music: [
    { file: "music/luther-amne.mp3", title: "Luther, amne", artist: "uet", cover: "music/luther-amne-cover.jpg" },
  ],
  musicVolume: 0.35,

  /* ───────── WHO AM I (en bas de la page) ───────── */
  portfolio: {
    title: "Who am I",
    text: "Développeur & designer depuis 1 an. J'ai créé Rain (tryrain.fun), une app de musique avec intégration Discord. Modélisation 3D, front-end et reverse engineering.",
    founderOf: { label: "tryrain.fun", url: "https://tryrain.fun" },   // "" pour cacher
    // compétences : slug = nom sur simpleicons.org (ex: "blender", "python") — ajoute "/white" si le logo est trop sombre
    skills: [
      { name: "C++",        slug: "cplusplus" },
      { name: "Blender",    slug: "blender" },
      { name: "Python",     slug: "python" },
      { name: "JavaScript", slug: "javascript" },
      { name: "HTML",       slug: "html5" },
      { name: "CSS",        slug: "css" },
      { name: "VS Code",    slug: "vscodium" },
    ],
    projects: [],                 // tes projets : { title, text, url, tags: [] }
  },

  tilt: 4,                        // effet 3D de la carte (0 = off)
  githubRepo: "neizsql/neizsql.github.io",   // ton repo GitHub (pour le bouton « Publier » du panel)
  viewsKey: "neiz-biolink",       // clé unique du compteur de vues / likes
};
