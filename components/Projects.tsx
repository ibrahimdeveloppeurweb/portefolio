"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [imageErrors, setImageErrors] = useState<{ [key: number]: boolean }>({});

  const projects = [
    {
      title: "Pharma Alerte",
      description:
        "Application mobile et web de gestion des alertes pharmaceutiques. Système de notifications en temps réel pour le suivi des médicaments et alertes sanitaires.",
      tech: ["Symfony", "Flutter", "MySQL"],
      image: "/projects/pharma-alerte.png",
      fallbackEmoji: "💊",
      github: "#",
      demo: "#",
    },
    {
      title: "Yacolis",
      description:
        "Plateforme de gestion logistique avec application mobile. Suivi en temps réel des colis, gestion des livraisons et interface admin complète.",
      tech: ["Symfony", "Flutter", "MySQL"],
      image: "/projects/yacolis.png",
      fallbackEmoji: "📦",
      github: "#",
      demo: "#",
    },
    {
      title: "Alerte Ageroute",
      description:
        "Système d'alerte et de gestion routière. Application cross-platform pour signaler et suivre les incidents routiers avec tableau de bord analytique.",
      tech: ["Symfony", "Flutter", "MySQL", "Angular"],
      image: "/projects/alerte-ageroute.png",
      fallbackEmoji: "🚨",
      github: "#",
      demo: "#",
    },
    {
      title: "PPTUA",
      description:
        "Application d'entreprise pour la gestion et le suivi des opérations. Interface web moderne avec Angular et API REST robuste.",
      tech: ["Symfony", "MySQL", "Angular"],
      image: "/projects/pptua.png",
      fallbackEmoji: "🏢",
      github: "#",
      demo: "#",
    },
    {
      title: "Sogedi",
      description:
        "Système de gestion documentaire pour entreprise. Gestion des documents, workflows de validation et recherche avancée.",
      tech: ["Symfony", "MySQL", "Angular"],
      image: "/projects/sogedi.png",
      fallbackEmoji: "📄",
      github: "#",
      demo: "#",
    },
    {
      title: "Zenapi",
      description:
        "Plateforme API REST pour entreprise. Gestion centralisée des services, documentation interactive et monitoring en temps réel.",
      tech: ["Symfony", "MySQL", "Angular"],
      image: "/projects/zenapi.png",
      fallbackEmoji: "🔌",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Mes <span className="text-primary">Projets</span>
          </h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Découvrez quelques-uns des projets sur lesquels j'ai travaillé
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="bg-dark rounded-xl overflow-hidden border border-primary/10 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden">
                  {imageErrors[index] ? (
                    <div className="text-8xl group-hover:scale-110 transition-transform duration-300">
                      {project.fallbackEmoji}
                    </div>
                  ) : (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={() => setImageErrors({ ...imageErrors, [index]: true })}
                    />
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-300"
                    >
                      <FaGithub />
                      <span className="text-sm">Code</span>
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-300"
                    >
                      <FaExternalLinkAlt />
                      <span className="text-sm">Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

