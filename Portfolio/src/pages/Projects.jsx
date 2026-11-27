import { useEffect, useMemo, useRef, useState } from "react";
import { Folder, Globe } from "lucide-react";
import akMarketImage from "../assets/Tgmarket.webp";
import boitierFinaleImage from "../assets/BOITIERFINALE.webp";
import pcb1Image from "../assets/PCB1.webp";
import pcb2Image from "../assets/PCB2.webp";
import boitierImprimeImage from "../assets/BOITIERIMPRIMER.webp";
import etdvImage from "../assets/ETDV Eglise.webp";
import archiviaImage from "../assets/archivia.webp";
import nanofileImage from "../assets/nanofile.webp";
import gestdocImage from "../assets/gestdoc.webp";
import siteVideoImage from "../assets/siteVideo.webp";

const categories = ["Tous", "Gestion", "Site web", "Électronique", "Prototypage", "En cours"];

const projects = [
  {
    title: "GestDoc",
    category: "Gestion",
    image: gestdocImage,
    subtitle: "Plateforme de gestion de documents scolaires",
    desc: "Application fullstack de partage de documents scolaires avec React, Express, PostgreSQL, authentification JWT, upload Cloudinary et dashboard admin.",
    techs: ["React", "Express", "PostgreSQL", "Tailwind CSS", "Prisma", "Cloudinary", "JWT", "TanStack Query"],
    github: "https://github.com/AMOUZOU-Kodjo/gestdoc",
    demo: "https://gestdoc-lac.vercel.app/",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "ETDV Église",
    category: "Site web",
    image: etdvImage,
    subtitle: "Site web officiel",
    desc: "Application web complète pour l'église ETDV : programmes, événements, galerie média, contact et dashboard admin. Stack full-stack avec backend Express et PostgreSQL.",
    techs: ["React", "Express", "PostgreSQL", "Tailwind CSS", "Cloudinary"],
    github: "https://github.com/AMOUZOU-Kodjo/eglise-etdv",
    demo: "https://etdv.pages.dev/",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "SiteVideo",
    category: "Gestion",
    image: siteVideoImage,
    subtitle: "Plateforme de gestion de contenu multimédia",
    desc: "Plateforme fullstack de gestion et vente de contenu numérique (vidéos, PDF, audio) avec authentification JWT, catalogue filtré, bibliothèque personnelle, intégration YouTube, dashboard admin et système de rôles.",
    techs: ["React", "Express", "PostgreSQL", "Tailwind CSS", "DaisyUI", "JWT", "Cloudinary", "YouTube API", "Recharts"],
    github: "https://github.com/AMOUZOU-Kodjo/sitevideo",
    demo: "https://savoirbox.vercel.app/",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Biblio Archivia",
    category: "Gestion",
    image: archiviaImage,
    subtitle: "Bibliothèque et archives numériques",
    desc: "Plateforme de gestion d'une bibliothèque numérique : catalogue, recherche, emprunts et archivage de documents.",
    techs: ["React", "Express", "PostgreSQL", "Tailwind CSS", "Cloudinary"],
    github: null,
    demo: "https://biblio-archivia.me/",
    gradient: "from-sky-500 to-indigo-500",
  },
  {
    title: "OccasionTG",
    category: "Site web",
    image: akMarketImage,
    subtitle: "Frontend d'une marketplace d'occasion",
    desc: "Développement du frontend d'une plateforme de vente d'occasion : interface responsive, catalogue produits, panier et navigation.",
    techs: ["React", "JavaScript", "Tailwind CSS", "DaisyUI", "React Router"],
    github: null,
    demo: "https://ak-market.pages.dev/",
    gradient: "from-orange-500 to-rose-500",
  },
  {
    title: "NanoFile",
    category: "En cours",
    status: "En cours",
    image: nanofileImage,
    subtitle: "Plateforme de gestion de fichiers",
    desc: "Développement frontend en cours d'une plateforme de gestion de fichiers, avec intégration d'une API OpenAPI pour le téléversement, la liste et le partage.",
    techs: ["React", "JavaScript", "Tailwind CSS", "OpenAPI", "Axios"],
    github: null,
    demo: "https://nanofile.tech/",
    gradient: "from-fuchsia-500 to-violet-500",
  },
  {
    title: "Conception de boîtier",
    category: "Prototypage",
    images: [boitierFinaleImage, boitierImprimeImage],
    subtitle: "Projet PNFA Fab Manager",
    desc: "Conception et prototypage d'un boîtier : modélisation, fabrication additive et assemblage du prototype final.",
    techs: ["CAO", "Modélisation 3D", "Impression 3D", "Prototypage"],
    github: "https://github.com/PNFA-FAB-MANAGER-MEN/pnfa2026-AMOUZOU-Kodjo",
    demo: null,
    gradient: "from-lime-500 to-emerald-500",
  },
  {
    title: "Sonnérie scolaire intelligente",
    category: "Électronique",
    images: [pcb1Image, pcb2Image],
    subtitle: "Projet PNFA Fab Manager",
    desc: "Participation à la réalisation d'une sonnerie scolaire intelligente : deux cartes XIAO ESP32 communiquent entre elles via le protocole ESP-NOW.",
    techs: ["Électronique", "XIAO ESP32", "ESP-NOW", "PCB"],
    github: "https://github.com/PNFA-FAB-MANAGER-MEN/pnfa2026-AMOUZOU-Kodjo",
    demo: null,
    gradient: "from-teal-500 to-cyan-500",
  },
];

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState("Tous");

  const visibleProjects = useMemo(
    () => (active === "Tous" ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  return (
    <div className="max-w-6xl mx-auto">
      <FadeIn>
        <h1 className="text-4xl font-bold mb-2">Mes projets</h1>
        <p className="text-base-content/60 mb-6">Quelques réalisations</p>
      </FadeIn>

      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filtrer les projets">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`btn btn-sm ${active === category ? "btn-primary" : "btn-ghost"}`}
            aria-pressed={active === category}
          >
            {category}
          </button>
        ))}
      </div>

      {visibleProjects.length === 0 ? (
        <div className="text-center py-20 text-base-content/40">
          <Folder size={48} className="mx-auto mb-4 opacity-50" />
          <p>Aucun projet dans cette catégorie.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, i) => (
            <FadeIn key={project.title} delay={200 + i * 120} className="h-full">
              <div className="group flex h-full flex-col">
                <div className="relative h-48 mb-4 overflow-hidden rounded-2xl border border-base-300 bg-base-300 shadow-sm">
                  <div className={`absolute inset-x-0 top-0 z-10 h-2 bg-gradient-to-r ${project.gradient}`} />

                  {project.images ? (
                    <div className="grid h-full grid-cols-2 gap-0.5">
                      {project.images.map((src, index) => (
                        <img
                          key={src}
                          src={src}
                          alt={`Aperçu ${index + 1} de ${project.title}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ))}
                    </div>
                  ) : project.image ? (
                    <img
                      src={project.image}
                      alt={`Aperçu de ${project.title}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className={`relative h-full overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                      <div className="absolute top-3 left-3 flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-white/70" />
                        <span className="w-2 h-2 rounded-full bg-white/50" />
                        <span className="w-2 h-2 rounded-full bg-white/30" />
                      </div>
                      <div className="absolute inset-x-6 top-9 h-3 rounded bg-white/30" />
                      <div className="absolute inset-x-6 top-16 h-3 w-2/3 rounded bg-white/20" />
                      <div className="absolute inset-x-6 top-24 h-8 rounded-lg bg-white/10" />
                      <Folder size={36} className="absolute bottom-3 right-4 text-white/40" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 rounded-2xl bg-base-200/40 border border-base-300 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                        <Folder size={22} className="text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold group-hover:text-primary transition-colors">
                          {project.title}
                          {project.status && (
                            <span className="badge badge-sm badge-warning ml-2 border-none align-middle">{project.status}</span>
                          )}
                        </h2>
                        {project.subtitle && (
                          <p className="text-sm text-base-content/50">{project.subtitle}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-base-content/70 leading-relaxed flex-1">{project.desc}</p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.techs.map((tech) => (
                      <span
                        key={tech}
                        className="badge badge-sm bg-primary/10 text-primary border-none hover:bg-primary/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-base-300">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm gap-2 flex-1 hover:bg-primary/10 hover:text-primary transition-all"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                        Code
                      </a>
                    )}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn btn-sm gap-2 flex-1 bg-gradient-to-r ${project.gradient} text-white border-none hover:opacity-90 transition-opacity shadow-lg`}
                      >
                        <Globe size={16} />
                        Demo
                      </a>
                    ) : (
                      <button className="btn btn-sm gap-2 flex-1 btn-ghost text-base-content/30 cursor-not-allowed" disabled>
                        <Globe size={16} />
                        Demo
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
}
