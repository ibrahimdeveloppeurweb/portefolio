"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDatabase,
  FaGitAlt,
  FaDocker,
  FaAngular,
  FaBootstrap,
  FaJava,
  FaPhp,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiExpress,
  SiSymfony,
  SiLaravel,
  SiSpringboot,
  SiNestjs,
  SiMysql,
  SiFlutter,
} from "react-icons/si";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "Next.js", icon: SiNextdotjs, level: 85 },
        { name: "TypeScript", icon: SiTypescript, level: 80 },
        { name: "Angular", icon: FaAngular, level: 75 },
        { name: "Tailwind CSS", icon: SiTailwindcss, level: 85 },
        { name: "Bootstrap", icon: FaBootstrap, level: 80 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Symfony", icon: SiSymfony, level: 80 },
        { name: "Laravel", icon: SiLaravel, level: 75 },
        { name: "Spring Boot", icon: SiSpringboot, level: 70 },
        { name: "NestJS", icon: SiNestjs, level: 75 },
      ],
    },
    {
      title: "Outils & Autres",
      skills: [
        { name: "Docker", icon: FaDocker, level: 75 },
        { name: "Git", icon: FaGitAlt, level: 85 },
        { name: "PostgreSQL", icon: SiPostgresql, level: 80 },
        { name: "MySQL", icon: SiMysql, level: 80 },
        { name: "Flutter", icon: SiFlutter, level: 70 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-dark">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Mes <span className="text-primary">Compétences</span>
          </h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Technologies et outils que je maîtrise pour créer des applications
            web performantes
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ delay: categoryIndex * 0.2, duration: 0.8 }}
                className="bg-slate-900/50 p-6 rounded-xl border border-primary/10 hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold mb-6 text-primary">
                  {category.title}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => {
                    const Icon = skill.icon;
                    return (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <Icon className="text-2xl text-primary" />
                            <span className="text-gray-300">{skill.name}</span>
                          </div>
                          <span className="text-sm text-gray-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full bg-dark rounded-full h-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={
                              isInView ? { width: `${skill.level}%` } : { width: 0 }
                            }
                            transition={{
                              delay: categoryIndex * 0.2 + skillIndex * 0.1,
                              duration: 1,
                              ease: "easeOut",
                            }}
                            className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

