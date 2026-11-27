
import { useState } from "react";
import { supabase } from "../lib/supabase";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  X,
  MessageCircle,
  Mail,
  Phone,
  Globe,
  Check,
  LoaderCircle,
  Sparkles,
} from "lucide-react";

const emailAddress = "dafawnhcreatives@gmail.com";
const phoneNumber = "+254184238738";
const whatsappNumber = "254184238738";

const defaultServices = [
  "Business & Corporate Websites",
  "Portfolio & Personal Websites",
  "Landing Pages & E-commerce",
  "Frontend Development",
  "Backend & API Development",
  "Data & Digital Solutions",
];

const initialQuote = {
  name: "",
  email: "",
  phone: "",
  service: "",
  description: "",
  needsAssistance: false,
};

export default function ContactModal({
  isOpen,
  onClose,
  services = [],
}) {
  const [contactStep, setContactStep] = useState("methods");
  const [quote, setQuote] = useState(initialQuote);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteError, setQuoteError] = useState("");

  const serviceOptions =
    services.length > 0
      ? services.map((service) =>
          typeof service === "string" ? service : service.title
        )
      : defaultServices;

  const closeContact = () => {
    setContactStep("methods");
    setQuote(initialQuote);
    setQuoteSubmitting(false);
    setQuoteSubmitted(false);
    setQuoteError("");
    onClose();
  };

  const openQuote = () => {
    setContactStep("loading");

    window.setTimeout(() => {
      setContactStep("quote");
    }, 700);
  };

  const updateQuote = (field, value) => {
    setQuote((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const submitQuote = async (event) => {
    event.preventDefault();

    setQuoteSubmitting(true);
    setQuoteError("");

    try {
      const { error } = await supabase
        .from("enquiries")
        .insert([
          {
            fullname: quote.name.trim(),
            email: quote.email.trim(),
            phone: quote.phone.trim(),
            service: quote.service || "Needs assistance",
            description: quote.description.trim(),
            needs_assistance: quote.needsAssistance,
          },
        ]);

      if (error) {
        throw error;
      }

      setQuoteSubmitted(true);
    } catch (error) {
      setQuoteError(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setQuoteSubmitting(false);
    }
  };

  const contactMethods = [
    {
      title: "WhatsApp",
      description: "Chat with us directly",
      icon: MessageCircle,
      href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hello Dafawnh Creatives, I would like to discuss a project."
      )}`,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Email",
      description: "Send us an email",
      icon: Mail,
      href: `mailto:${emailAddress}?subject=${encodeURIComponent(
        "Project enquiry"
      )}`,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Phone call",
      description: "Talk to us directly",
      icon: Phone,
      href: `tel:${phoneNumber}`,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeContact();
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={closeContact}
              aria-label="Close contact window"
              className="absolute right-5 top-5 z-10 rounded-full bg-neutral-100 p-2 text-neutral-600 transition hover:bg-neutral-200 hover:text-black"
            >
              <X size={20} />
            </button>

            <div className="p-6 sm:p-9">
              {contactStep === "methods" && (
                <motion.div
                  key="methods"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-8">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-600">
                      <Sparkles size={14} />
                      Let's connect
                    </span>

                    <h2 className="max-w-lg text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                      Let's discuss your next project.
                    </h2>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-neutral-500">
                      Choose how you would like to reach us. We would love
                      to hear about your ideas and how we can help.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {contactMethods.map((method) => {
                      const Icon = method.icon;

                      return (
                        <a
                          key={method.title}
                          href={method.href}
                          target={
                            method.title === "WhatsApp"
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            method.title === "WhatsApp"
                              ? "noreferrer"
                              : undefined
                          }
                          className="group flex items-center gap-4 rounded-2xl border border-neutral-200 p-4 transition hover:-translate-y-1 hover:border-red-200 hover:shadow-md"
                        >
                          <span
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${method.color}`}
                          >
                            <Icon size={22} />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold text-neutral-900">
                              {method.title}
                            </span>
                            <span className="mt-1 block text-xs text-neutral-500">
                              {method.description}
                            </span>
                          </span>

                          <ArrowUpRight
                            size={18}
                            className="text-neutral-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500"
                          />
                        </a>
                      );
                    })}
                  </div>

                  <div className="my-7 flex items-center gap-4">
                    <div className="h-px flex-1 bg-neutral-200" />
                    <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                      Or
                    </span>
                    <div className="h-px flex-1 bg-neutral-200" />
                  </div>

                  <button
                    type="button"
                    onClick={openQuote}
                    className="flex w-full items-center justify-between rounded-2xl bg-neutral-950 p-5 text-left text-white transition hover:bg-red-600"
                  >
                    <span>
                      <span className="block font-semibold">
                        Through our website
                      </span>
                      <span className="mt-1 block text-sm text-neutral-300">
                        Submit your project details and request a quote.
                      </span>
                    </span>

                    <span className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <ArrowUpRight size={20} />
                    </span>
                  </button>
                </motion.div>
              )}

              {contactStep === "loading" && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex min-h-[350px] flex-col items-center justify-center text-center"
                >
                  <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
                    <LoaderCircle size={32} className="animate-spin" />
                  </span>

                  <h3 className="text-xl font-bold text-neutral-950">
                    Preparing your form
                  </h3>

                  <p className="mt-2 text-sm text-neutral-500">
                    Just a moment...
                  </p>
                </motion.div>
              )}

              {contactStep === "quote" && (
                <motion.div
                  key="quote"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {quoteSubmitted ? (
                    <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                      <span className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
                        <Check size={38} />
                      </span>

                      <h2 className="text-3xl font-bold text-neutral-950">
                        Request received!
                      </h2>

                      <p className="mt-3 max-w-sm text-sm leading-7 text-neutral-500">
                        Thank you for reaching out to Dafawnh Creatives.
                        Your project enquiry has been submitted successfully.
                        We will get back to you.
                      </p>

                      <button
                        type="button"
                        onClick={closeContact}
                        className="mt-8 rounded-xl bg-neutral-950 px-8 py-3 font-semibold text-white transition hover:bg-red-600"
                      >
                        Close window
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="mb-7">
                        <button
                          type="button"
                          onClick={() => setContactStep("methods")}
                          className="mb-5 text-sm font-medium text-neutral-500 transition hover:text-red-600"
                        >
                          ← Back to contact options
                        </button>

                        <span className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-600">
                          <Globe size={15} />
                          Project enquiry
                        </span>

                        <h2 className="text-3xl font-bold tracking-tight text-neutral-950">
                          Tell us about your project.
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-neutral-500">
                          Share a few details so we can understand what
                          you need and how to help.
                        </p>
                      </div>

                      <form onSubmit={submitQuote} className="space-y-5">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-2 block text-sm font-semibold text-neutral-800">
                              Full name *
                            </label>
                            <input
                              type="text"
                              required
                              value={quote.name}
                              onChange={(event) =>
                                updateQuote("name", event.target.value)
                              }
                              placeholder="Your full name"
                              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:bg-white"
                            />
                          </div>

                          <div>
                            <label className="mb-2 block text-sm font-semibold text-neutral-800">
                              Email address *
                            </label>
                            <input
                              type="email"
                              required
                              value={quote.email}
                              onChange={(event) =>
                                updateQuote("email", event.target.value)
                              }
                              placeholder="you@example.com"
                              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:bg-white"
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-2 block text-sm font-semibold text-neutral-800">
                              Phone number
                            </label>
                            <input
                              type="tel"
                              value={quote.phone}
                              onChange={(event) =>
                                updateQuote("phone", event.target.value)
                              }
                              placeholder="+254..."
                              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:bg-white"
                            />
                          </div>

                          <div>
                            <label className="mb-2 block text-sm font-semibold text-neutral-800">
                              Service required
                            </label>
                            <select
                              value={quote.service}
                              onChange={(event) =>
                                updateQuote("service", event.target.value)
                              }
                              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:bg-white"
                            >
                              <option value="">Select a service</option>
                              {serviceOptions.map((service) => (
                                <option key={service} value={service}>
                                  {service}
                                </option>
                              ))}
                              <option value="Other / Not listed">
                                Other / Not listed
                              </option>
                            </select>
                          </div>
                        </div>

                        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-neutral-200 p-4">
                          <input
                            type="checkbox"
                            checked={quote.needsAssistance}
                            onChange={(event) =>
                              updateQuote(
                                "needsAssistance",
                                event.target.checked
                              )
                            }
                            className="mt-1 h-4 w-4 accent-red-600"
                          />
                          <span>
                            <span className="block text-sm font-semibold text-neutral-800">
                              I need assistance choosing a service
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-neutral-500">
                              We can help you figure out the best solution
                              for your needs.
                            </span>
                          </span>
                        </label>

                        <div>
                          <label className="mb-2 block text-sm font-semibold text-neutral-800">
                            Tell us about your project *
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={quote.description}
                            onChange={(event) =>
                              updateQuote("description", event.target.value)
                            }
                            placeholder="Describe what you want to build, the problem you want to solve, or the support you need..."
                            className="w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm leading-6 outline-none transition focus:border-red-500 focus:bg-white"
                          />
                        </div>

                        {quoteError && (
                          <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                            {quoteError}
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={quoteSubmitting}
                          className="flex w-full items-center justify-center gap-3 rounded-xl bg-neutral-950 px-6 py-4 font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {quoteSubmitting ? (
                            <>
                              <LoaderCircle
                                size={19}
                                className="animate-spin"
                              />
                              Submitting request...
                            </>
                          ) : (
                            <>
                              Submit project request
                              <ArrowUpRight size={19} />
                            </>
                          )}
                        </button>

                        <p className="text-center text-xs text-neutral-400">
                          Your information will be used to respond to your
                          enquiry.
                        </p>
                      </form>
                    </>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
