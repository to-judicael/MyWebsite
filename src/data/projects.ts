import type { ImageMetadata } from "astro";
import type { Key } from "./i18n";
import sophro from "../assets/projects/sophro.png";
import tptd from "../assets/projects/tptd.png";
import citeU from "../assets/projects/citeU.png";
import game from "../assets/projects/2d.png";

export interface Project {
  id: string;
  year?: string;
  title: Key;
  desc: Key;
  tags: string[];
  /** Capture d'écran (optimisée automatiquement par Astro). */
  image?: ImageMetadata;
  /** Icône Font Awesome affichée quand il n'y a pas de capture. */
  icon?: string;
  /** Lien vers le code ou la démo. Laisser vide tant qu'il n'y en a pas : le bouton est masqué. */
  url?: string;
}

// Ordre d'affichage = ordre du CV (du plus récent au plus ancien).
export const projects: Project[] = [
  {
    id: "sae-s4",
    year: "2026",
    title: "proj_sae4_title",
    desc: "proj_sae4_desc",
    tags: ["Godot", "GDScript", "JavaScript", "Multijoueur"],
    icon: "fa-gamepad",
  },
  {
    id: "sophro",
    year: "2025 – 2026",
    title: "proj_sophro_title",
    desc: "proj_sophro_desc",
    tags: ["Astro", "Tailwind CSS", "React", "SEO"],
    image: sophro,
  },
  {
    id: "group",
    year: "2025",
    title: "proj_group_title",
    desc: "proj_group_desc",
    tags: ["Java", "MySQL", "PHP", "API REST"],
    image: tptd,
  },
  {
    id: "citeu",
    year: "2025",
    title: "proj_citeu_title",
    desc: "proj_citeu_desc",
    tags: ["Java", "Swing", "UML"],
    image: citeU,
  },
  {
    id: "game",
    year: "2024",
    title: "proj_game_title",
    desc: "proj_game_desc",
    tags: ["C++", "SDL2"],
    image: game,
  },
  {
    id: "db",
    year: "2024",
    title: "proj_db_title",
    desc: "proj_db_desc",
    tags: ["SQL", "UML"],
    icon: "fa-database",
  },
  {
    id: "network",
    title: "proj_network_title",
    desc: "proj_network_desc",
    tags: ["Réseau", "SSH", "Routage"],
    icon: "fa-network-wired",
  },
];
