
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  FileText,
  Plus,
  Search,
  Menu,
  X,
  Trash2,
  Pencil,
  LogOut,
  CircleDollarSign,
  MessageSquare,
  ArrowRight,
  ExternalLink,
  
  RefreshCw,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Projects", icon: FolderKanban },
  { name: "Leads", icon: Users },
  { name: "Quotations", icon: FileText },
];

const formatDate = (date) =>
  date ? new Date(date).toLocaleString() : "Date unavailable";

export default function Admin({ onLogout }) {
  const [activePage, setActivePage] = useState("Overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  const [projects, setProjects] = useState([]);
  const [leads, setLeads] = useState([]);
  const [quotes, setQuotes] = useState([]);

  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingLeads, setLoadingLeads] = useState(true);
  const [loadingQuotes, setLoadingQuotes] = useState(true);

  const [showProjectForm, setShowProjectForm] = useState(false);
  const [savingProject, setSavingProject] = useState(false);

  const [newProject, setNewProject] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCategory, setNewCategory] = useState("Web Development");
  const [newWebUrl, setNewWebUrl] = useState("");
  const [newGithubUrl, setNewGithubUrl] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newStatus, setNewStatus] = useState(true);

  const [openNotes, setOpenNotes] = useState(null);
  const [notes, setNotes] = useState({});
  const [noteInputs, setNoteInputs] = useState({});
  const [loadingNotes, setLoadingNotes] = useState(false);

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProjects();
    fetchLeads();
    fetchQuotes();
  }, []);

  async function fetchProjects() {
    setLoadingProjects(true);

    const { data, error } = await supabase
      .from("project")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Projects:", error.message);
      setMessage("Could not load projects: " + error.message);
    } else {
      setProjects(data ?? []);
    }

    setLoadingProjects(false);
  }

  async function fetchLeads() {
    setLoadingLeads(true);

    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Leads:", error.message);
      setMessage("Could not load enquiries: " + error.message);
    } else {
      setLeads((data ?? []).filter((item) => item.request_type !== "quotation"));
    }

    setLoadingLeads(false);
  }

  async function fetchQuotes() {
    setLoadingQuotes(true);

    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .eq("request_type", "quotation")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Quotations:", error.message);
      setMessage("Could not load quotations: " + error.message);
    } else {
      setQuotes(data ?? []);
    }

    setLoadingQuotes(false);
  }

  async function addProject(e) {
    e.preventDefault();

    if (!newProject.trim() || !newDescription.trim()) {
      setMessage("Enter the project title and description.");
      return;
    }

    setSavingProject(true);
    setMessage("");

    const { data, error } = await supabase
      .from("project")
      .insert({
        title: newProject.trim(),
        description: newDescription.trim(),
        category: newCategory,
        web_url: newWebUrl.trim() || null,
        github_url: newGithubUrl.trim() || null,
        image_url: newImageUrl.trim() || null,
        status: newStatus,
      })
      .select()
      .single();

    if (error) {
      setMessage("Could not save project: " + error.message);
      setSavingProject(false);
      return;
    }

    setProjects((current) => [data, ...current]);

    setNewProject("");
    setNewDescription("");
    setNewCategory("Web Development");
    setNewWebUrl("");
    setNewGithubUrl("");
    setNewImageUrl("");
    setNewStatus(true);
    setShowProjectForm(false);
    setSavingProject(false);
    setMessage("Project saved successfully.");
  }

  async function editProject(project) {
    const title = window.prompt("Project title:", project.title);
    if (title === null || !title.trim()) return;

    const description = window.prompt(
      "Project description:",
      project.description || ""
    );
    if (description === null) return;

    const { data, error } = await supabase
      .from("project")
      .update({
        title: title.trim(),
        description: description.trim(),
      })
      .eq("id", project.id)
      .select()
      .single();

    if (error) {
      setMessage("Could not update project: " + error.message);
      return;
    }

    setProjects((current) =>
      current.map((item) => (item.id === project.id ? data : item))
    );

    setMessage("Project updated successfully.");
  }

  async function deleteProject(id) {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    const { error } = await supabase
      .from("project")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("Could not delete project: " + error.message);
      return;
    }

    setProjects((current) => current.filter((item) => item.id !== id));
    setMessage("Project deleted successfully.");
  }

  async function toggleProjectStatus(project) {
    const nextStatus = !project.status;

    const { error } = await supabase
      .from("project")
      .update({ status: nextStatus })
      .eq("id", project.id);

    if (error) {
      setMessage("Could not update project status: " + error.message);
      return;
    }

    setProjects((current) =>
      current.map((item) =>
        item.id === project.id ? { ...item, status: nextStatus } : item
      )
    );

    setMessage(nextStatus ? "Project published." : "Project saved as draft.");
  }

  async function updateLeadStatus(id, status) {
    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);

    if (error) {
      setMessage("Could not update lead status: " + error.message);
      return;
    }

    setLeads((current) =>
      current.map((lead) => (lead.id === id ? { ...lead, status } : lead))
    );

    setMessage("Lead status updated.");
  }

  async function moveToQuotation(lead) {
    if (
      !window.confirm(
        `Move ${lead.fullname || "this enquiry"} into Quotations?`
      )
    ) {
      return;
    }

    const { error } = await supabase
      .from("enquiries")
      .update({
        request_type: "quotation",
        quotation_status: "Pending",
      })
      .eq("id", lead.id);

    if (error) {
      setMessage("Could not move enquiry: " + error.message);
      return;
    }

    setLeads((current) => current.filter((item) => item.id !== lead.id));
    setQuotes((current) => [
      { ...lead, request_type: "quotation", quotation_status: "Pending" },
      ...current,
    ]);

    setMessage("Enquiry moved to Quotations.");
  }

  async function updateQuotationStatus(id, status) {
    const { error } = await supabase
      .from("enquiries")
      .update({ quotation_status: status })
      .eq("id", id);

    if (error) {
      setMessage("Could not update quotation: " + error.message);
      return;
    }

    setQuotes((current) =>
      current.map((quote) =>
        quote.id === id ? { ...quote, quotation_status: status } : quote
      )
    );

    setMessage("Quotation status updated.");
  }

  async function loadNotes(enquiryId) {
    setLoadingNotes(true);

    const { data, error } = await supabase
      .from("enquiry_notes")
      .select("*")
      .eq("enquiry_id", enquiryId)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Could not load comments: " + error.message);
    } else {
      setNotes((current) => ({ ...current, [enquiryId]: data ?? [] }));
    }

    setLoadingNotes(false);
  }

  async function toggleNotes(enquiryId) {
    if (openNotes === enquiryId) {
      setOpenNotes(null);
      return;
    }

    setOpenNotes(enquiryId);
    await loadNotes(enquiryId);
  }

  async function addNote(enquiryId) {
    const note = (noteInputs[enquiryId] || "").trim();

    if (!note) {
      setMessage("Write a comment before saving.");
      return;
    }

    const { data, error } = await supabase
      .from("enquiry_notes")
      .insert({
        enquiry_id: enquiryId,
        note,
      })
      .select()
      .single();

    if (error) {
      setMessage("Could not save comment: " + error.message);
      return;
    }

    setNotes((current) => ({
      ...current,
      [enquiryId]: [data, ...(current[enquiryId] || [])],
    }));

    setNoteInputs((current) => ({ ...current, [enquiryId]: "" }));
    setMessage("Comment saved.");
  }

  async function deleteNote(note) {
    if (!window.confirm("Delete this comment?")) return;

    const { error } = await supabase
      .from("enquiry_notes")
      .delete()
      .eq("id", note.id);

    if (error) {
      setMessage("Could not delete comment: " + error.message);
      return;
    }

    setNotes((current) => ({
      ...current,
      [note.enquiry_id]: (current[note.enquiry_id] || []).filter(
        (item) => item.id !== note.id
      ),
    }));

    setMessage("Comment deleted.");
  }

  const filteredProjects = projects.filter((project) =>
    (project.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const filteredLeads = leads.filter((lead) =>
    `${lead.fullname || ""} ${lead.email || ""} ${lead.service || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredQuotes = quotes.filter((quote) =>
    `${quote.fullname || ""} ${quote.email || ""} ${quote.service || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const publishedProjects = projects.filter((project) => project.status).length;

  const StatCard = ({ title, value, detail, icon: Icon }) => (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-500">{title}</p>
        <Icon size={20} className="text-red-600" />
      </div>
      <p className="mt-5 text-3xl font-bold">{value}</p>
      <p className="mt-2 text-xs text-neutral-400">{detail}</p>
    </div>
  );

  const SearchBar = ({ placeholder }) => (
    <div className="mb-6 flex items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3">
      <Search size={17} className="text-neutral-400" />
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none"
      />
    </div>
  );

  const EmptyState = ({ children }) => (
    <div className="py-12 text-center text-sm text-neutral-500">{children}</div>
  );

  return (
    <div className="min-h-screen bg-[#f5f4f0] text-neutral-950">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-4 lg:hidden">
        <span className="font-black tracking-tight">
          DAFAWNH<span className="text-red-600">.</span>
        </span>
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-neutral-800 bg-[#111111] px-6 py-8 text-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            mobileMenu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xl font-black tracking-tight">
              DAFAWNH<span className="text-red-500">.</span>
            </span>
            <button
              className="lg:hidden"
              onClick={() => setMobileMenu(false)}
              aria-label="Close menu"
            >
              <X />
            </button>
          </div>

          <p className="mb-5 mt-14 text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => {
                  setActivePage(name);
                  setSearch("");
                  setMobileMenu(false);
                  setMessage("");
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  activePage === name
                    ? "bg-red-600 text-white"
                    : "text-neutral-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {name}
              </button>
            ))}
          </nav>

          <div className="mt-auto border-t border-white/10 pt-6">
            <p className="text-sm font-semibold">Dafawnh Creatives</p>
            <p className="mt-1 text-xs text-neutral-500">Admin workspace</p>
            <button
              onClick={onLogout}
              className="mt-5 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-neutral-400 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut size={18} />
              Sign out
            </button>
          </div>
        </aside>

        {mobileMenu && (
          <button
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setMobileMenu(false)}
            aria-label="Close navigation"
          />
        )}

        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
          <header className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Dafawnh Creatives / Admin
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {activePage}
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Manage your projects, enquiries and quotations.
            </p>
          </header>

          {message && (
            <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm">
              <span>{message}</span>
              <button
                onClick={() => setMessage("")}
                className="text-neutral-400 hover:text-neutral-900"
                aria-label="Dismiss message"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {activePage === "Overview" && (
            <div className="space-y-8">
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total projects"
                  value={projects.length}
                  detail="All portfolio projects"
                  icon={FolderKanban}
                />
                <StatCard
                  title="Published"
                  value={publishedProjects}
                  detail="Visible on your portfolio"
                  icon={LayoutDashboard}
                />
                <StatCard
                  title="Total leads"
                  value={leads.length}
                  detail="Contact enquiries"
                  icon={Users}
                />
                <StatCard
                  title="Quotations"
                  value={quotes.length}
                  detail="Quotation requests"
                  icon={CircleDollarSign}
                />
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                <section className="rounded-2xl border border-neutral-200 bg-white p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-bold">Recent projects</h2>
                    <button
                      onClick={() => setActivePage("Projects")}
                      className="text-xs font-semibold text-red-600"
                    >
                      View all <ArrowRight size={14} className="inline" />
                    </button>
                  </div>

                  {loadingProjects ? (
                    <EmptyState>Loading projects...</EmptyState>
                  ) : projects.length === 0 ? (
                    <EmptyState>No projects yet.</EmptyState>
                  ) : (
                    projects.slice(0, 5).map((project) => (
                      <div
                        key={project.id}
                        className="flex items-center justify-between gap-3 border-t border-neutral-100 py-4"
                      >
                        <div>
                          <p className="text-sm font-semibold">{project.title}</p>
                          <p className="mt-1 text-xs text-neutral-400">
                            {project.category || "Uncategorised"}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            project.status
                              ? "bg-green-50 text-green-700"
                              : "bg-neutral-100 text-neutral-500"
                          }`}
                        >
                          {project.status ? "Published" : "Draft"}
                        </span>
                      </div>
                    ))
                  )}
                </section>

                <section className="rounded-2xl border border-neutral-200 bg-white p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-bold">Recent enquiries</h2>
                    <button
                      onClick={() => setActivePage("Leads")}
                      className="text-xs font-semibold text-red-600"
                    >
                      View all <ArrowRight size={14} className="inline" />
                    </button>
                  </div>

                  {loadingLeads ? (
                    <EmptyState>Loading enquiries...</EmptyState>
                  ) : leads.length === 0 ? (
                    <EmptyState>No new enquiries.</EmptyState>
                  ) : (
                    leads.slice(0, 5).map((lead) => (
                      <div
                        key={lead.id}
                        className="flex items-center justify-between gap-3 border-t border-neutral-100 py-4"
                      >
                        <div>
                          <p className="text-sm font-semibold">
                            {lead.fullname || "Website visitor"}
                          </p>
                          <p className="mt-1 text-xs text-neutral-400">
                            {lead.service || "General enquiry"}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-red-600">
                          {lead.status || "New"}
                        </span>
                      </div>
                    ))
                  )}
                </section>
              </div>
            </div>
          )}

          {activePage === "Projects" && (
            <section className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold">Your projects</h2>
                  <p className="mt-1 text-sm text-neutral-500">
                    Create and manage your portfolio projects.
                  </p>
                </div>
                <button
                  onClick={() => setShowProjectForm(!showProjectForm)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-sm font-semibold text-white hover:bg-red-600"
                >
                  <Plus size={17} />
                  Add project
                </button>
              </div>

              {showProjectForm && (
                <form
                  onSubmit={addProject}
                  className="mb-7 space-y-4 rounded-xl bg-neutral-50 p-5"
                >
                  <h3 className="font-bold">New project details</h3>

                  <input
                    value={newProject}
                    onChange={(e) => setNewProject(e.target.value)}
                    placeholder="Project title"
                    required
                    className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
                  />

                  <textarea
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Project description"
                    required
                    rows={4}
                    className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
                  />

                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm"
                  >
                    <option>Web Development</option>
                    <option>Software Development</option>
                    <option>Data Analysis</option>
                  </select>

                  <input
                    type="url"
                    value={newWebUrl}
                    onChange={(e) => setNewWebUrl(e.target.value)}
                    placeholder="Live website URL (optional)"
                    className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm"
                  />

                  <input
                    type="url"
                    value={newGithubUrl}
                    onChange={(e) => setNewGithubUrl(e.target.value)}
                    placeholder="GitHub repository URL (optional)"
                    className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm"
                  />

                  <input
                    type="url"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Project image URL (optional)"
                    className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm"
                  />

                  <select
                    value={newStatus ? "published" : "draft"}
                    onChange={(e) =>
                      setNewStatus(e.target.value === "published")
                    }
                    className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm"
                  >
                    <option value="draft">Save as Draft</option>
                    <option value="published">Publish project</option>
                  </select>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={savingProject}
                      className="rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      {savingProject ? "Saving..." : "Save project"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowProjectForm(false)}
                      className="rounded-lg border border-neutral-200 px-5 py-3 text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <SearchBar placeholder="Search projects..." />

              {loadingProjects ? (
                <EmptyState>Loading projects...</EmptyState>
              ) : filteredProjects.length === 0 ? (
                <EmptyState>No projects found.</EmptyState>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="text-xs uppercase tracking-wider text-neutral-400">
                      <tr>
                        <th className="py-4">Project</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th className="text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProjects.map((project) => (
                        <tr
                          key={project.id}
                          className="border-t border-neutral-100"
                        >
                          <td className="py-5">
                            <p className="font-semibold">{project.title}</p>
                            <div className="mt-1 flex gap-3">
                              {project.web_url && (
                                <a
                                  href={project.web_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-xs text-neutral-400 hover:text-red-600"
                                >
                                  <ExternalLink size={13} className="inline" /> Website
                                </a>
                              )}
                              {project.github_url && (
                                <a
                                  href={project.github_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-xs text-neutral-400 hover:text-red-600"
                                >
                                  <Github size={13} className="inline" /> GitHub
                                </a>
                              )}
                            </div>
                          </td>
                          <td className="text-neutral-500">
                            {project.category || "—"}
                          </td>
                          <td>
                            <button
                              onClick={() => toggleProjectStatus(project)}
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                project.status
                                  ? "bg-green-50 text-green-700"
                                  : "bg-neutral-100 text-neutral-500"
                              }`}
                            >
                              {project.status ? "Published" : "Draft"}
                            </button>
                          </td>
                          <td>
                            <div className="flex justify-end gap-3">
                              <button
                                onClick={() => editProject(project)}
                                aria-label="Edit project"
                                className="text-neutral-500 hover:text-red-600"
                              >
                                <Pencil size={17} />
                              </button>
                              <button
                                onClick={() => deleteProject(project.id)}
                                aria-label="Delete project"
                                className="text-neutral-500 hover:text-red-600"
                              >
                                <Trash2 size={17} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {activePage === "Leads" && (
            <section className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold">Contact enquiries</h2>
                <p className="mt-1 text-sm text-neutral-500">
                  Review messages, update their progress and save internal comments.
                </p>
              </div>

              <SearchBar placeholder="Search by name, email or service..." />

              {loadingLeads ? (
                <EmptyState>Loading enquiries...</EmptyState>
              ) : filteredLeads.length === 0 ? (
                <EmptyState>No enquiries found.</EmptyState>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[900px] text-left text-sm">
                    <thead className="text-xs uppercase tracking-wider text-neutral-400">
                      <tr>
                        <th className="py-4">Customer</th>
                        <th>Service</th>
                        <th>Message</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          className="border-t border-neutral-100 align-top"
                        >
                          <td className="py-5">
                            <p className="font-semibold">
                              {lead.fullname || "Website visitor"}
                            </p>
                            <p className="mt-1 text-xs text-neutral-500">
                              {lead.email || "No email"}
                            </p>
                            <p className="mt-1 text-xs text-neutral-500">
                              {lead.phone || "No phone"}
                            </p>
                          </td>
                          <td className="py-5 text-neutral-600">
                            {lead.service || "General enquiry"}
                            {lead.needs_assistance && (
                              <p className="mt-2 text-xs font-semibold text-red-600">
                                Needs assistance
                              </p>
                            )}
                          </td>
                          <td className="max-w-xs py-5">
                            <p className="whitespace-pre-wrap text-neutral-600">
                              {lead.description || "No message provided"}
                            </p>
                          </td>
                          <td className="py-5 text-xs text-neutral-500">
                            {formatDate(lead.created_at)}
                          </td>
                          <td className="py-5">
                            <select
                              value={lead.status || "New"}
                              onChange={(e) =>
                                updateLeadStatus(lead.id, e.target.value)
                              }
                              className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-red-500"
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </td>
                          <td className="py-5">
                            <div className="flex flex-col items-start gap-3">
                              <button
                                onClick={() => toggleNotes(lead.id)}
                                className="flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-red-600"
                              >
                                <MessageSquare size={15} />
                                {openNotes === lead.id ? "Close notes" : "Comments"}
                              </button>
                              <button
                                onClick={() => moveToQuotation(lead)}
                                className="flex items-center gap-2 text-xs font-semibold text-red-600 hover:text-red-700"
                              >
                                Move to quotation <ArrowRight size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {openNotes !== null && (
                <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-bold">Internal comments</h3>
                    <button
                      onClick={() => setOpenNotes(null)}
                      className="text-neutral-400 hover:text-neutral-900"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <textarea
                    value={noteInputs[openNotes] || ""}
                    onChange={(e) =>
                      setNoteInputs((current) => ({
                        ...current,
                        [openNotes]: e.target.value,
                      }))
                    }
                    placeholder="Write an internal comment about this enquiry..."
                    rows={3}
                    className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500"
                  />

                  <button
                    onClick={() => addNote(openNotes)}
                    className="mt-3 rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
                  >
                    Save comment
                  </button>

                  <div className="mt-5 space-y-3">
                    {loadingNotes ? (
                      <p className="text-sm text-neutral-500">Loading comments...</p>
                    ) : (notes[openNotes] || []).length === 0 ? (
                      <p className="text-sm text-neutral-500">
                        No comments saved for this enquiry yet.
                      </p>
                    ) : (
                      notes[openNotes].map((note) => (
                        <div
                          key={note.id}
                          className="rounded-lg border border-neutral-200 bg-white p-4"
                        >
                          <p className="whitespace-pre-wrap text-sm leading-6 text-neutral-700">
                            {note.note}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-xs text-neutral-400">
                              {formatDate(note.created_at)}
                            </span>
                            <button
                              onClick={() => deleteNote(note)}
                              className="text-xs text-red-600 hover:text-red-700"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </section>
          )}

          {activePage === "Quotations" && (
            <section className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold">Project quotations</h2>
                <p className="mt-1 text-sm text-neutral-500">
                  Quotation form submissions and enquiries moved here from Leads.
                </p>
              </div>

              <SearchBar placeholder="Search quotations..." />

              {loadingQuotes ? (
                <EmptyState>Loading quotations...</EmptyState>
              ) : filteredQuotes.length === 0 ? (
                <EmptyState>No quotation requests yet.</EmptyState>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[850px] text-left text-sm">
                    <thead className="text-xs uppercase tracking-wider text-neutral-400">
                      <tr>
                        <th className="py-4">Customer</th>
                        <th>Project / Service</th>
                        <th>Requirements</th>
                        <th>Date</th>
                        <th>Quotation status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredQuotes.map((quote) => (
                        <tr
                          key={quote.id}
                          className="border-t border-neutral-100 align-top"
                        >
                          <td className="py-5">
                            <p className="font-semibold">
                              {quote.fullname || "Website visitor"}
                            </p>
                            <p className="mt-1 text-xs text-neutral-500">
                              {quote.email || "No email"}
                            </p>
                            <p className="mt-1 text-xs text-neutral-500">
                              {quote.phone || "No phone"}
                            </p>
                          </td>
                          <td className="py-5 text-neutral-600">
                            {quote.service || "Project quotation"}
                          </td>
                          <td className="max-w-xs py-5 whitespace-pre-wrap text-neutral-600">
                            {quote.description || "No requirements provided"}
                          </td>
                          <td className="py-5 text-xs text-neutral-500">
                            {formatDate(quote.created_at)}
                          </td>
                          <td className="py-5">
                            <select
                              value={quote.quotation_status || "Pending"}
                              onChange={(e) =>
                                updateQuotationStatus(quote.id, e.target.value)
                              }
                              className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-red-500"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Reviewed">Reviewed</option>
                              <option value="Sent">Sent</option>
                              <option value="Accepted">Accepted</option>
                              <option value="Rejected">Rejected</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
