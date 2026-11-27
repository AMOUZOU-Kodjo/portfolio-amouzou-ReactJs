import { useEffect, useRef, useState } from "react";
import { BookOpen, Clock, Calendar, ArrowUpRight, ExternalLink } from "lucide-react";

const articles = [
  {
    title: "Comprendre les hooks React en 5 minutes",
    excerpt: "useState, useEffect, useMemo : des explications simples avec des exemples concrets pour enfin les utiliser à bon escient.",
    category: "React",
    date: "12 octobre 2026",
    reading: "6 min",
    gradient: "from-cyan-500 to-blue-500",
    url: "https://github.com/AMOUZOU-Kodjo/portfolio-amouzou-ReactJs",
  },
  {
    title: "Démarrer avec Python : le guide du débutant",
    excerpt: "Un parcours progressif pour installer Python, comprendre les variables et écrire ses premiers programmes.",
    category: "Python",
    date: "28 septembre 2026",
    reading: "10 min",
    gradient: "from-yellow-500 to-green-500",
    url: "https://github.com/AMOUZOU-Kodjo/FormationCompleteProgrammationPython",
  },
  {
    title: "Dériver une fonction sans se tromper",
    excerpt: "Méthode pas à pas pour étudier une fonction : domaine, dérivée, asymptotes et tableau de variations.",
    category: "Mathématiques",
    date: "15 août 2026",
    reading: "8 min",
    gradient: "from-violet-500 to-purple-500",
    url: "https://github.com/AMOUZOU-Kodjo/Etude-de-fonctions",
  },
  {
    title: "Structurer un projet React avec Tailwind CSS",
    excerpt: "Organisation des composants, thèmes et bonnes pratiques pour garder une interface maintenable.",
    category: "Frontend",
    date: "3 juillet 2026",
    reading: "7 min",
    gradient: "from-emerald-500 to-teal-500",
    url: "https://github.com/AMOUZOU-Kodjo/gestdoc",
  },
];

function FadeIn({ children, delay = 0 }) {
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
      className={`transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Blog() {
  const [featured, ...rest] = articles;

  return (
    <div className="max-w-6xl mx-auto">
      <FadeIn>
        <h1 className="text-4xl font-bold mb-2">Blog & tutoriels</h1>
        <p className="text-base-content/60 mb-10">Notes, guides et astuces autour du développement et des sciences.</p>
      </FadeIn>

      <FadeIn delay={100}>
        <article className="group relative overflow-hidden rounded-2xl bg-base-200/40 border border-base-300 hover:border-primary/30 hover:shadow-xl transition-all duration-500 mb-8">
          <div className={`h-2 bg-gradient-to-r ${featured.gradient}`} />
          <div className="p-8 grid gap-6 md:grid-cols-[1fr_auto] items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-base-content/50 mb-4">
                <span className="badge badge-sm bg-primary/10 text-primary border-none">{featured.category}</span>
                <span className="flex items-center gap-1"><Calendar size={13} /> {featured.date}</span>
                <span className="flex items-center gap-1"><Clock size={13} /> {featured.reading} de lecture</span>
              </div>
              <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">{featured.title}</h2>
              <p className="text-sm text-base-content/70 mt-3 leading-relaxed max-w-2xl">{featured.excerpt}</p>
              {featured.url && (
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-primary mt-5 gap-2"
                >
                  Voir le code <ExternalLink size={14} />
                </a>
              )}
            </div>
            <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${featured.gradient} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}>
              <BookOpen size={40} className="text-white" />
            </div>
          </div>
        </article>
      </FadeIn>

      <div className="grid gap-6 md:grid-cols-2">
        {rest.map((article, i) => (
          <FadeIn key={article.title} delay={200 + i * 120}>
            <article className="group h-full p-6 rounded-2xl bg-base-200/40 border border-base-300 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${article.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <BookOpen size={22} className="text-white" />
                </div>
                <span className="badge badge-sm bg-primary/10 text-primary border-none">{article.category}</span>
              </div>
              <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{article.title}</h3>
              <p className="text-sm text-base-content/70 mt-2 leading-relaxed flex-1">{article.excerpt}</p>
              <div className="flex items-center justify-between gap-3 text-xs text-base-content/50 mt-5 pt-4 border-t border-base-300">
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Calendar size={13} /> {article.date}</span>
                  <span className="flex items-center gap-1"><Clock size={13} /> {article.reading}</span>
                </span>
                {article.url ? (
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium inline-flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Voir le code <ExternalLink size={13} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1 opacity-60">
                    Bientôt <ArrowUpRight size={13} />
                  </span>
                )}
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
