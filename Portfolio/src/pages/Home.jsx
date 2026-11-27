import { useState, useEffect, useRef } from "react";
import { ArrowRight, Code2, Sparkles, ArrowDown, GraduationCap, Quote, Star, Atom, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import photo from "../assets/IMG-20260402-WA0064.jpg";

const words = [
  "React", "TypeScript", "Tailwind CSS", "JavaScript",
  "HTML", "CSS", "Python", "Fortran 90", "Git",
];

const stats = [
  { value: "8", label: "Projets présentés" },
  { value: "50+", label: "Élèves accompagnés" },
  { value: "2+", label: "Ans d'expérience" },
  { value: "9", label: "Technologies maîtrisées" },
];

const pillars = [
  {
    icon: Code2,
    label: "Développement",
    statement: "Du besoin métier au produit livré.",
    arguments: [
      "Interfaces React propres, rapides et maintenables",
      "API Express/PostgreSQL et intégration OpenAPI",
      "Des projets réellement mis en ligne et utilisés",
    ],
  },
  {
    icon: Atom,
    label: "Physique",
    statement: "La rigueur scientifique comme méthode de travail.",
    arguments: [
      "Licence en Physique — Université de Lomé",
      "Enseignement des sciences physiques et des mathématiques",
      "Professeur de 2e classe — grade administratif",
      "Modéliser, mesurer, vérifier avant de conclure",
    ],
  },
  {
    icon: Wrench,
    label: "FabManager",
    statement: "Faire passer une idée de l'esquisse à l'objet.",
    arguments: [
      "Conception CAO, impression 3D et assemblage",
      "Électronique embarquée : XIAO ESP32, ESP-NOW",
      "Animer, former et rendre le FabLab opérationnel",
      "FabManager certifié PNFA — au service de l'État depuis août 2026",
    ],
  },
];

const services = [
  {
    icon: Code2,
    title: "Développement web",
    desc: "Sites et applications React/Express conçus autour de vos besoins, du prototype à la mise en ligne.",
    price: "À partir de 50 000 FCFA",
  },
  {
    icon: GraduationCap,
    title: "Physique & mathématiques",
    desc: "Un accompagnement rigoureux et concret, du collège au lycée, avec la méthode du physicien.",
    price: "8 000 FCFA / mois",
  },
  {
    icon: Wrench,
    title: "Prototypage & FabLab",
    desc: "De l'idée à l'objet : modélisation 3D, impression, électronique et accompagnement de vos projets.",
    price: "Sur devis",
  },
];

const testimonials = [
  {
    name: "Amina K.",
    role: "Élève, Lycée Amoussoukopé",
    text: "Grâce à ses explications claires et à sa patience, j'ai repris confiance en physique. Ma moyenne a nettement augmenté en un trimestre.",
  },
  {
    name: "Yao M.",
    role: "Porteur de projet — GestDoc",
    text: "Kodjo a su comprendre notre besoin et livrer une application simple, rapide et fiable. La collaboration a été fluide du début à la fin.",
  },
  {
    name: "Sarah D.",
    role: "Responsable communication — ETDV",
    text: "Un développeur rigoureux et à l'écoute. Le site est moderne, facile à administrer et notre équipe gagne un temps précieux au quotidien.",
  },
];

function useTypewriter(words) {
  const [index, setIndex] = useState(0);
  const [char, setChar] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (char < word.length) setChar((c) => c + 1);
        else setTimeout(() => setDeleting(true), 1500);
      } else {
        if (char > 0) setChar((c) => c - 1);
        else { setDeleting(false); setIndex((i) => (i + 1) % words.length); }
      }
    }, deleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [char, deleting, index, words]);

  return { word: words[index], typed: words[index].substring(0, char) };
}

