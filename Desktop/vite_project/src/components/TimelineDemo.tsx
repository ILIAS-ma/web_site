"use client";

import { Timeline } from "../components/timeline";

export function TimelineDemo() {
  const data = [
    // 🔹 EXPÉRIENCES PROFESSIONNELLES
    {
      title: "2025 — Plateforme Anti-Gaspillage Alimentaire (Clichy)",
      content: (
        <div style={{ padding: "24px" }}>
          <h4 className="text-base md:text-lg font-semibold text-black mb-3">
            Développeur Full-Stack (Stage)
          </h4>
          <p className="text-sm md:text-lg text-black leading-relaxed">
            Développement d'une application web de lutte contre le gaspillage alimentaire avec{" "}
            <span className="font-semibold text-black">PHP/MVC, Node.js, MySQL, HTML, CSS et JavaScript</span>.
            <br />
            • Gestion utilisateurs, contenus et droits d'accès<br />
            • Base de données MySQL sécurisée<br />
            • Tests, documentation et méthode Agile
          </p>
        </div>
      ),
    },
    {
      title: "2024 — Basket Game (Projet E-commerce)",
      content: (
        <div style={{ padding: "24px" }}>
          <h4 className="text-base md:text-lg font-semibold text-black mb-3">
            Concepteur Web / UX Designer
          </h4>
          <p className="text-sm md:text-lg text-black leading-relaxed">
            Création d'un site e-commerce dédié aux équipements de basket-ball avec{" "}
            <span className="font-semibold text-black">WordPress et WooCommerce</span>.
            <br />
            • Maquettes UX/UI sous Figma<br />
            • Intégration front-end responsive<br />
            • Optimisation des performances et du parcours utilisateur
          </p>
        </div>
      ),
    },
    {
      title: "2023 — Association Ensemble On Est Plus Fort",
      content: (
        <div style={{ padding: "24px" }}>
          <h4 className="text-base md:text-lg font-semibold text-black mb-3">
            Développeur Web (Stage)
          </h4>
          <p className="text-sm md:text-lg text-black leading-relaxed">
            Création de plateformes dynamiques (football, site de news) en{" "}
            <span className="font-semibold text-black">PHP/MVC, Node.js, MySQL, HTML, CSS et JavaScript</span>.
            <br />
            • Interfaces administrateur CRUD<br />
            • Sécurisation des accès et validation des entrées<br />
            • Documentation et travail en équipe Agile
          </p>
        </div>
      ),
    },
    // 🔹 PARCOURS SCOLAIRE
    {
      title: "2023 – 2026 — IIM Digital School (La Défense)",
      content: (
        <div style={{ padding: "24px" }}>
          <h4 className="text-base md:text-lg font-semibold text-black mb-3">
            Bachelor Coding & Digital Innovation
          </h4>
          <p className="text-sm md:text-lg text-black leading-relaxed">
            Formation en{" "}
            <span className="font-semibold text-black">
              Développement Web, Gestion de projet Agile, UX/UI Design, Bases de données et Machine Learning
            </span>.
            <br />
            • Projets full-stack en équipe<br />
            • Méthodologie Agile (Scrum, Kanban)<br />
            • Prototypage UX/UI sous Figma
          </p>
        </div>
      ),
    },
    {
      title: "2022 – 2023 — Sorbonne Paris Nord",
      content: (
        <div style={{ padding: "24px" }}>
          <h4 className="text-base md:text-lg font-semibold text-black mb-3">
            Classe Préparatoire – Sciences de l'Ingénieur
          </h4>
          <p className="text-sm md:text-lg text-black leading-relaxed">
            Formation orientée{" "}
            <span className="font-semibold text-black">mathématiques, physique et informatique</span>.
            Développement des compétences analytiques, rigueur scientifique et logique algorithmique.
          </p>
        </div>
      ),
    },
    {
      title: "2019 – 2022 — Lycée Jean Zay",
      content: (
        <div style={{ padding: "24px" }}>
          <h4 className="text-base md:text-lg font-semibold text-black mb-3">
            Baccalauréat Général — Spécialités Mathématiques & Physique-Chimie
          </h4>
          <p className="text-sm md:text-lg text-black leading-relaxed">
            Formation scientifique complète alliant logique, raisonnement et résolution de problèmes complexes.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip text-black py-20 timeline-demo" style={{ backgroundColor: "#ffffff" }}>
      <Timeline data={data} />
    </div>
  );
}
