
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Database,
  Lightbulb,
  Layers3,
  Search,
  Image as ImageIcon,
  Globe,
  Terminal,
  ArrowDownRight,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const focusAreas = [
  {
    number: "01",
    icon: Code2,
    title: "Web Development",
    description:
      "Building responsive, accessible and user-friendly websites with modern frontend technologies.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    icon: Database,
    title: "Software Engineering",
    description:
      "Exploring backend development, databases and API integration to create functional software solutions.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Breaking down complex ideas into practical solutions through logical thinking and continuous learning.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    icon: Layers3,
    title: "Data & Technology",
    description:
      "Working with data and technology to understand information and support better decisions.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
  },
];

const technologies = [
  {
    name: "Python",
    type: "Programming",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  },
  {
    name: "Java",
    type: "Programming",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    name: "JavaScript",
    type: "Programming",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "HTML5",
    type: "Web structure",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    type: "Web styling",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  },
  {
    name: "React",
    type: "Frontend library",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    name: "SQL",
    type: "Query language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  },
  {
    name: "Databases",
    type: "Data management",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="overflow-hidden bg-[#f5f3ef] text-neutral-950">
      <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

        {/* Introduction */}
        <section className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
          >
            <motion.p
              variants={reveal}
              className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.23em] text-red-600"
            >
              <span className="h-[2px] w-9 bg-red-600" />
              01 / The thinking behind the work
            </motion.p>

            <motion.h1
              variants={reveal}
              className="max-w-3xl text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.96] tracking-[-0.065em]"
            >
              Bridging ideas
              <span className="block text-red-600">
                with technology.
              </span>
              Building with purpose.
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-xl text-base leading-8 text-neutral-600 sm:text-lg sm:leading-9"
            >
              A creative approach to technology. Where thoughtful design
              meets engineering logic, and ideas become useful digital
              experiences.
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-9 flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.17em] text-neutral-500 sm:text-xs"
            >
              <span>Creativity</span>
              <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
              <span>Technology</span>
              <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
              <span>Innovation</span>
            </motion.div>

            <motion.div variants={reveal} className="mt-10">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-4 bg-neutral-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-red-600"
              >
                Explore my work
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Portrait and workspace visual */}
          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[600px] pb-12"
          >
            <div className="absolute -right-3 top-5 h-full w-full border border-red-600 sm:-right-5" />

            <div className="relative aspect-[4/4.5] overflow-hidden bg-neutral-300 sm:aspect-[5/4.5]">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90"
                alt="Modern creative workspace"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute left-6 top-6">
                <span className="bg-white px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em]">
                  Behind the ideas
                </span>
              </div>

              <div className="absolute bottom-8 left-6 right-6 text-white sm:bottom-10 sm:left-9">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                  The developer
                </p>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Emmanuel Kangogo
                </h2>
                <p className="mt-2 text-sm text-white/75">
                  Computer Science · Software Development
                </p>
              </div>
            </div>

            <motion.div
              animate={reduceMotion ? {} : { y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-1 left-3 flex items-center gap-3 border border-neutral-200 bg-white p-4 shadow-xl sm:-left-10 sm:p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center bg-red-600 text-white">
                <Code2 size={24} />
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                  My mindset
                </p>
                <p className="mt-1 text-sm font-bold">
                  Learn. Build. Improve.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Personal introduction */}
        <section className="mt-28 border-t border-neutral-300 pt-14 lg:mt-36">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                02 / A little introduction
              </p>

              <h2 className="max-w-lg text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                The person behind the ideas.
              </h2>

              <div className="mt-8 h-1 w-16 bg-red-600" />
            </div>

            <div className="space-y-6 text-base leading-8 text-neutral-600 sm:text-lg">
              <p>
                I'm <strong className="text-neutral-950">Emmanuel Kangogo</strong>,
                a Computer Science professional and junior software developer
                with an interest in building practical digital solutions.
              </p>

              <p>
                My journey is driven by curiosity: understanding how
                applications work, how information moves, how databases
                organize data, and how good design makes technology easier
                to use.
              </p>

              <p>
                Dafawnh Creatives is a growing digital solutions studio
                focused on websites, software applications and creative
                digital experiences.
              </p>

              <p>
                I enjoy exploring frontend development, backend systems,
                APIs, programming languages and data. Each project gives
                me another opportunity to learn, experiment and improve.
              </p>

              <div className="border-l-2 border-red-600 py-2 pl-6">
                <p className="text-xl font-bold leading-relaxed text-neutral-950 sm:text-2xl">
                  More than creativity.
                  <br />
                  We make digital possibilities.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-3 bg-neutral-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-red-600"
                >
                  View projects
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 border border-neutral-300 px-6 py-4 text-sm font-semibold transition hover:border-neutral-950"
                >
                  Let's connect
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Areas of focus */}
        <section className="mt-28 lg:mt-36">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                03 / What I work towards
              </p>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Areas of focus.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-neutral-500">
              The technologies and disciplines I'm exploring as I continue
              developing as a software developer.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.article
                  key={area.number}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.6,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                  className="group relative min-h-[330px] overflow-hidden bg-neutral-900"
                >
                  <img
                    src={area.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-40"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/5" />

                  <div className="relative flex min-h-[330px] flex-col justify-between p-7 text-white sm:p-9">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-[0.2em] text-white/70">
                        {area.number} / 04
                      </span>
                      <div className="flex h-12 w-12 items-center justify-center border border-white/30 bg-white/10 backdrop-blur-sm transition group-hover:border-red-400 group-hover:bg-red-600">
                        <Icon size={23} strokeWidth={1.6} />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold sm:text-3xl">
                        {area.title}
                      </h3>
                      <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                        {area.description}
                      </p>
                      <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-300">
                        Explore the discipline
                        <ArrowUpRight size={16} />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Technology toolkit */}
        <section className="mt-28 border-t border-neutral-300 pt-14 lg:mt-36">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                04 / My technology toolkit
              </p>

              <h2 className="max-w-md text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Different tools.
                <br />
                Different possibilities.
              </h2>

              <p className="mt-6 max-w-md text-base leading-8 text-neutral-500">
                Programming languages, web technologies and database
                concepts are building blocks I use and continue exploring
                to understand how modern software is created.
              </p>

              <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-neutral-700">
                <Terminal size={20} className="text-red-600" />
                From code to connected systems
              </div>
            </div>

            <div className="grid grid-cols-2 border-l border-t border-neutral-300 sm:grid-cols-4">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.05,
                  }}
                  className="group flex min-h-36 flex-col justify-between border-b border-r border-neutral-300 p-5 transition-colors hover:bg-white sm:p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-2 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                    <img
                      src={tech.logo}
                      alt={`${tech.name} logo`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="mt-7">
                    <h3 className="font-bold">{tech.name}</h3>
                    <p className="mt-1 text-xs text-neutral-400">
                      {tech.type}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO and visual discovery */}
        <section className="mt-28 overflow-hidden bg-[#111111] text-white lg:mt-36">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[280px] overflow-hidden lg:min-h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1100&q=85"
                alt="Website analytics and search visibility"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-7 left-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                  Be discoverable
                </p>
                <h3 className="mt-2 text-3xl font-bold">Search visibility</h3>
              </div>
            </div>

            <div className="p-7 sm:p-10 lg:p-14">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-white/15">
                <Search size={27} className="text-red-400" />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-400">
                05 / Search visibility
              </p>

              <h2 className="text-3xl font-bold">SEO</h2>

              <p className="mt-5 leading-8 text-neutral-400">
                Search Engine Optimization helps people discover websites
                through search engines. Good SEO considers useful content,
                page structure, relevant keywords, loading speed and
                technical accessibility. A website is more valuable when
                the right people can find it.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {["Visibility", "Keywords", "Search results", "Organic traffic"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 px-4 py-2 text-xs text-neutral-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden lg:min-h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1100&q=85"
                alt="Visual design and digital image discovery"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-7 left-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                  Discover through images
                </p>
                <h3 className="mt-2 text-3xl font-bold">Visual discovery</h3>
              </div>
            </div>

            <div className="p-7 sm:p-10 lg:p-14">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-white/15">
                <ImageIcon size={27} className="text-red-400" />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-400">
                06 / Visual discovery
              </p>

              <h2 className="text-3xl font-bold">Google Lens</h2>

              <p className="mt-5 leading-8 text-neutral-400">
                Google Lens demonstrates how visual search can connect
                images to information. It can recognize objects, identify
                text, translate words and help users discover visually
                similar things. It shows how computer vision and AI are
                changing the way people interact with information.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {["Image recognition", "Visual search", "Text recognition", "AI"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 px-4 py-2 text-xs text-neutral-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-white/10 px-7 py-7 text-sm text-neutral-400 sm:px-10">
            <Globe size={19} className="text-red-400" />
            Technology connects people, ideas and information.
          </div>
        </section>

        {/* Closing statement */}
        <motion.section
          initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mt-24 border-t border-neutral-300 py-12 lg:mt-32"
        >
          <div className="flex items-start gap-4">
            <Sparkles className="mt-2 shrink-0 text-red-600" size={25} />

            <p className="max-w-5xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Still learning. Still building.
              <span className="text-red-600">
                {" "}Always looking for better ways to solve problems.
              </span>
            </p>
          </div>

          <div className="mt-10">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 bg-red-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-neutral-950"
            >
              Let's build something
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
