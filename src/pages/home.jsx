
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Globe2,
  LockKeyhole,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Process from "./process";

const technologies = [
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  },
  {
    name: "Django",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
  },
  {
    name: "PostgreSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "Supabase",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
  },
];

function TechnologyItem({ technology }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-full border border-neutral-200 bg-white/80 px-5 py-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-500 hover:shadow-md">
      {technology.logo ? (
        <img
          src={technology.logo}
          alt=""
          aria-hidden="true"
          className="h-8 w-8 object-contain"
          loading="lazy"
        />
      ) : (
        <Globe2
          size={29}
          strokeWidth={1.7}
          className="text-red-600"
        />
      )}

      <span className="whitespace-nowrap text-sm font-bold text-neutral-700">
        {technology.name}
      </span>
    </div>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 24,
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

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  return (
    <main className="overflow-hidden bg-[#f5f3ef] text-[#171717]">
      <section className="relative mx-auto max-w-[1600px] px-5 pb-12 pt-8 sm:px-8 lg:px-12 lg:pt-12">

        {/* Brand and admin access */}
        <div className="mb-12 flex items-center justify-between border-b border-neutral-300 pb-5">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="flex items-center gap-3"
          >
            
          </motion.div>

          <Link
            to="/login"
            className="group inline-flex items-center gap-2 border border-neutral-300 bg-white px-4 py-3 text-xs font-bold transition duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white sm:px-5 sm:text-sm"
          >
            <LockKeyhole size={15} />
            Admin Login
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Main hero */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.p
              variants={reveal}
              className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-red-600 sm:text-xs"
            >
              <span className="h-[2px] w-8 bg-red-600" />
              Creative technology studio
            </motion.p>

            <motion.h1
              variants={reveal}
              className="max-w-3xl text-[clamp(3.4rem,7vw,6.8rem)] font-black leading-[0.94] tracking-[-0.065em]"
            >
              We build
              <br />
              digital
              <br />
              <span className="font-serif font-normal italic text-red-600">
                possibilities.
              </span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-xl text-base leading-8 text-neutral-600 sm:text-lg"
            >
              We design and develop digital solutions that bring ideas to
              life. From engaging websites to reliable software systems,
              we combine creativity with purposeful engineering.
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 text-[10px] font-bold uppercase tracking-[0.17em] text-neutral-600 sm:text-xs"
            >
              <span>Web development</span>
              <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
              <span>Software engineering</span>
              <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
              <span>Digital solutions</span>
            </motion.div>

            <motion.div
              variants={reveal}
              className="mt-10 flex flex-wrap gap-3"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-4 bg-neutral-950 px-6 py-4 text-sm font-bold text-white transition duration-300 hover:bg-red-600"
              >
                Explore our work
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/services"
                className="group inline-flex items-center gap-4 border border-neutral-400 px-6 py-4 text-sm font-bold transition duration-300 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
              >
                Start a project
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            <motion.div
              variants={reveal}
              className="mt-12 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f5f3ef] bg-neutral-950 text-xs font-bold text-white">
                  D
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f5f3ef] bg-red-600 text-white">
                  <Code2 size={15} />
                </span>
              </div>

              <p className="text-xs leading-5 text-neutral-500">
                Ideas, designed and engineered
                <br />
                <span className="font-bold text-neutral-900">
                  with purpose.
                </span>
              </p>
            </motion.div>
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[650px] pb-12 sm:pb-14"
          >
            <div className="absolute -right-3 top-5 h-full w-full border border-red-600 sm:-right-5" />

            <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-neutral-900 sm:aspect-[5/4.5]">
              <motion.img
                src="/images/software1.jpg"
                alt="Creative workspace with computers and development tools"
                initial={{ scale: reduceMotion ? 1 : 1.12 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.8,
                  ease: "easeOut",
                }}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10" />

              <div className="absolute left-6 top-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/80">
                  Dafawnh Creatives
                </p>
              </div>

              <div className="absolute bottom-7 left-6 right-6 text-white sm:bottom-9 sm:left-9">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-red-400">
                  Design / Engineering / Innovation
                </p>

                <h2 className="max-w-sm text-3xl font-bold leading-tight sm:text-4xl">
                  Thoughtful ideas.
                  <br />
                  Real-world impact.
                </h2>
              </div>
            </div>

            {/* Floating approach card */}
            <motion.div
              animate={reduceMotion ? {} : { y: [0, -9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-1 left-3 flex max-w-[290px] items-center gap-4 border border-neutral-200 bg-white p-4 shadow-xl sm:-left-12 sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-red-600 text-2xl font-light text-white">
                +
              </div>

              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                  Our approach
                </p>
                <p className="mt-1 text-sm font-extrabold">
                  Creativity meets technology
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Technology logo marquee */}
        <div className="mt-20 border-t border-neutral-300 pt-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500">
              Technologies we work with
            </p>

            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-400">
              Tools behind our work
            </p>
          </div>

          {reduceMotion ? (
            <div className="flex flex-wrap gap-4">
              {technologies.map((technology) => (
                <TechnologyItem
                  key={technology.name}
                  technology={technology}
                />
              ))}

              <div className="flex shrink-0 items-center gap-3 rounded-full border border-neutral-200 bg-white/80 px-5 py-3 shadow-sm">
                <Globe2 size={29} className="text-red-600" />
                <span className="text-sm font-bold text-neutral-700">
                  REST APIs
                </span>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden">
              <motion.div
                className="flex w-max gap-4 py-2"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 28,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex shrink-0 gap-4 pr-4"
                  >
                    {technologies.map((technology) => (
                      <TechnologyItem
                        key={`${copy}-${technology.name}`}
                        technology={technology}
                      />
                    ))}

                    <div className="flex shrink-0 items-center gap-3 rounded-full border border-neutral-200 bg-white/80 px-5 py-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-500">
                      <Globe2
                        size={29}
                        strokeWidth={1.7}
                        className="text-red-600"
                      />
                      <span className="text-sm font-bold text-neutral-700">
                        REST APIs
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          )}
        </div>

        {/* Link to the next homepage section */}
        <div className="mt-16 flex items-center justify-between border-t border-neutral-300 pt-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 sm:text-xs">
            Discover what we do
          </p>

          <a
            href="#how-we-work"
            aria-label="Scroll to how we work"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-400 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
          >
            <motion.span
              animate={reduceMotion ? {} : { y: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <ArrowDown size={19} />
            </motion.span>
          </a>

          <p className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 sm:block">
            Design · Build · Launch
          </p>
        </div>
      </section>

      <div id="how-we-work">
        <Process />
      </div>
    </main>
  );
}
