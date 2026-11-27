
import { supabase } from "../lib/supabase";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  ShoppingBag,
  LayoutTemplate,
  Search,
  HelpCircle,
  Check,
  Monitor,
  Send,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Business & Corporate Websites",
    description:
      "Professional websites that establish credibility, communicate what a business offers and make it easier for customers to take action. Designed around your brand, audience and business objectives.",
    examples: [
      "Company websites",
      "Construction websites",
      "Organisation websites",
      "School websites",
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    icon: LayoutTemplate,
  },
  {
    number: "02",
    title: "Portfolio & Personal Websites",
    description:
      "Distinctive digital portfolios for professionals, creatives and individuals who need more than a basic online profile. Present your work, experience and capabilities through a carefully structured experience.",
    examples: [
      "Developer portfolios",
      "Creative portfolios",
      "Personal brands",
      "Professional profiles",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    icon: Monitor,
  },
  {
    number: "03",
    title: "Landing Pages & E-commerce",
    description:
      "Purpose-built pages and online shopping experiences that help businesses introduce products, communicate value and guide visitors towards meaningful actions.",
    examples: [
      "Product landing pages",
      "Campaign websites",
      "Online stores",
      "Product showcases",
    ],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    icon: ShoppingBag,
  },
  {
    number: "04",
    title: "Frontend Development",
    description:
      "Responsive and interactive user interfaces built with modern frontend technologies. Focused on usability, performance, accessibility and a consistent experience across screen sizes.",
    examples: [
      "React applications",
      "Responsive interfaces",
      "Interactive components",
      "UI implementation",
    ],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    icon: Code2,
  },
  {
    number: "05",
    title: "Backend & API Development",
    description:
      "The systems behind digital products. Connecting interfaces to databases, designing application workflows and integrating services to make software functional and maintainable.",
    examples: [
      "Database integration",
      "REST API integration",
      "Authentication systems",
      "Application workflows",
    ],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    icon: Database,
  },
  {
    number: "06",
    title: "Data & Digital Solutions",
    description:
      "Practical technology solutions that help organise information, understand data and improve everyday digital processes through structured thinking and appropriate tools.",
    examples: [
      "Data analysis",
      "Database solutions",
      "Digital problem solving",
      "Technology consulting",
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    icon: Search,
  },
];

export default function Services() {
  const { openContact } = useOutletContext();

  const [question, setQuestion] = useState("");
  const [questionSubmitted, setQuestionSubmitted] = useState(false);

  const submitQuestion = async (event) => {
    event.preventDefault();

    if (!question.trim()) return;

    try {
      const { error } = await supabase
        .from("enquiries")
        .insert([
          {
            description: question,
            service: "General Question",
          },
        ]);

      if (error) {
        throw error;
      }

      setQuestionSubmitted(true);
    } catch (error) {
      console.error("Question submission error:", error);
      alert(error.message);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#f5f4f0] text-neutral-950">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-red-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <button
          type="button"
          onClick={openContact}
          className="mb-10 inline-flex w-fit items-center gap-4 rounded-full bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-600"
        >
          Get a quote
          <ArrowUpRight size={18} />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end"
        >
          <div>
            <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              <span className="h-px w-8 bg-red-600" />
              03 / What I do
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-8xl">
              Good ideas
              <br />
              deserve
              <br />
              <span className="text-red-600">great execution.</span>
            </h1>
          </div>

          <div className="pb-2 lg:pl-8">
            <p className="max-w-md text-lg leading-8 text-neutral-600">
              Dafawnh Creatives brings together software development,
              thoughtful design and practical technology to create
              digital solutions that address real needs.
            </p>

            <div className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              <ArrowDown size={15} />
              Explore our capabilities
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 min-h-[380px] overflow-hidden bg-neutral-950 p-8 text-white sm:p-12 lg:p-16"
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-950/35" />

          <div className="relative z-10 flex min-h-[270px] flex-col justify-between gap-12 md:flex-row md:items-end">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-red-400">
                The approach
              </p>

              <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                From the first idea
                <br />
                to the final product.
              </h2>
            </div>

            <div className="max-w-xs border-l border-white/30 pl-5">
              <p className="text-sm leading-7 text-neutral-300">
                Understand the challenge. Plan the solution. Build with
                purpose. Refine the details. Every decision should
                contribute to a product that works.
              </p>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                Think. Build. Improve.
              </p>
            </div>
          </div>

          <span className="pointer-events-none absolute -right-5 -top-20 select-none text-[240px] font-black leading-none text-white/[0.06]">
            DC
          </span>
        </motion.div>

        <div className="mt-24">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-neutral-300 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                What we can build
              </p>

              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Solutions with purpose.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-neutral-500">
              Different projects require different approaches.
              Here is a closer look at the digital products and
              development services available.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: (index % 2) * 0.1,
                  }}
                  className="group overflow-hidden border border-neutral-200 bg-[#faf9f6] transition-all duration-300 hover:border-red-300 hover:shadow-xl hover:shadow-neutral-900/5"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

                    <div className="absolute left-6 top-6 flex items-center gap-3 text-white">
                      <span className="text-xs font-bold tracking-widest">
                        {service.number}
                      </span>
                      <span className="h-px w-8 bg-red-400" />
                      <span className="text-xs uppercase tracking-widest">
                        Dafawnh Creatives
                      </span>
                    </div>

                    <div className="absolute bottom-5 right-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-md">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="p-7 sm:p-9">
                    <h3 className="text-2xl font-bold tracking-tight transition-colors group-hover:text-red-600 sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-neutral-600">
                      {service.description}
                    </p>

                    <div className="mt-7 border-t border-neutral-200 pt-5">
                      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                        Project types
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {service.examples.map((example) => (
                          <span
                            key={example}
                            className="border border-neutral-200 px-3 py-2 text-xs text-neutral-600 transition-colors group-hover:border-red-200"
                          >
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={openContact}
                      className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-950 transition-colors hover:text-red-600"
                    >
                      Discuss this service
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <div className="mt-28 grid gap-12 border-t border-neutral-300 pt-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Not sure what you need?
            </p>

            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Start with a question.
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-neutral-600">
              You do not need to understand software development
              before reaching out. Tell us what you are trying to
              achieve, and we can help you explore a suitable direction.
            </p>
          </div>

          <div className="border border-neutral-200 bg-[#faf9f6] p-7 sm:p-9">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                <HelpCircle size={21} />
              </div>

              <div>
                <h3 className="font-bold">Ask a question</h3>
                <p className="text-xs text-neutral-500">
                  No name or email required.
                </p>
              </div>
            </div>

            {questionSubmitted ? (
              <div className="py-6">
                <Check className="mb-4 text-green-600" size={30} />

                <h3 className="text-xl font-bold">
                  Question received.
                </h3>

                <p className="mt-2 text-sm leading-7 text-neutral-500">
                  Thank you for reaching out. Question submissions
                  will be connected to our lead management system.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setQuestion("");
                    setQuestionSubmitted(false);
                  }}
                  className="mt-5 text-sm font-semibold text-red-600"
                >
                  Ask another question
                </button>
              </div>
            ) : (
              <form onSubmit={submitQuestion}>
                <label
                  htmlFor="question"
                  className="mb-3 block text-xs font-bold uppercase tracking-widest text-neutral-500"
                >
                  What would you like to know?
                </label>

                <textarea
                  id="question"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  required
                  rows={4}
                  maxLength={1500}
                  placeholder="Ask us about a service, a technology or an idea you have..."
                  className="w-full resize-y border border-neutral-200 bg-white p-4 text-sm leading-7 outline-none transition focus:border-red-500"
                />

                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-xs text-neutral-400">
                    Your question is submitted without personal details.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 bg-neutral-950 px-6 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-red-600"
                  >
                    Send question
                    <Send size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-28 flex flex-col justify-between gap-8 border-t border-neutral-300 pt-12 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Have a project in mind?
            </p>

            <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
              Let's make something meaningful.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-500">
              Tell us about your goals, your challenge or even an early
              idea. We will work out the next step together.
            </p>
          </div>

          <button
            type="button"
            onClick={openContact}
            className="inline-flex w-fit items-center gap-4 rounded-full bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-600"
          >
            Get a quote
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
