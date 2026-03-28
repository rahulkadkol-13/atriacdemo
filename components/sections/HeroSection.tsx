"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};

const stats = [
  { label: "Members", value: "240+" },
  { label: "Events Hosted", value: "36" },
  { label: "Projects Built", value: "58" },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20 pb-14">
      <motion.div variants={container} initial="hidden" animate="visible" className="relative mx-auto max-w-5xl text-center">
        <motion.p
          variants={item}
          className="mb-4 bg-gradient-to-r from-orange-300 via-orange-500 to-red-400 bg-clip-text text-4xl font-black tracking-[0.24em] text-transparent md:text-6xl"
        >
          ATRIAC
        </motion.p>

        <motion.h1 variants={item} className="text-5xl leading-tight font-black tracking-tight md:text-8xl">
          The Future of <span className="text-orange-500">AI</span>
          <br />
          Starts Here.
        </motion.h1>

        <motion.p variants={item} className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
          ATRIAC is Atria&apos;s premier AI club - where students build, learn, and shape the future of intelligent systems.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#events" className="rounded-full bg-orange-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-orange-600">
            Explore Events
          </a>
          <a href="#team" className="rounded-full border border-white/30 px-8 py-3 text-sm font-bold transition hover:bg-white hover:text-black">
            Meet the Team
          </a>
        </motion.div>

        <motion.div variants={item} className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3 + index, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
            >
              <p className="text-xs tracking-wide text-white/50 uppercase">{stat.label}</p>
              <p className="mt-1 text-2xl font-black text-orange-400">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
