import { supabase } from "../lib/supabase";
import { useState } from "react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  X,
  MessageCircle,
  Mail,
  Phone,
  Globe,
  Code2,
  Database,
  ShoppingBag,
  LayoutTemplate,
  Smartphone,
  Search,
  HelpCircle,
  Check,
  LoaderCircle,
  Monitor,
  Send,
  Sparkles,
} from "lucide-react";

const emailAddress = "dafawnhcreatives@gmail.com";
const phoneNumber = "+254184238738";
const whatsappNumber = "254184238738";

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

const contactMethods = [
  {
    title: "WhatsApp",
    description: "Start a direct conversation.",
    icon: MessageCircle,
    href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      "Hello Dafawnh Creatives, I would like to discuss a project."
    )}`,
  },
  {
    title: "Email",
    description: "Send us your project enquiry.",
    icon: Mail,
    href: `mailto:${emailAddress}?subject=${encodeURIComponent(
      "Project enquiry - Dafawnh Creatives"
    )}`,
  },
  {
    title: "Phone call",
    description: "Speak with us directly.",
    icon: Phone,
    href: `tel:${phoneNumber}`,
  },
];

const initialQuote = {
  name: "",
  email: "",
  phone: "",
  service: "",
  description: "",
  needsAssistance: false,
};

export default function Services() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactStep, setContactStep] = useState("methods");
  const [quote, setQuote] = useState(initialQuote);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteError, setQuoteError] = useState("");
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

  const openQuote = () => {
    setContactStep("loading");

    window.setTimeout(() => {
      setContactStep("quote");
    }, 850);
  };

  const closeContact = () => {
    setContactOpen(false);
    setContactStep("methods");
    setQuote(initialQuote);
    setQuoteSubmitted(false);
  };

  const updateQuote = (event) => {
    const { name, value, type, checked } = event.target;

    setQuote((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submitQuote = async (event) => {
  event.preventDefault();

  if (!quote.needsAssistance && !quote.service) {
    return;
  }

  setQuoteSubmitting(true);
  setQuoteError("");

  try {
    const { error } = await supabase
      .from("enquiries")
      .insert([
        {
          fullname: quote.name,
          email: quote.email,
          phone: quote.phone,
          service: quote.service || "Needs assistance",
          description: quote.description,
          needs_assistance: quote.needsAssistance,
        },
      ]);

    if (error) {
      throw error;
    }

    setQuoteSubmitted(true);
  } catch (error) {
    console.error("Quote submission error:", error);
    setQuoteError(error.message);
  } finally {
    setQuoteSubmitting(false);
  }
};

  return (
    <section className="relative overflow-hidden bg-[#f5f4f0] text-neutral-950">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-red-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
       <button
            onClick={() => setContactOpen(true)}
            className="inline-flex w-fit items-center gap-4 rounded-full bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-600"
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
                  transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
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
                      onClick={() => setContactOpen(true)}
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
                <h3 className="text-xl font-bold">Question received.</h3>
                <p className="mt-2 text-sm leading-7 text-neutral-500">
                  Thank you for reaching out. Question submissions
                  will be connected to our lead management system.
                </p>
                <button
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
            onClick={() => setContactOpen(true)}
            className="inline-flex w-fit items-center gap-4 rounded-full bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-600"
          >
            Get a quote
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeContact();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="relative my-auto w-full max-w-2xl overflow-hidden bg-[#f5f4f0] p-6 shadow-2xl sm:p-10"
            >
              <button
                onClick={closeContact}
                aria-label="Close contact window"
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 transition hover:bg-neutral-950 hover:text-white"
              >
                <X size={18} />
              </button>

              <AnimatePresence mode="wait">
                {contactStep === "methods" && (
                  <motion.div
                    key="methods"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                  >
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                      Let's work together
                    </p>

                    <h2 className="max-w-lg text-4xl font-bold tracking-tight sm:text-5xl">
                      How would you like to reach us?
                    </h2>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-neutral-500">
                      Choose the communication method that works best
                      for you, or send your project requirements through
                      our website.
                    </p>

                    <div className="mt-9 space-y-3">
                      {contactMethods.map((method) => {
                        const Icon = method.icon;

                        return (
                          <a
                            key={method.title}
                            href={method.href}
                            target={method.title === "WhatsApp" ? "_blank" : undefined}
                            rel={method.title === "WhatsApp" ? "noreferrer" : undefined}
                            className="group flex items-center justify-between border border-neutral-200 bg-white p-1 transition hover:border-red-400 hover:bg-red-50/40"
                          >
                            <div className="flex items-center gap-4">
                              <Icon size={22} className="text-red-600" />
                              <div>
                                <h3 className="font-bold">{method.title}</h3>
                                <p className="mt-1 text-xs text-neutral-500">
                                  {method.description}
                                </p>
                              </div>
                            </div>
                            <ArrowUpRight
                              size={19}
                              className="transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-600"
                            />
                          </a>
                        );
                      })}

                      <button
                        onClick={openQuote}
                        className="group flex w-full items-center justify-between bg-neutral-950 p-5 text-left text-white transition hover:bg-red-600"
                      >
                        <div className="flex items-center gap-4">
                          <Globe size={22} />
                          <div>
                            <h3 className="font-bold">Through our website</h3>
                            <p className="mt-1 text-xs text-neutral-300">
                              Complete a project quote request.
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={19}
                          className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </button>
                    </div>

                    <p className="mt-7 text-center text-xs text-neutral-400">
                      {emailAddress} · {phoneNumber}
                    </p>
                  </motion.div>
                )}

                {contactStep === "loading" && (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="absolute inset-0 rounded-full border-2 border-neutral-200 border-t-red-600"
                      />
                      <Sparkles size={30} className="text-red-600" />
                    </div>

                    <h2 className="mt-9 text-3xl font-bold">
                      Preparing your request
                    </h2>

                    <p className="mt-3 text-sm text-neutral-500">
                      Taking you to our project enquiry form...
                    </p>

                    <LoaderCircle
                      className="mt-7 animate-spin text-red-600"
                      size={20}
                    />
                  </motion.div>
                )}

                {contactStep === "quote" && (
                  <motion.div
                    key="quote"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                  >
                    {quoteSubmitted ? (
                      <div className="flex min-h-[420px] flex-col justify-center">
                        <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
                          <Check size={30} />
                        </div>

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                          Request prepared
                        </p>

                        <h2 className="mt-4 text-4xl font-bold tracking-tight">
                          Thank you for your interest .
                        </h2>

                        <p className="mt-5 max-w-md text-sm leading-7 text-neutral-600">
  Your project enquiry has been received successfully. We appreciate
  your interest and will be in touch soon.
</p>

                        <button
                          onClick={closeContact}
                          className="mt-8 w-fit bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-red-600"
                        >
                          Close
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                          Project enquiry / Get a quote
                        </p>

                        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                          Tell us what you're planning.
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-neutral-500">
                          Share a little about your project. If you
                          aren't sure what you need, select the
                          assistance option and we'll help you figure
                          it out.
                        </p>

                        <form onSubmit={submitQuote} className="mt-8 space-y-5">
                          <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-neutral-500">
                                Your name
                              </label>
                              <input
                                name="name"
                                value={quote.name}
                                onChange={updateQuote}
                                required
                                placeholder="Full name"
                                className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-red-500"
                              />
                            </div>

                            <div>
                              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-neutral-500">
                                Email address
                              </label>
                              <input
                                name="email"
                                type="email"
                                value={quote.email}
                                onChange={updateQuote}
                                required
                                placeholder="you@example.com"
                                className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-red-500"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-neutral-500">
                              Phone number <span className="font-normal normal-case tracking-normal">(optional)</span>
                            </label>
                            <input
                              name="phone"
                              type="tel"
                              value={quote.phone}
                              onChange={updateQuote}
                              placeholder="+254..."
                              className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-red-500"
                            />
                          </div>

                          <div>
                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-neutral-500">
                              What service are you interested in?
                            </label>
                            <select
                              name="service"
                              value={quote.service}
                              onChange={updateQuote}
                              required={!quote.needsAssistance}
                              disabled={quote.needsAssistance}
                              className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-red-500 disabled:opacity-50"
                            >
                              <option value="">Select a service</option>
                              {services.map((service) => (
                                <option key={service.number} value={service.title}>
                                  {service.title}
                                </option>
                              ))}
                              <option value="Other / Not listed">
                                Other / Not listed
                              </option>
                            </select>
                          </div>

                          <label className="flex cursor-pointer items-start gap-3 border border-neutral-300 bg-white p-4">
                            <input
                              type="checkbox"
                              name="needsAssistance"
                              checked={quote.needsAssistance}
                              onChange={updateQuote}
                              className="mt-1 accent-red-600"
                            />
                            <span>
                              <span className="block text-sm font-bold">
                                I need assistance deciding
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-neutral-500">
                                I'm not sure which service is right for
                                my idea. Please help me understand my options.
                              </span>
                            </span>
                          </label>

                          <div>
                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-neutral-500">
                              Tell us about your project
                            </label>
                            <textarea
                              name="description"
                              value={quote.description}
                              onChange={updateQuote}
                              required
                              rows={4}
                              maxLength={3000}
                              placeholder="What are you trying to build? What problem should it solve?"
                              className="w-full resize-y border border-neutral-300 bg-white px-4 py-3.5 text-sm leading-7 outline-none transition focus:border-red-500"
                            />
                          </div>

                          <button
  type="submit"
  disabled={quoteSubmitting}
  className="flex w-full items-center justify-center gap-3 bg-neutral-950 px-7 py-4 text-sm font-bold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
>
  {quoteSubmitting ? "Submitting..." : "Submit quote request"}
  {!quoteSubmitting && <ArrowUpRight size={18} />}
</button>

{quoteError && (
  <p className="text-sm text-red-600">
    {quoteError}
  </p>
)}

                          <p className="text-center text-xs leading-5 text-neutral-400">
                            Your information will be used to respond to
                            your project enquiry.
                          </p>
                        </form>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