function FadeIn({ children, delay = 0, direction = "up", className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const dirs = {
    up: "translate-y-6",
    down: "-translate-y-6",
    left: "translate-x-6",
    right: "-translate-x-6",
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${dirs[direction] || dirs.up}`} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const { typed } = useTypewriter(words);

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="max-w-6xl w-full mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <FadeIn delay={100} direction="left" className="shrink-0">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="avatar">
                <div className="w-56 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                  <img src={photo} alt="Kodjo AMOUZOU" className="transition-all duration-500 group-hover:brightness-105" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-primary rounded-full flex items-center justify-center text-primary-content text-2xl font-bold shadow-lg animate-bounce">
                KA
              </div>
            </div>
          </FadeIn>

          <div className="max-w-xl text-center lg:text-left">
            <FadeIn delay={200}>
              <div className="flex items-center gap-2 justify-center lg:justify-start mb-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-success" />
                </span>
                <span className="text-sm font-medium text-success">Disponible pour missions</span>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <p className="text-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
                Développeur · Physique · FabManager
              </p>
            </FadeIn>

            <FadeIn delay={400}>
              <h1 className="text-5xl md:text-5xl font-bold leading-[1.1]">
                Kodjo{" "}
                <span className="bg-gradient-to-r from-primary via-primary/80 to-emerald-400 bg-clip-text text-transparent">
                  AMOUZOU
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={500}>
              <div className="flex items-center justify-center lg:justify-start gap-3 mt-8">
                <span className="text-sm font-medium text-base-content/50">Je maîtrise</span>
                <div className="relative">
                  <div className="h-11 flex items-center bg-primary/10 rounded-full px-5 border border-primary/20 backdrop-blur-sm transition-all duration-300 hover:bg-primary/20 hover:border-primary/40">
                    <span className="text-lg font-semibold text-primary whitespace-nowrap min-w-[8ch]">
                      {typed}
                      <span className="animate-pulse text-primary ml-0.5 font-light">|</span>
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={600}>
              <p className="text-base md:text-lg text-base-content/60 mt-6 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Je fais dialoguer le <strong className="text-base-content">code</strong>, la <strong className="text-base-content">matière</strong> et la <strong className="text-base-content">pédagogie</strong>. Développeur React, enseignant de physique et <span className="text-primary">FabManager</span>, je transforme une idée en produit utilisable : application web, cours ou prototype fonctionnel.
              </p>
            </FadeIn>

            <FadeIn delay={700}>
              <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
                <Link to="/projects" className="btn btn-primary gap-2 btn-lg group relative overflow-hidden">
                  <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="relative flex items-center gap-2">
                    Voir mes projets <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <Link to="/contact" className="btn btn-outline gap-2 btn-lg group">
                  <span className="flex items-center gap-2">
                    Me contacter <Sparkles size={16} className="group-hover:rotate-12 transition-transform" />
                  </span>
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={800}>
              <div className="flex items-center gap-4 mt-10 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {["React", "TS", "TW"].map((tech, i) => (
                    <div
                      key={tech}
                      className="w-9 h-9 rounded-full bg-base-200 border-2 border-base-100 flex items-center justify-center text-[10px] font-bold text-primary select-none hover:z-10 hover:scale-110 transition-all duration-200"
                      style={{ zIndex: 3 - i }}
                    >
                      {tech}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-base-content/40">Stack moderne</span>
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={1000} className="mt-16">
          <div className="flex justify-center animate-bounce">
            <ArrowDown size={20} className="text-base-content/30" />
          </div>
        </FadeIn>

        <FadeIn delay={1050}>
          <section className="mt-20">
            <div className="text-center mb-10">
              <p className="text-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
                Trois expertises
              </p>
              <h2 className="text-3xl font-bold leading-snug">
                Une même méthode : observer, modéliser, construire, vérifier
              </h2>
              <p className="text-base-content/60 mt-3 max-w-2xl mx-auto">
                Développeur, enseignant de physique et FabManager : trois métiers qui se nourrissent
                et qui me permettent d'aller du concept à la réalisation.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {pillars.map(({ icon: Icon, label, statement, arguments: args }) => (
                <article
                  key={label}
                  className="p-6 rounded-2xl bg-base-200/40 border border-base-300 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-primary mb-1">{label}</p>
                  <h3 className="text-lg font-bold leading-snug">{statement}</h3>
                  <ul className="mt-4 space-y-2">
                    {args.map((argument) => (
                      <li key={argument} className="flex items-start gap-2 text-sm text-base-content/70">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {argument}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={1100}>
          <section className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4" aria-label="Quelques chiffres">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="text-center p-6 rounded-2xl bg-base-200/40 border border-base-300 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <p className="text-3xl font-bold text-primary">{value}</p>
                <p className="text-sm text-base-content/60 mt-1">{label}</p>
              </div>
            ))}
          </section>
        </FadeIn>

        <FadeIn delay={1200}>
          <section className="mt-20">
            <div className="text-center mb-10">
              <p className="text-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
                Ce que je propose
              </p>
              <h2 className="text-3xl font-bold">Mes services</h2>
              <p className="text-base-content/60 mt-2">
                Du développement web à l'accompagnement pédagogique.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {services.map(({ icon: Icon, title, desc, price }) => (
                <article
                  key={title}
                  className="group p-6 rounded-2xl bg-base-200/40 border border-base-300 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{title}</h3>
                  <p className="text-sm text-base-content/60 mt-2 leading-relaxed">{desc}</p>
                  <div className="mt-5 pt-4 border-t border-base-300 flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-medium text-base-content/50">{price}</span>
                    <Link
                      to="/contact"
                      className="text-primary text-sm font-medium inline-flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Discutons <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={1300}>
          <section className="mt-20">
            <div className="text-center mb-10">
              <p className="text-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
                Ils parlent de moi
              </p>
              <h2 className="text-3xl font-bold">Témoignages</h2>
              <p className="text-base-content/60 mt-2">Retours d'élèves et de collaborateurs.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map(({ name, role, text }) => (
                <figure
                  key={name}
                  className="group flex flex-col p-6 rounded-2xl bg-base-200/40 border border-base-300 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <Quote size={26} className="text-primary/30 mb-4" />
                  <div className="flex gap-0.5 mb-3" aria-label="5 étoiles">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={14} className="fill-warning text-warning" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-base-content/75 leading-relaxed flex-1">“{text}”</blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-base-300">
                    <p className="font-semibold text-sm">{name}</p>
                    <p className="text-xs text-base-content/50 mt-0.5">{role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
  );
}
