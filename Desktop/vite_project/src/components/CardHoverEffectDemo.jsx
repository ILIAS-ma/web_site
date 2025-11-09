import { HoverEffect } from "../components/card-hover-effect";

export function CardHoverEffectDemo() {
  return (
    <div
      className="w-full text-white py-16 mt-0"
      style={{
        background: "linear-gradient(to bottom, #ffffff, #f8f9fa, #e9ecef, #dee2e6)",
      }}
    >
      <div className="max-w-5xl mx-auto px-8">
        <HoverEffect
          items={skills}
          className="[--hover-bg:rgba(59,130,246,0.15)]"
        />
      </div>
    </div>
  );
}

export const skills = [
  {
    title: "Langages & Frameworks",
    description:
      "HTML, CSS, JavaScript, PHP (MVC), Node.js, MySQL, WordPress, WooCommerce",
    link: "https://developer.mozilla.org",
  },
  {
    title: "Outils & Technologies",
    description:
      "Git, Trello, Jira, Figma, Photoshop, Canva, VS Code, hébergement web",
    link: "https://github.com",
  },
  {
    title: "Méthodologies",
    description:
      "Développement Agile, gestion de projet, conception et déploiement complet d’applications web",
    link: "https://agilemanifesto.org",
  },
  {
    title: "UX/UI Design",
    description:
      "Création de maquettes, prototypage, optimisation de l’expérience utilisateur et responsive design",
    link: "https://www.figma.com",
  },
  {
    title: "Analyse & Optimisation",
    description:
      "SEO, statistiques, analyse de performances, amélioration de l’expérience utilisateur",
    link: "https://developers.google.com/search",
  },
  {
    title: "Communication & Soft Skills",
    description:
      "Communication orale et écrite, travail en équipe pluridisciplinaire, curiosité, autonomie et bonne gestion du stress",
    link: "#",
  },
];
