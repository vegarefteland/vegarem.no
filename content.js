 /* ================================================================
 * SITE CONTENT — edit this file to update your portfolio text.
 * No other files need to be touched for content changes.
 * ================================================================ */
const SITE = {

  name: "Vegar Efteland Melhus",   // nav name, browser tab title and page heading


  /* ── Projects ───────────────────────────────────────────────────
   * title:       displayed on the card and project page (Title Case)
   * folder:      image subfolder → images/projects/01/
   * cover:       thumbnail shown on the home grid
   * wip:         true shows a "work in progress" page instead of the
   *              project (also hides it from "View next"). Omit or false.
   * layout:      "grid" for 2-column, omit for full-width stack
   * description: text on the project page — use \n\n for a new paragraph
   *              and \n\n\n before a new section or the closing
   *              "Software used: …" line. Section headings are
   *              <strong>Heading:</strong><br>.
   * year:        optional — shown as a pill next to "Description"
   *              (e.g. "2024", "2022–2026", "Ongoing"). Omit to hide.
   * keywords:    optional — pills that rise in on the home-page card
   *              on hover, e.g. ["Branding", "Print"]. Omit for none.
   * mat:         optional — true puts every side-by-side image on an
   *              identical light tile, so pieces with slightly different
   *              proportions (e.g. posters) still line up. Omit for none.
   * ────────────────────────────────────────────────────────────── */
  projects: [
    {
      title: "Knurr Display",
      folder: "01",
      cover: "images/projects/01/cover.mp4",
      wip: false,
      year: "2026",
      keywords: ["Typeface Design", "Type Specimen Print", "Student Project"],
      description:
        "Knurr Display is a module-based display typeface developed during a visual communication course at the University of Bergen. Every letter is built from a skeleton of connected nodes, giving the family a systematic, constructed logic paired with an organic, hand-drawn expression.\n\nThe typeface comes in two versions, Knurr and Knurr Node, each in three styles: Regular, Regular Italic and Regular Italic+. Knurr Node exposes the underlying system by cutting negative holes where each node begins and ends, reading as more mechanical and structural than the softer, closed forms of Knurr Regular. The Italic+ styles push the slant and connections further for a more energetic display setting.\n\n\nSoftware used: Glyphs 4, InDesign & Photoshop",
    },
    {
      title: "Arboretet",
      folder: "02",
      cover: "images/projects/02/cover.mp4",
      wip: false,
      year: "2026",
      keywords: ["Visual Identity", "Design System", "Student Project"],
      description:
        "<strong>Student Project in collaboration with:</strong><br>Dorthea Førland Solem, Olga Nørager-Nielsen & Sofiia Kundriutskova\n\n\n<strong>Client:</strong><br>Arboretet i Bergen is a botanical garden located at Milde, just south of Bergen, Norway. Spanning over 300 acres, it houses one of the largest collections of trees, shrubs and plants in Scandinavia.\n\n\n<strong>Concept:</strong><br>Over six weeks, the project moved through market positioning research, analysis of long-term ambitions and values, target audience mapping, concept development, design strategy and the final visual identity itself.\n\nThe concept explores how one can control the uncontrollable. By this we mean finding systems within chaos and exploring how chaos can be used as an effect to spark curiosity. Controlling the uncontrollable plays on how the plants at \"Arboretet\" are wild, yet do not grow naturally in the area. \"Arboretet\" is a curated, living museum even though it does not appear that way at first glance.",
    },
    {
      title: "Poster Design",
      folder: "03",
      cover: "images/projects/03/cover.webp",
      wip: false,
      year: "2023–2026",
      keywords: ["Print", "Poster", "Typography"],
      mat: true,
      description:
        "Selected poster design projects.\n\n" +
        "School assignments and concept design work.",
    },
    {
      title: "Motion Graphics & Animation",
      folder: "04",
      cover: "images/projects/04/cover.mp4",
      wip: false,
      year: "2025–2026",
      keywords: ["Motion Graphics", "Animation"],
      description:
        "Selection of motion and animation projects, made in school and personal work contexts.\n\n\n<strong>(01) Showreel:</strong><br>Promotional video showcasing motion and design work.\n\n\n<strong>(02) Animation Course – Group Project:</strong><br>Selected scene of my part in a group final assignment.\n\n<strong>In collaboration with:</strong><br><a href='https://swaydesign.no/' target='_blank' rel='noopener'>Jonathan Kindingstad<svg viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'><path d='M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5' stroke='currentColor' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/></svg></a> & <a href='https://eliasskog.no/' target='_blank' rel='noopener'>Elias Olai Skog<svg viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'><path d='M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5' stroke='currentColor' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/></svg></a>\n\n\nSoftware used: After Effects, Premiere Pro, Photoshop & InDesign",
    },
    {
      title: "Modular Desk Interface",
      folder: "05",
      cover: "images/projects/05/cover.webp",
      wip: false,
      year: "2026",
      keywords: ["3D Modeling", "Product Concept", "Blender"],
      description:
        "Modular Desk Interface concept. Inspired by the design language of Braun and Teenage Engineering. " +
        "Built around physical buttons and knobs, materials include sandblasted steel with a matte finish.\n\n" +
        "\nSoftware used: Blender",
    },
    {
      title: "Formula 1 Team Merch",
      folder: "06",
      cover: "images/projects/06/cover.webp",
      wip: false,
      year: "2025–2026",
      keywords: ["Merch Design", "Product Concept", "Motorsport"],
      description:
        "Ongoing personal project.\n\n" +
        "Designing retro-inspired Formula 1 merch for every team on the grid.",
    },
  ],


  /* ── Archive ────────────────────────────────────────────────────
   * archiveIntro: text shown above the archive grid.
   * Archive images are loaded automatically from images/archive/
   * by numbering them 01, 02, 03 … (webp / jpg / jpeg / png / gif).
   * ────────────────────────────────────────────────────────────── */
  archiveIntro: "Personal projects, ideas, experiments and concepts",


  /* ── About ──────────────────────────────────────────────────────
   * born:      birth date (YYYY-MM-DD) — {age} in the bio is worked out
   *            from it, and on the birthday shows as e.g. (21🎉🥳)
   * bio:       the intro paragraph at the top
   * currently: one entry each — years (e.g. "2025–" for ongoing), title, and an
   *            optional place line underneath
   * contact:   label above, text shown, and where the link goes
   *            (mailto: for email, tel: for phone; web links open in a new tab)
   * software:  shown in two columns
   * skills:    shown in one column next to software
   * ────────────────────────────────────────────────────────────── */
  about: {
    born: "2006-01-06",
    bio: "I'm Vegar ({age}), a second-year Design & Visual Communication student at the University of Bergen.",

    currently: [
      { years: "2025–", title: "BA – Design & Visual Communication",
        place: "Faculty of Fine Art, Music and Design (University of Bergen)" },
      { years: "2026–", title: "Volunteer Designer",
        place: "Bergen sikkerhetskonferanse 2028 (Bergen Security Conference 2028)" },
    ],

    contact: [
      { label: "Mail",      text: "vegarefteland@gmail.com", url: "mailto:vegarefteland@gmail.com" },
      { label: "Instagram", text: "@vegar.efteland",         url: "https://instagram.com/vegar.efteland" },
      { label: "Phone",     text: "+47 465 14 663",          url: "tel:+4746514663" },
      { label: "LinkedIn",  text: "Vegar Efteland Melhus",   url: "https://www.linkedin.com/in/vegar-efteland-melhus-702684320/" },
    ],

    software: [
      "Photoshop", "Illustrator", "InDesign", "After Effects",
      "Premiere Pro", "Blender", "Glyphs 4", "Figma",
    ],

    skills: [
      "Graphic Design", "Motion Graphics", "3D Modeling", "Photography",
    ],
  },

};
