"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedCounter from "./AnimatedCounter";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="bg-slate-900/50 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            À propos de <span className="text-primary">moi</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center">
                  <div className="text-9xl">👨‍💻</div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/30 rounded-full blur-2xl"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-primary">
                Cisse Ibrahim - Développeur Full Stack
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Je suis Cisse Ibrahim, un développeur full stack passionné par la création
                d'applications web modernes et performantes. Je travaille
                avec les technologies front-end et back-end pour créer des solutions
                élégantes et efficaces qui répondent aux besoins des utilisateurs.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Mon approche se concentre sur l'expérience utilisateur,
                la performance et les meilleures pratiques de développement. J'aime relever de nouveaux défis
                et continuer à apprendre pour offrir des solutions de qualité optimale.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="bg-slate-800/30 p-4 rounded-lg border border-primary/20 backdrop-blur-sm">
                  <h4 className="text-3xl font-bold text-primary mb-2">
                    <AnimatedCounter end={15} suffix="+" />
                  </h4>
                  <p className="text-gray-400">Projets réalisés</p>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-lg border border-secondary/20 backdrop-blur-sm">
                  <h4 className="text-3xl font-bold text-secondary mb-2">
                    <AnimatedCounter end={2} suffix="+" />
                  </h4>
                  <p className="text-gray-400">Années d'expérience</p>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-lg border border-primary/20 backdrop-blur-sm">
                  <h4 className="text-3xl font-bold text-primary mb-2">
                    <AnimatedCounter end={10} suffix="+" />
                  </h4>
                  <p className="text-gray-400">Technologies maîtrisées</p>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-lg border border-secondary/20 backdrop-blur-sm">
                  <h4 className="text-3xl font-bold text-secondary mb-2">
                    <AnimatedCounter end={100} suffix="%" />
                  </h4>
                  <p className="text-gray-400">Motivation</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

