"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaCalendar } from "react-icons/fa";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Développeur Full Stack",
      company: "Projets Personnels & Freelance",
      period: "2025 - Présent",
      description: [
        "Développement d'applications web avec Angular et Symfony",
        "Création d'APIs REST avec Symfony",
        "Intégration de bases de données (MySQL)",
        "Apprentissage continu et mise en pratique de nouvelles technologies",
      ],
      technologies: ["Angular", "Symfony", "MySQL", "Bootstrap"],
    },
    {
      title: "Développeur Full Stack",
      company: "Projets d'Entreprise",
      period: "2021 - Présent",
      description: [
        "Création d'interfaces utilisateur modernes et responsives",
        "Développement de fonctionnalités front-end et back-end",
        "Utilisation de Git pour le versionnage du code",
        "Application des bonnes pratiques de développement",
      ],
      technologies: ["Angular", "Symfony", "Flutter", "Git"],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-dark">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Mon <span className="text-primary">Expérience</span>
          </h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Mon parcours professionnel et les expériences qui ont façonné mes compétences
          </p>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-primary"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={
                    isInView
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }
                  }
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  className={`relative grid md:grid-cols-2 gap-8 items-center ${
                    index % 2 === 0 ? "" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`${
                      index % 2 === 0 ? "md:text-right" : "md:col-start-2"
                    }`}
                  >
                    <div className="bg-slate-900/50 p-6 rounded-xl border border-primary/10 hover:border-primary/30 transition-all duration-300 backdrop-blur-sm">
                      <div className="flex items-center gap-3 mb-3 md:justify-end">
                        <FaBriefcase className="text-primary text-xl" />
                        <h3 className="text-xl font-bold text-white">
                          {exp.title}
                        </h3>
                      </div>
                      <h4 className="text-lg text-primary mb-2">{exp.company}</h4>
                      <div className="flex items-center gap-2 text-gray-400 mb-4 md:justify-end">
                        <FaCalendar className="text-sm" />
                        <span className="text-sm">{exp.period}</span>
                      </div>
                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li
                            key={i}
                            className="text-gray-300 text-sm flex items-start gap-2"
                          >
                            <span className="text-primary mt-1">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 md:justify-end">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                    <div className="w-4 h-4 rounded-full bg-primary border-4 border-dark shadow-lg shadow-primary/50"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

