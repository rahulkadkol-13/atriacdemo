"use client";

import { motion } from "framer-motion";
import { Brain, Lightbulb, Rocket } from "lucide-react";

const values = [
  {
    title: "Mission",
    description: "Enable students to build practical AI systems with strong engineering and ethical foundations.",
    icon: Brain,
  },
  {
    title: "Vision",
    description: "Create a campus culture where AI innovation is collaborative, responsible, and globally competitive.",
    icon: Lightbulb,
  },
  {
    title: "What We Do",
    description: "We run workshops, hackathons, research circles, and real product builds every semester.",
    icon: Rocket,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-4xl font-bold md:text-5xl"
        >
          Who We Are
        </motion.h2>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article key={value.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <Icon className="mb-3 size-7 text-orange-500" />
                <h3 className="text-xl font-semibold">{value.title}</h3>
                <p className="mt-3 text-sm text-white/70">{value.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
