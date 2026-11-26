
import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Heart,
  MessageCircle,
  Code2,
  Database,
  Globe,
  Send,
  Layers3,
  Sparkles,
  Monitor,
  Terminal,
  GitBranch,
} from "lucide-react";

const DEFAULT_PROJECT_IMAGE = "/images/project-workspace.png";

const getProjectIcon = (category = "") => {
  const value = category.toLowerCase();

  if (value.includes("software")) return Database;
  if (value.includes("data")) return Layers3;
  if (value.includes("backend") || value.includes("api")) return Terminal;
  if (value.includes("design")) return Sparkles;

  return Globe;
};

export default function Projects() {
  const reduceMotion = useReducedMotion();

  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [likedProjects, setLikedProjects] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [comments, setComments] = useState([
    {
      id: 1,
      name: "Welcome",
      message: "Thanks for visiting the project showcase.",
      date: "Project note",
    },
  ]);
  const [commentName, setCommentName] = useState("");
  const [commentMessage, setCommentMessage] = useState("");
  const [showComments, setShowComments] = useState(true);

  useEffect(() => {
    let active = true;

    async function fetchProjects() {
      setLoadingProjects(true);

      const { data, error } = await supabase
        .from("project")
        .select("*")
        .eq("status", true)
        .order("created_at", { ascending: false });

      if (!active) return;

      if (error) {
        console.error("Error fetching projects:", error.message);
        setProjects([]);
      } else {
        const formattedProjects = (data ?? []).map((project, index) => ({
          ...project,
          number: String(index + 1).padStart(2, "0"),
          technologies: project.technology
            ? project.technology
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
            : [],
          website: project.web_url || "",
          github: project.github_url || "",
          image: project.image_url || "",
          icon: getProjectIcon(project.category),
        }));

        setProjects(formattedProjects);
      }

      setLoadingProjects(false);
    }

    fetchProjects();

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const availableCategories = [
      ...new Set(projects.map((project) => project.category).filter(Boolean)),
    ];

    return ["All", ...availableCategories];
  }, [projects]);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const featuredProject = filteredProjects[0];

  const remainingProjects = featuredProject
    ? filteredProjects.filter(
        (project) => project.id !== featuredProject.id
      )
    : [];

  const FeaturedIcon = featuredProject?.icon || Code2;

  const toggleLike = (projectId) => {
    const alreadyLiked = likedProjects.includes(projectId);

    setLikedProjects((current) =>
      alreadyLiked
        ? current.filter((id) => id !== projectId)
        : [...current, projectId]
    );

    setLikeCounts((current) => ({
      ...current,
      [projectId]: Math.max(
        0,
        (current[projectId] || 0) + (alreadyLiked ? -1 : 1)
      ),
    }));
  };

  const submitComment = (event) => {
    event.preventDefault();

    if (!commentName.trim() || !commentMessage.trim()) return;

    setComments((current) => [
      {
        id: Date.now(),
        name: commentName.trim(),
        message: commentMessage.trim(),
        date: "Just now",
      },
      ...current,
    ]);

    setCommentName("");
    setCommentMessage("");
  };

  const scrollToComments = () => {
    setShowComments(true);

    document.getElementById("project-comments")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#FAFAFA] text-neutral-950">

      {/* PAGE INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-28 lg:px-10 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.25em] text-red-500">
            04 / Selected work
          </p>

          <div className="flex flex-col justify-between gap-8 border-b border-neutral-200 pb-12 md:flex-row md:items-end">
            <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
              Ideas into
              <br />
              <span className="text-red-500">real projects.</span>
            </h1>

            <p className="max-w-sm text-base leading-8 text-neutral-500">
              A collection of digital experiences, software experiments
              and solutions shaped by curiosity, creativity and code.
            </p>
          </div>
        </motion.div>
      </section>

      {/* PROJECT SHOWCASE */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">

        {loadingProjects ? (
          <div className="flex min-h-80 flex-col items-center justify-center gap-5">
            <motion.div
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-neutral-200 border-t-red-500"
            />
            <p className="text-sm text-neutral-500">
              Loading selected projects...
            </p>
          </div>
        ) : featuredProject ? (
          <motion.article
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
            className="group overflow-hidden border border-neutral-200 bg-white"
          >
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">

              {/* FEATURED PROJECT PICTURE */}
              <div className="relative min-h-[340px] overflow-hidden bg-[#171717] sm:min-h-[480px]">
                <motion.img
                  src={featuredProject.image || DEFAULT_PROJECT_IMAGE}
                  alt={`${featuredProject.title} project preview`}
                  initial={{ scale: 1.04 }}
                  whileHover={reduceMotion ? {} : { scale: 1.08 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" />

                <div className="absolute left-6 top-6 flex flex-wrap items-center gap-3 sm:left-8 sm:top-8">
                  <span className="bg-red-500 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
                    Featured work
                  </span>

                  <span className="border border-white/30 bg-black/30 px-4 py-2 text-xs text-white backdrop-blur-md">
                    01 / Selected project
                  </span>
                </div>

                <div className="absolute bottom-8 left-7 right-7 text-white sm:bottom-10 sm:left-10">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-red-300">
                    {featuredProject.category || "Selected project"}
                  </p>

                  <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                    {featuredProject.title}
                  </h2>
                </div>
              </div>

              {/* FEATURED PROJECT DETAILS */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                      The project
                    </span>

                    <span className="flex items-center gap-2 text-xs font-semibold text-neutral-500">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      Published
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    Building ideas into useful digital experiences.
                  </h3>

                  <p className="mt-6 text-sm leading-8 text-neutral-500">
                    {featuredProject.description ||
                      "A digital project built through creativity, problem-solving and technology."}
                  </p>

                  <div className="mt-8">
                    <p className="mb-4 text-xs font-bold uppercase tracking-widest text-neutral-400">
                      Built with
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {featuredProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-neutral-200 bg-[#FAFAFA] px-3 py-2 text-xs font-semibold text-neutral-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-12 border-t border-neutral-200 pt-7">
                  <div className="flex flex-wrap gap-3">

                    {featuredProject.website && (
                      <motion.a
                        href={featuredProject.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={reduceMotion ? {} : { y: -3 }}
                        className="group/link inline-flex items-center gap-3 bg-neutral-950 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-500"
                      >
                        Visit live website
                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                        />
                      </motion.a>
                    )}

                    {featuredProject.github && (
                      <motion.a
                        href={featuredProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={reduceMotion ? {} : { y: -3 }}
                        className="group/link inline-flex items-center gap-3 border border-neutral-200 px-5 py-4 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                      >
                        <GitBranch size={19} />
                        Explore source code
                        <ArrowUpRight
                          size={17}
                          className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                        />
                      </motion.a>
                    )}

                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ) : (
          <div className="border border-neutral-200 bg-white py-24 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-neutral-950 text-white">
              <Code2 size={28} />
            </div>

            <h2 className="text-2xl font-bold">
              Projects coming soon.
            </h2>

            <p className="mt-3 text-sm text-neutral-500">
              Published projects will appear here.
            </p>
          </div>
        )}

        {/* PROJECT COLLECTION HEADER */}
        <div className="mt-24 flex flex-col justify-between gap-8 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              The collection
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              More work. More learning.
            </h2>

            <p className="mt-3 text-sm text-neutral-500">
              Explore the different projects and technologies.
            </p>
          </div>

          {/* DYNAMIC CATEGORY FILTERS */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-3 text-xs font-semibold transition ${
                  activeCategory === category
                    ? "bg-neutral-950 text-white"
                    : "border border-neutral-200 text-neutral-600 hover:border-red-500 hover:text-red-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECT GRID */}
        {!loadingProjects && (
          <>
            {remainingProjects.length > 0 ? (
              <motion.div
                layout
                className="mt-10 grid gap-7 md:grid-cols-2"
              >
                <AnimatePresence mode="popLayout">
                  {remainingProjects.map((project, index) => {
                    const Icon = project.icon;
                    const liked = likedProjects.includes(project.id);

                    return (
                      <motion.article
                        layout
                        key={project.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.45,
                          delay: reduceMotion ? 0 : index * 0.04,
                        }}
                        className="group overflow-hidden border border-neutral-200 bg-white transition-colors duration-300 hover:border-neutral-400"
                      >

                        {/* PROJECT PICTURE */}
                        <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-[#171717] sm:min-h-[320px]">

                          {project.image ? (
                            <motion.img
                              src={project.image}
                              alt={`${project.title} preview`}
                              whileHover={reduceMotion ? {} : { scale: 1.07 }}
                              transition={{ duration: 0.7 }}
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">

                              <motion.div
                                animate={reduceMotion ? {} : { rotate: 360 }}
                                transition={{
                                  duration: 35,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                                className="absolute h-72 w-72 rounded-full border border-white/10"
                              />

                              <motion.div
                                animate={reduceMotion ? {} : { rotate: -360 }}
                                transition={{
                                  duration: 25,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                                className="absolute h-52 w-52 rounded-full border border-red-500/20"
                              />

                              <motion.div
                                animate={reduceMotion ? {} : { y: [0, -10, 0] }}
                                transition={{
                                  duration: 4,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                                className="relative flex h-24 w-24 items-center justify-center border border-white/20 bg-white/10 text-white shadow-2xl backdrop-blur-md"
                              >
                                <Icon size={42} strokeWidth={1.2} />
                              </motion.div>

                              {project.github && (
                                <motion.div
                                  animate={
                                    reduceMotion
                                      ? {}
                                      : { y: [0, -8, 0], rotate: [0, 3, 0] }
                                  }
                                  transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }}
                                  className="absolute right-[13%] top-[20%] flex h-14 w-14 items-center justify-center border border-white/20 bg-white/10 text-white backdrop-blur-md"
                                >
                                  <GitBranch size={26} />
                                </motion.div>
                              )}

                              <motion.div
                                animate={reduceMotion ? {} : { y: [0, 8, 0] }}
                                transition={{
                                  duration: 4.5,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                                className="absolute bottom-[18%] left-[14%] flex h-12 w-12 items-center justify-center border border-red-500/30 bg-red-500/10 text-red-300 backdrop-blur-md"
                              >
                                <Code2 size={22} />
                              </motion.div>

                              <div className="absolute bottom-6 right-6 text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">
                                Digital creation
                              </div>
                            </div>
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                          <div className="absolute left-6 top-6">
                            <span className="border border-white/30 bg-black/20 px-4 py-2 text-xs font-semibold tracking-widest text-white backdrop-blur-md">
                              {project.number} / PROJECT
                            </span>
                          </div>

                          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-3">
                            <span className="text-xs font-semibold uppercase tracking-widest text-white">
                              {project.category || "Project"}
                            </span>

                            {project.github && (
                              <span className="flex items-center gap-2 border border-white/30 bg-black/20 px-3 py-2 text-xs text-white backdrop-blur-md">
                                <GitBranch size={15} />
                                Source available
                              </span>
                            )}
                          </div>
                        </div>

                        {/* PROJECT DETAILS */}
                        <div className="p-7 sm:p-9">

                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-500">
                                {project.category || "Selected project"}
                              </p>

                              <h3 className="text-2xl font-bold tracking-tight">
                                {project.title}
                              </h3>
                            </div>

                            <button
                              onClick={() => toggleLike(project.id)}
                              aria-label={liked ? "Unlike project" : "Like project"}
                              aria-pressed={liked}
                              className="flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 border border-neutral-200 px-3 transition hover:border-red-300"
                            >
                              <motion.span
                                animate={
                                  liked ? { scale: [1, 1.4, 1] } : { scale: 1 }
                                }
                                transition={{ duration: 0.35 }}
                              >
                                <Heart
                                  size={18}
                                  className={
                                    liked
                                      ? "fill-red-500 text-red-500"
                                      : "text-neutral-500"
                                  }
                                />
                              </motion.span>

                              <span className="text-xs font-semibold">
                                {likeCounts[project.id] || 0}
                              </span>
                            </button>
                          </div>

                          <p className="mt-5 text-sm leading-7 text-neutral-500">
                            {project.description}
                          </p>

                          {/* TECHNOLOGY TAGS */}
                          <div className="mt-6 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="bg-neutral-100 px-3 py-2 text-xs text-neutral-600"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* PROJECT ACTIONS */}
                          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-neutral-100 pt-6">

                            {project.website && (
                              <a
                                href={project.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/action inline-flex items-center gap-2 text-sm font-semibold transition hover:text-red-500"
                              >
                                <Monitor size={17} />
                                Live website
                                <ArrowUpRight
                                  size={16}
                                  className="transition-transform group-hover/action:translate-x-1 group-hover/action:-translate-y-1"
                                />
                              </a>
                            )}

                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/action inline-flex items-center gap-2 text-sm font-semibold text-neutral-500 transition hover:text-neutral-950"
                              >
                                <GitBranch size={17} />
                                Source code
                                <ArrowUpRight
                                  size={16}
                                  className="transition-transform group-hover/action:translate-x-1 group-hover/action:-translate-y-1"
                                />
                              </a>
                            )}

                            <button
                              onClick={scrollToComments}
                              className="ml-auto inline-flex items-center gap-2 text-sm font-semibold text-neutral-500 transition hover:text-red-500"
                            >
                              <MessageCircle size={17} />
                              Discuss
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            ) : projects.length > 0 ? (
              <div className="mt-10 border border-neutral-200 bg-white py-16 text-center">
                <Layers3 size={30} className="mx-auto text-neutral-400" />

                <h3 className="mt-5 text-xl font-bold">
                  {activeCategory === "All"
                    ? "More projects coming soon."
                    : "No other projects in this category."}
                </h3>

                <p className="mt-3 text-sm text-neutral-500">
                  {activeCategory === "All"
                    ? "More published work will appear here."
                    : "Try another category to explore more work."}
                </p>
              </div>
            ) : null}
          </>
        )}

        {/* COMMENTS SECTION */}
        <section
          id="project-comments"
          className="mt-28 grid gap-12 border-t border-neutral-200 pt-16 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              05 / The conversation
            </p>

            <h2 className="max-w-md text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Every idea grows through conversation.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-neutral-500">
              Have thoughts about the projects? Share feedback, ask a
              question or leave a message.
            </p>

            <div className="relative mt-12 flex h-48 w-48 items-center justify-center">
              <motion.div
                animate={reduceMotion ? {} : { rotate: 360 }}
                transition={{
                  duration: 24,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border border-dashed border-neutral-300"
              />

              <motion.div
                animate={reduceMotion ? {} : { rotate: -360 }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-5 rounded-full border border-neutral-200"
              />

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-950 text-white">
                <MessageCircle size={30} strokeWidth={1.3} />
              </div>

              <span className="absolute right-3 top-7 h-3 w-3 rounded-full bg-red-500" />
              <span className="absolute bottom-8 left-2 h-2 w-2 rounded-full bg-neutral-400" />
            </div>
          </div>

          <div>
            <form
              onSubmit={submitComment}
              className="border border-neutral-200 bg-white p-6 sm:p-8"
            >
              <h3 className="text-xl font-bold">Leave a comment</h3>

              <p className="mt-2 text-sm text-neutral-500">
                Join the conversation.
              </p>

              <div className="mt-7 grid gap-5">
                <input
                  value={commentName}
                  onChange={(event) => setCommentName(event.target.value)}
                  placeholder="Your name"
                  maxLength={50}
                  required
                  className="w-full border-b border-neutral-200 bg-transparent py-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-red-500"
                />

                <textarea
                  value={commentMessage}
                  onChange={(event) => setCommentMessage(event.target.value)}
                  placeholder="Write your thoughts..."
                  maxLength={500}
                  rows={4}
                  required
                  className="w-full resize-none border-b border-neutral-200 bg-transparent py-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-red-500"
                />

                <button
                  type="submit"
                  className="inline-flex w-fit items-center gap-3 bg-neutral-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-red-500"
                >
                  Post comment
                  <Send size={16} />
                </button>
              </div>
            </form>

            <div className="mt-10 flex items-center justify-between">
              <h3 className="text-lg font-bold">
                Conversation ({comments.length})
              </h3>

              <button
                onClick={() => setShowComments((current) => !current)}
                className="text-xs font-semibold text-neutral-500 hover:text-red-500"
              >
                {showComments ? "Hide comments" : "Show comments"}
              </button>
            </div>

            <AnimatePresence>
              {showComments && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 space-y-3"
                >
                  <AnimatePresence initial={false}>
                    {comments.map((comment, index) => (
                      <motion.article
                        layout
                        key={comment.id}
                        initial={{ opacity: 0, y: 25, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 25 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.45,
                          delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.2),
                        }}
                        className="flex gap-4 border-b border-neutral-200 py-5"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-sm font-bold text-white">
                          {comment.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-sm font-bold">
                              {comment.name}
                            </h4>

                            <span className="text-xs text-neutral-400">
                              {comment.date}
                            </span>
                          </div>

                          <p className="mt-2 break-words text-sm leading-7 text-neutral-600">
                            {comment.message}
                          </p>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* CONTACT CALL TO ACTION */}
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-neutral-200 pt-10 sm:flex-row sm:items-center">
          <p className="text-2xl font-bold tracking-tight sm:text-3xl">
            Have an idea worth building?
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-red-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-neutral-950"
          >
            Let's work together
            <ArrowUpRight size={18} />
          </a>
        </div>

      </section>
    </main>
  );
}
