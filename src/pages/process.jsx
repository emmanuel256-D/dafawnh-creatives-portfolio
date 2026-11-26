
import {
  ArrowRight,
  ArrowDown,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

function Process() {
  const reduceMotion = useReducedMotion();

  // The four stages of our development process.
  const steps = [
    {
      number: "01",
      label: "THE FOUNDATION",
      title: "Discover & Design",
      description:
        "Every successful project begins with a clear idea. We understand your goals, plan the structure and shape an experience around your audience.",
      icon: Palette,
      tools: ["Planning", "UI/UX Design", "Wireframing", "Prototyping"],
    },
    {
      number: "02",
      label: "THE DEVELOPMENT",
      title: "Develop & Build",
      description:
        "We turn the approved design into a working digital product, building responsive interfaces and reliable systems that bring your ideas to life.",
      icon: Code2,
      tools: ["React", "JavaScript", "Python", "Django", "PostgreSQL"],
    },
    {
      number: "03",
      label: "THE QUALITY CHECK",
      title: "Test & Refine",
      description:
        "We examine how everything works, identify issues and refine the experience to improve reliability, performance and usability.",
      icon: ShieldCheck,
      tools: ["Testing", "Debugging", "Postman", "Optimization"],
    },
    {
      number: "04",
      label: "THE DELIVERY",
      title: "Launch & Support",
      description:
        "We prepare your application for the real world, configure deployment and verify that everything works as expected after launch.",
      icon: Rocket,
      tools: ["GitHub", "Vercel", "Hosting", "Deployment"],
    },
  ];

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
      },
    },
  };

  const cardReveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative bg-[#F4F2ED] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">

      <div className="mx-auto max-w-[1450px]">

        {/* Section heading */}
        <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-[1fr_0.65fr] lg:items-end">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-red-600" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                Our approach
              </p>
            </div>

            <h2 className="max-w-2xl text-4xl font-bold tracking-[-0.06em] text-neutral-950 sm:text-5xl lg:text-6xl">
              How We <span className="text-red-600">Work.</span>
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-neutral-600 sm:text-lg lg:justify-self-end">
            A thoughtful process that takes your idea from its first
            concept to a reliable digital experience.
          </p>
        </div>

        {/* Four connected process cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 xl:gap-5"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                variants={cardReveal}
                whileHover={
                  reduceMotion
                    ? {}
                    : { y: -7, transition: { duration: 0.25 } }
                }
                className="group relative flex min-w-0 flex-col border border-neutral-200 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-red-500 sm:p-8"
              >

                {/* Card top row */}
                <div className="mb-9 flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-red-600">
                    {step.number}
                  </span>

                  <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-neutral-400">
                    {step.label}
                  </span>
                </div>

                {/* Icon */}
                <div className="mb-8 flex h-14 w-14 items-center justify-center bg-[#F8E9EA] text-red-600 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white">
                  <Icon size={26} strokeWidth={1.7} />
                </div>

                {/* Main content */}
                <div className="flex-1">
                  <h3 className="mb-4 min-h-[3.5rem] text-2xl font-bold leading-tight tracking-tight text-neutral-950">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-neutral-600">
                    {step.description}
                  </p>
                </div>

                {/* Technology labels */}
                <div className="mt-8 border-t border-neutral-100 pt-6">
                  <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                    Key areas
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {step.tools.map((tool) => (
                      <span
                        key={tool}
                        className="border border-neutral-200 bg-[#FAFAF8] px-3 py-2 text-[11px] font-semibold text-neutral-600"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direction indicator */}
                <div className="mt-8 flex items-center justify-between border-t border-neutral-100 pt-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-neutral-400">
                    {index === 3 ? "Completed" : "Next stage"}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-all duration-300 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                    <ArrowRight size={17} className="hidden xl:block" />
                    <ArrowDown size={17} className="xl:hidden" />
                  </span>
                </div>

                {/* Connector between desktop cards */}
                {index !== steps.length - 1 && (
                  <div className="pointer-events-none absolute -right-[17px] top-1/2 z-10 hidden -translate-y-1/2 xl:block">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-[#F4F2ED] text-red-600">
                      <ArrowRight size={15} />
                    </div>
                  </div>
                )}

              </motion.article>
            );
          })}
        </motion.div>

        {/* Closing statement */}
        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-300 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
            From concept to completion
          </p>

          <p className="text-sm font-semibold text-neutral-800">
            Every detail has a purpose.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Process;
