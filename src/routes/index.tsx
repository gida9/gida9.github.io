import { createFileRoute } from "@tanstack/react-router";
import { projects, type Category, type Project } from "@/lib/projects";
import { ProductDelivery } from "@/components/product-delivery";
import { ProjectGallery, screenshotUrl } from "@/components/project-gallery";
import profileImg from "@/assets/profile.jpg";
import {
  Github,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  ArrowUpRight,
  Lock,
  X,
  Check,
  Workflow,
  CodeXml,
  Server,
  Cpu,
  CircuitBoard,
  House,
  Boxes,
  Plug,
  Bot,
} from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Ghaida Altukhaim — Technical Product Manager · Workflow & Systems Design · AI-Assisted Development",
      },
      {
        name: "description",
        content:
          "Ghaida Altukhaim is a technical product manager in Riyadh who builds business systems from scratch: workflow and system design, AI-assisted development, IT planning and project coordination.",
      },
      { property: "og:title", content: "Ghaida Altukhaim — Projects & Portfolio" },
      { property: "og:description", content: "ERP, workforce management, restaurant ordering and IoT systems — designed from the workflow up and built with AI-assisted development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});


const categories: Array<"All" | Category> = ["All", "Front-end", "Back-end", "IoT"];

const experiences = [
  {
    role: "Technical Support · Frontend Developer · IT Planning & Product",
    company: "Electronic Warehouses for IT (M5azn)",
    location: "Riyadh, SA",
    period: "Present",
    tags: ["Product", "Workflow Design", "AI-Assisted Development", "IT Planning", "IT Operations"],
    desc: "Designing and building business systems from the workflow up: mapping processes, roles and approvals, then delivering them with AI-assisted development, testing and rollout. Leading TWSAA Monitor end to end, coordinating improvements across the company's ERP and e-commerce platforms, and supporting IT operations day to day.",
  },
];

const education = [
  {
    degree: "Computer Programming Technology",
    school: "Imam Muhammad ibn Saud Islamic University",
    period: "GPA 4.98 / 5.00 · Class of 2023",
  },
];

const courses = [
  { name: "Embedded Systems & IoT", org: "Tuwaiq Academy", icon: Cpu },
  { name: "Sensors with Raspberry Pi", org: "Workshop", icon: CircuitBoard },
  { name: "Home Assistant Setup", org: "Self-paced", icon: House },
  { name: "Virtualization with VirtualBox", org: "Workshop", icon: Boxes },
  { name: "API Testing with Postman", org: "Self-paced", icon: Plug },
];

const skills = [
  "Product Management",
  "Workflow Design",
  "AI-Assisted Development",
  "Prompt Engineering",
  "Project Coordination",
  "IT Planning",
  "IT Operations",
  "Requirements Analysis",
  "ERP Systems",
  "Laravel",
  "Vue.js",
  "React",
];

const skillDots = [
  "bg-pink-500",
  "bg-teal-400",
  "bg-orange-400",
  "bg-blue-500",
  "bg-violet-500",
];

const stack = [
  {
    label: "Product & Planning",
    items: ["Roadmapping", "Requirements", "Workflow Design", "IT Planning", "Stakeholders"],
    glow: "from-pink-500/20 to-purple-500/10",
    accent: "text-pink-300",
    border: "hover:border-pink-500/40",
    icon: Workflow,
  },
  {
    label: "Front-End",
    items: ["HTML & CSS", "JavaScript", "TypeScript", "Vue.js", "React"],
    glow: "from-teal-500/20 to-cyan-500/10",
    accent: "text-teal-300",
    border: "hover:border-teal-500/40",
    icon: CodeXml,
  },
  {
    label: "Back-End",
    items: ["PHP & Laravel", "MySQL", "REST APIs", "Node.js", ".NET & K2"],
    glow: "from-orange-500/20 to-amber-500/10",
    accent: "text-orange-300",
    border: "hover:border-orange-500/40",
    icon: Server,
  },
  {
    label: "AI & Tools",
    items: ["Claude & ChatGPT", "Prompt Engineering", "Git & GitHub", "Postman", "Figma", "Raspberry Pi"],
    glow: "from-violet-500/20 to-blue-500/10",
    accent: "text-violet-300",
    border: "hover:border-violet-500/40",
    icon: Bot,
  },
];

// ─── Particle Constellation Canvas ───────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const COLORS = ["#8b5cf6", "#d946ef", "#3b82f6", "#ec4899"];
    const PARTICLE_COUNT = 90;
    const MAX_DIST = 140;
    const MOUSE_REPEL = 100;

    type Particle = {
      x: number; y: number;
      vx: number; vy: number;
      r: number; color: string;
    };

    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse repel
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_REPEL) {
          const force = (MOUSE_REPEL - dist) / MOUSE_REPEL;
          p.vx += (dx / dist) * force * 0.6;
          p.vy += (dy / dist) * force * 0.6;
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          if (speed > 3) { p.vx = (p.vx / speed) * 3; p.vy = (p.vy / speed) * 3; }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = a.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    const onResize = () => { resize(); init(); };
    window.addEventListener("resize", onResize);
    const onMouse = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMouse);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity: 0.55 }}
    />
  );
}

// ─── 3D Tilt Card ─────────────────────────────────────────────────────────────
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 200, damping: 20 });
  const sRotY = useSpring(rotY, { stiffness: 200, damping: 20 });

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    rotX.set(-y * 18);
    rotY.set(x * 18);
  }, [rotX, rotY]);

  const handleLeave = useCallback(() => {
    rotX.set(0);
    rotY.set(0);
  }, [rotX, rotY]);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: sRotX, rotateY: sRotY, transformStyle: "preserve-3d", perspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Blob Portrait ─────────────────────────────────────────────────────────────
function BlobPortrait() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer glowing ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute h-[340px] w-[340px] rounded-full"
        style={{
          background: "conic-gradient(from 0deg, #8b5cf6, #d946ef, #3b82f6, #ec4899, #8b5cf6)",
          filter: "blur(2px)",
          padding: "3px",
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute h-[320px] w-[320px] rounded-full"
        style={{
          background: "conic-gradient(from 180deg, #3b82f6, #8b5cf6, #ec4899, #d946ef, #3b82f6)",
          filter: "blur(8px)",
          opacity: 0.6,
        }}
      />
      {/* Blob image */}
      <motion.div
        animate={{
          borderRadius: [
            "60% 40% 30% 70% / 60% 30% 70% 40%",
            "40% 60% 70% 30% / 40% 70% 30% 60%",
            "70% 30% 50% 50% / 30% 60% 40% 70%",
            "60% 40% 30% 70% / 60% 30% 70% 40%",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[290px] w-[290px] overflow-hidden"
        style={{ zIndex: 2 }}
      >
        <img
          src={profileImg}
          alt="Portrait of Ghaida Altukhaim"
          className="h-full w-full object-cover"
          style={{ filter: "saturate(1.1) brightness(1.05)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-violet-900/40 via-transparent to-transparent" />
      </motion.div>
    </div>
  );
}

// ─── Reveal wrapper ────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
      {children}
    </section>
  );
}

function SectionLabel({ index, kicker }: { index: number; kicker: string }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-fuchsia-400">
      {String(index).padStart(2, "0")} · {kicker}
    </p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display-syne mt-4 text-4xl font-black leading-[0.95] tracking-tighter text-white md:text-6xl">
      {children}
    </h2>
  );
}

function Stat({ value, label, dot }: { value: string; label: string; dot: string }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        <p className="font-display-syne text-3xl font-bold md:text-4xl">{value}</p>
      </div>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">{label}</p>
    </div>
  );
}

function FooterItem({
  label, value, href, icon,
}: { label: string; value: string; href?: string; icon: React.ReactNode }) {
  const content = (
    <div className="group flex items-start gap-3">
      <span className="mt-1 text-white/50 transition group-hover:text-fuchsia-400">{icon}</span>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">{label}</p>
        <p className="mt-1 text-sm text-white/90 transition group-hover:text-white">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : content;
}

// ─── Main Component ────────────────────────────────────────────────────────────
function Index() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <main
      className="relative min-h-screen overflow-x-hidden text-white selection:bg-fuchsia-500 selection:text-white"
      style={{ background: "#0a0418", fontFamily: "sans-serif" }}
    >
      {/* Particle constellation */}
      <ParticleCanvas />

      {/* Deep gradient bg blobs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-[600px] w-[600px] animate-pulse rounded-full bg-violet-700/25 blur-[120px]" />
        <div className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full bg-fuchsia-700/20 blur-[120px]" style={{ animationDelay: "3s" }} />
        <div className="absolute -bottom-40 left-1/3 h-[600px] w-[600px] rounded-full bg-blue-700/20 blur-[120px]" />
      </div>

      {/* Grain */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* ── NAV ────────────────────────────────────────────────────── */}
      <nav className="relative z-50 flex justify-center px-6 pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl"
          style={{ boxShadow: "0 0 40px rgba(139,92,246,0.15), inset 0 1px 0 rgba(255,255,255,0.08)" }}
        >
          <a href="#top" className="mr-3 flex items-center gap-2">
            <span className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
              <span className="h-2 w-2 rounded-full bg-pink-400" />
            </span>
            <span className="font-display-syne text-sm font-black uppercase tracking-tight text-white">G·A</span>
          </a>
          <div className="mx-2 h-4 w-px bg-white/15" />
          {[
            ["#work", "Work"],
            ["#experience", "Experience"],
            ["#stack", "Stack"],
            ["#education", "Education"],
            ["#contact", "Contact"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 transition hover:bg-white/10 hover:text-white"
            >
              {label}
            </a>
          ))}
          <div className="mx-2 h-4 w-px bg-white/15" />
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-white transition hover:opacity-90"
          >
            Hire me <ArrowUpRight className="h-3 w-3" />
          </a>
        </motion.div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <section id="top" className="relative z-10 mx-auto max-w-7xl overflow-visible px-6 pb-12 pt-10 md:px-12 md:pb-20 md:pt-14">

        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex justify-center"
        >
          <div
            className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-teal-300 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
            </span>
            Open to Product, Project & IT roles — Riyadh
          </div>
        </motion.div>

        {/* Giant name */}
        <div className="relative mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="font-display-syne block select-none font-black uppercase leading-[0.95] tracking-tighter"
              style={{
                fontSize: "clamp(3.5rem, 11vw, 9rem)",
                background: "linear-gradient(135deg, #a78bfa 0%, #f0abfc 35%, #fb7185 65%, #c084fc 100%)",
                backgroundSize: "300% 300%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "shimmerBg 5s ease infinite",
                filter: "drop-shadow(0 0 40px rgba(217,70,239,0.35))",
              }}
            >
              GHAIDA
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="font-display-syne block select-none font-black uppercase leading-[0.95] tracking-tighter"
              style={{
                fontSize: "clamp(2.5rem, 7.5vw, 6.5rem)",
                background: "linear-gradient(135deg, #67e8f9 0%, #818cf8 40%, #f472b6 100%)",
                backgroundSize: "300% 300%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "shimmerBg 5s ease infinite reverse",
                filter: "drop-shadow(0 0 35px rgba(99,102,241,0.3))",
              }}
            >
              ALTUKHAIM
            </div>
          </motion.div>
        </div>

        {/* Portrait + Expertise */}
        <div className="relative flex flex-col items-center gap-16 md:flex-row md:items-center md:justify-between md:gap-8">

          {/* Expertise labels — left column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="flex flex-col gap-6 md:w-64"
          >
            {[
              { num: "01", title: "Technical Product Manager", color: "from-fuchsia-500 to-pink-500", label: "text-fuchsia-300", accent: "border-fuchsia-500/30 bg-fuchsia-500/10" },
              { num: "02", title: "Workflow & Systems Design", color: "from-violet-500 to-blue-500", label: "text-violet-300", accent: "border-violet-500/30 bg-violet-500/10" },
              { num: "03", title: "AI-Assisted Development", color: "from-cyan-500 to-teal-500", label: "text-cyan-300", accent: "border-cyan-500/30 bg-cyan-500/10" },
            ].map((e, i) => (
              <motion.div
                key={e.num}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.12 }}
                className={`rounded-2xl border px-5 py-4 backdrop-blur-sm ${e.accent}`}
                style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07)" }}
              >
                <p className={`font-mono text-[9px] uppercase tracking-[0.3em] ${e.label}`}>Expertise {e.num}</p>
                <p className="font-display-syne mt-1 text-lg font-extrabold uppercase leading-tight text-white">{e.title}</p>
                <div className={`mt-2 h-0.5 w-8 rounded-full bg-gradient-to-r ${e.color}`} />
              </motion.div>
            ))}
          </motion.div>

          {/* Portrait — center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-shrink-0"
          >
            <BlobPortrait />
            {/* Floating stickers */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-4, -2, -4] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-8 top-8 z-10 rounded-2xl border border-pink-500/30 bg-pink-500/20 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-pink-200 backdrop-blur-md"
            >
              ✦ Riyadh, SA
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0], rotate: [4, 6, 4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-6 top-1/4 z-10 rounded-2xl border border-teal-400/30 bg-teal-400/20 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-teal-200 backdrop-blur-md"
            >
              Open to work
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, -3, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 left-4 z-10 rounded-2xl border border-violet-400/30 bg-violet-400/20 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-violet-200 backdrop-blur-md"
            >
              Product · Workflow · AI
            </motion.div>
          </motion.div>

          {/* Bio + stats — right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="flex flex-col gap-8 md:w-64"
          >
            <p className="text-sm leading-relaxed text-white/60">
              I build business systems from scratch: mapping the workflow first, then delivering it with AI-assisted development, from requirements to launch. Based in{" "}
              <span className="font-medium text-white underline decoration-fuchsia-500 underline-offset-4">Riyadh, SA</span>.
            </p>

            <div className="grid grid-cols-3 gap-4">
              <Stat value="6" label="Projects" dot="bg-pink-500" />
              <Stat value="4.98" label="GPA" dot="bg-teal-400" />
              <Stat value="191" label="Automated tests" dot="bg-violet-400" />
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-black transition hover:scale-[1.03]"
              >
                View selected work
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:rotate-45" />
              </a>
              <a
                href="mailto:ghaidarashed1@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-[11px] font-medium text-white/70 backdrop-blur-sm transition hover:border-white/30 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                ghaidarashed1@gmail.com
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────────────────────── */}
      <div className="relative z-20 my-10 select-none overflow-hidden">
        {/* top gradient line */}
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500/60 to-transparent" />
        {/* bottom gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />

        <div className="relative border-y border-white/5 bg-[#0a0418]/70 py-7 backdrop-blur-md">
          {/* subtle glow behind */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-600/10 via-fuchsia-600/10 to-blue-600/10" />

          <div className="flex whitespace-nowrap">
            <div className="font-display-syne flex animate-marquee items-center gap-12 text-3xl font-black uppercase italic md:text-4xl">
              {skills.map((s, i) => (
                <span key={i} className="flex items-center gap-10">
                  <span
                    className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent"
                    style={{ filter: "drop-shadow(0 0 8px rgba(217,70,239,0.4))" }}
                  >
                    {s}
                  </span>
                  <span
                    className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${skillDots[i % skillDots.length]}`}
                    style={{
                      boxShadow: `0 0 12px 2px currentColor`,
                    }}
                  />
                </span>
              ))}
            </div>
            <div className="font-display-syne flex animate-marquee items-center gap-12 text-3xl font-black uppercase italic md:text-4xl" aria-hidden="true">
              {skills.map((s, i) => (
                <span key={`d-${i}`} className="flex items-center gap-10">
                  <span
                    className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent"
                    style={{ filter: "drop-shadow(0 0 8px rgba(217,70,239,0.4))" }}
                  >
                    {s}
                  </span>
                  <span
                    className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${skillDots[i % skillDots.length]}`}
                    style={{
                      boxShadow: `0 0 12px 2px currentColor`,
                    }}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── EXPERIENCE ──────────────────────────────────────────────── */}
      <Section id="experience">
        <Reveal>
          <SectionLabel index={1} kicker="Experience" />
          <SectionTitle>
            Building products{" "}
            <span
              className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent"
            >
              people use
            </span>
          </SectionTitle>
        </Reveal>

        <div className="relative mt-16 pl-8">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 h-full w-px">
            <div
              className="h-full w-px"
              style={{ background: "linear-gradient(to bottom, #8b5cf6, #d946ef, #3b82f6, transparent)" }}
            />
          </div>

          <div className="space-y-10">
            {experiences.map((e, i) => (
              <Reveal key={e.role} delay={i * 0.1}>
                <div className="relative">
                  {/* Timeline node */}
                  <div className="absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-fuchsia-400 bg-[#0a0418]">
                    <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
                  </div>
                  <TiltCard>
                    <div
                      className="relative overflow-hidden rounded-3xl border border-white/10 p-8 backdrop-blur-md transition hover:border-fuchsia-500/30"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        boxShadow: "0 0 60px rgba(139,92,246,0.07), inset 0 1px 0 rgba(255,255,255,0.06)",
                      }}
                    >
                      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-fuchsia-500/10 blur-3xl" />
                      <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                        <div>
                          <span className="inline-block rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-teal-300">
                            {e.period}
                          </span>
                          <p className="font-display-syne mt-4 text-xl font-bold text-white">{e.company}</p>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/40">{e.location}</p>
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-white/90 md:text-lg">{e.role}</h3>
                          <p className="mt-3 text-sm leading-relaxed text-white/60">{e.desc}</p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {e.tags.map((t, idx) => (
                              <span
                                key={t}
                                className={`rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${["text-fuchsia-300", "text-violet-300", "text-pink-300"][idx % 3]}`}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <ProductDelivery />
      </Section>

      {/* ── WORK ────────────────────────────────────────────────────── */}
      <Section id="work">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel index={2} kicker="Selected Work" />
              <SectionTitle>
                Selected{" "}
                <span className="bg-gradient-to-r from-pink-400 via-fuchsia-400 to-violet-400 bg-clip-text italic text-transparent">
                  Work
                </span>
              </SectionTitle>
              <p className="mt-4 max-w-md text-sm text-white/50">
                Enterprise systems, workforce tools, and digital experiences — selected projects with GitHub repositories and internal work.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:shrink-0 md:flex-nowrap">
              {categories.map((c) => {
                const active = filter === c;
                const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
                return (
                  <button
                    key={c}
                    onClick={() => setFilter(c)}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.18em] transition ${
                      active
                        ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-[0_0_30px_rgba(139,92,246,0.5)]"
                        : "border border-white/10 bg-white/5 text-white/55 backdrop-blur-sm hover:text-white"
                    }`}
                  >
                    {c} <sup className="opacity-70">{String(count).padStart(2, "0")}</sup>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.07}>
                <TiltCard className="h-full">
                  <button
                    type="button"
                    onClick={() => setActiveProject(p)}
                    className="group relative flex aspect-[16/11] w-full flex-col justify-end overflow-hidden rounded-[2rem] p-8 text-left"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.glow} transition-transform duration-700 group-hover:scale-110`} />
                    {p.images?.[0] && (
                      <img
                        src={screenshotUrl(p.images[0].file)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover object-top opacity-35 transition duration-700 group-hover:scale-105 group-hover:opacity-55"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/45" />
                    {/* Hover border glow */}
                    <div className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: "inset 0 0 0 1px rgba(217,70,239,0.4), 0 0 60px rgba(139,92,246,0.15)" }} />

                    <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                    <div className="absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/70 backdrop-blur-md">
                      {p.repo ? <Github className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                      {p.repo ? "Public" : "Private"}
                    </div>
                    {p.images && p.images.length > 1 && (
                      <div className="absolute right-20 top-6 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/70 backdrop-blur-md">
                        {p.images.length} screenshots
                      </div>
                    )}

                    <div className="relative">
                      <span className={`mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] ${p.accent}`}>
                        {String(i + 1).padStart(2, "0")} · {p.category}
                      </span>
                      <h3 className="font-display-syne text-2xl font-black leading-tight tracking-tight text-white md:text-3xl">
                        {p.name}
                      </h3>
                      <p className="mt-3 line-clamp-2 max-w-md text-sm text-white/60">{p.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.tech.slice(0, 3).map((t) => (
                          <span key={t} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/75">
                            {t}
                          </span>
                        ))}
                        {p.tech.length > 3 && (
                          <span className="font-mono text-[10px] text-white/40">+{p.tech.length - 3}</span>
                        )}
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </Reveal>
            ))}
          </AnimatePresence>
        </div>
      </Section>

      {/* ── STACK ───────────────────────────────────────────────────── */}
      <Section id="stack">
        <Reveal>
          <SectionLabel index={3} kicker="The Toolkit" />
          <SectionTitle>Tools I reach for</SectionTitle>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((g, i) => {
            const glowUtility = ["card-glow-pink", "card-glow-teal", "card-glow-orange", "card-glow-violet"][i];
            const glowColor = [
              "rgba(236,72,153,0.55)",
              "rgba(45,212,191,0.55)",
              "rgba(251,146,60,0.55)",
              "rgba(139,92,246,0.55)",
            ][i];
            const glowColor2 = [
              "rgba(168,85,247,0.35)",
              "rgba(34,211,238,0.35)",
              "rgba(251,191,36,0.35)",
              "rgba(59,130,246,0.35)",
            ][i];
            return (
              <Reveal key={g.label} delay={i * 0.08}>
                <TiltCard>
                  <div
                    className={`group relative h-full overflow-hidden rounded-3xl border border-white/10 p-7 transition-all duration-500 ${g.border} ${glowUtility} backdrop-blur-md hover:scale-[1.03]`}
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 transparent",
                      transitionProperty: "box-shadow, transform, border-color",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.boxShadow = `inset 0 1px 0 rgba(255,255,255,0.08), 0 0 50px ${glowColor2}, 0 0 100px ${glowColor}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 transparent";
                    }}
                  >
                    {/* animated gradient border overlay on hover */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        padding: "1.5px",
                        background: `linear-gradient(135deg, ${glowColor}, ${glowColor2}, ${glowColor})`,
                        backgroundSize: "200% 200%",
                        animation: "border-glow-rotate 3s ease infinite",
                        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                        WebkitMaskComposite: "xor",
                        maskComposite: "exclude",
                      }}
                    />

                    {/* pulsing orb */}
                    <div
                      className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:blur-3xl"
                      style={{
                        background: `linear-gradient(135deg, ${glowColor}, ${glowColor2})`,
                        opacity: 0.35,
                      }}
                    />

                    <div className="relative">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 ${g.accent} transition-transform duration-300 group-hover:scale-110`}>
                        <g.icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <p className={`mt-3 font-mono text-[10px] uppercase tracking-[0.25em] ${g.accent}`}>
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="font-display-syne mt-2 text-xl font-bold text-white transition-colors duration-300 group-hover:text-white">
                        {g.label}
                      </h3>
                      <div
                        className="mt-3 h-0.5 w-6 rounded-full transition-all duration-500 group-hover:w-12"
                        style={{ background: glowColor }}
                      />
                      <ul className="mt-5 space-y-2.5">
                        {g.items.map((it) => (
                          <li key={it} className="flex items-center gap-2.5 text-sm text-white/70 transition-colors duration-300 group-hover:text-white/90">
                            <span
                              className="h-1.5 w-1.5 rounded-full transition-all duration-300 group-hover:scale-150"
                              style={{ background: glowColor }}
                            />
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* ── EDUCATION + COURSES ─────────────────────────────────────── */}
      <Section id="education">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <Reveal>
              <SectionLabel index={4} kicker="Education" />
              <SectionTitle>Academic background</SectionTitle>
            </Reveal>
            <div className="mt-12 space-y-5">
              {education.map((e) => (
                <Reveal key={e.degree}>
                  <TiltCard>
                    <div
                      className="relative overflow-hidden rounded-3xl border border-white/10 p-8 backdrop-blur-md"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
                      }}
                    >
                      <div className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full bg-amber-500/20 blur-2xl" />
                      <div className="relative">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-300">Degree</p>
                        <h3 className="font-display-syne mt-3 text-2xl font-bold leading-tight text-white">{e.degree}</h3>
                        <p className="mt-3 text-sm font-medium text-white/80">{e.school}</p>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 font-mono text-[11px] text-amber-300">
                          ✦ {e.period}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <SectionLabel index={5} kicker="Courses" />
              <SectionTitle>Workshops & certs</SectionTitle>
            </Reveal>
            <div className="mt-12 space-y-3">
              {courses.map((c, i) => (
                <Reveal key={c.name} delay={i * 0.06}>
                  <div
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 p-5 backdrop-blur-sm transition hover:border-fuchsia-500/30"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-fuchsia-300">
                        <c.icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-white/90">{c.name}</p>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">{c.org}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── CONTACT ─────────────────────────────────────────────────── */}
      <section id="contact" className="relative z-10 mx-auto mt-10 max-w-7xl px-6 pb-16 md:px-12">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[2.5rem] border border-white/10 p-10 backdrop-blur-md md:p-16"
            style={{
              background: "rgba(255,255,255,0.025)",
              boxShadow: "0 0 120px rgba(139,92,246,0.12), inset 0 1px 0 rgba(255,255,255,0.07)",
            }}
          >
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-fuchsia-600/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-violet-600/25 blur-3xl" />

            <div className="relative flex flex-col gap-14">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-400">06 · Contact</p>
                <h2
                  className="font-display-syne mt-6 max-w-3xl text-5xl font-black leading-[0.9] tracking-tighter md:text-7xl"
                  style={{
                    background: "linear-gradient(135deg, #ffffff 0%, #f0abfc 40%, #818cf8 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Let's build your next system
                </h2>
                <a
                  href="mailto:ghaidarashed1@gmail.com"
                  className="group mt-8 inline-flex items-center gap-3 border-b border-white/20 pb-2 text-lg font-medium text-white/80 transition hover:border-fuchsia-400 hover:text-white"
                >
                  ghaidarashed1@gmail.com
                  <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fuchsia-400" />
                </a>
              </div>

              <div className="grid gap-6 border-t border-white/10 pt-10 md:grid-cols-4">
                <FooterItem label="Phone" value="+966 55 115 7595" href="tel:+966551157595" icon={<Phone className="h-3.5 w-3.5" />} />
                <FooterItem label="GitHub" value="@gida9" href="https://github.com/gida9" icon={<Github className="h-3.5 w-3.5" />} />
                <FooterItem label="LinkedIn" value="in/Ghaida-Altukhaim" href="https://linkedin.com/in/Ghaida-Altukhaim" icon={<Linkedin className="h-3.5 w-3.5" />} />
                <FooterItem label="Location" value="Riyadh, Saudi Arabia" icon={<MapPin className="h-3.5 w-3.5" />} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
                <span>© 2026 GHAIDA ALTUKHAIM</span>
                <span>BUILT IN RIYADH · V.03</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── PROJECT DIALOG ──────────────────────────────────────────── */}
      <Dialog open={!!activeProject} onOpenChange={(open) => !open && setActiveProject(null)}>
        <DialogContent className="max-h-[90dvh] max-w-3xl overflow-x-hidden overflow-y-auto border-white/10 bg-[#0c0c14] p-0 text-white">
          {activeProject && (
            <div>
              <div className="relative h-56 w-full overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${activeProject.glow}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c14] via-[#0c0c14]/40 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <p className={`font-mono text-[10px] uppercase tracking-[0.25em] ${activeProject.accent}`}>
                      {activeProject.category}
                    </p>
                    <DialogTitle className="font-display-syne mt-2 text-3xl font-black text-white">
                      {activeProject.name}
                    </DialogTitle>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/70 backdrop-blur-md">
                    {activeProject.repo ? <Github className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                    {activeProject.repo ? "Public repo" : "Private — internal"}
                  </span>
                </div>
              </div>
              <div className="p-7">
                <DialogDescription className="text-base leading-relaxed text-white/80">
                  {activeProject.longDesc}
                </DialogDescription>
                {activeProject.modules && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeProject.modules.map((m) => (
                      <span key={m} className={`rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold ${activeProject.accent}`}>
                        {m}
                      </span>
                    ))}
                  </div>
                )}
                {activeProject.images && activeProject.images.length > 0 && (
                  <ProjectGallery images={activeProject.images} accent={activeProject.accent} modules={activeProject.modules} />
                )}
                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">Highlights</p>
                  <ul className="mt-3 space-y-2">
                    {activeProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-white/80">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${activeProject.accent}`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                {activeProject.developmentStatus === "active" && (
                  <p className="mt-5 text-sm text-foreground/80">Under active development.</p>
                )}
                {activeProject.payment?.mode === "demo" && !activeProject.payment.liveGatewayConnected && (
                  <p className="mt-3 text-sm text-foreground">Payment processing currently uses a demo simulation and is not connected to a live payment gateway.</p>
                )}
                {activeProject.testing && (
                  <p className="mt-3 text-sm text-foreground">{activeProject.testing.passed} automated tests passed with {activeProject.testing.assertions} assertions.</p>
                )}
                {activeProject.tech.length > 0 && <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">Technologies</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/80">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  {activeProject.repo ? (
                    <a
                      href={activeProject.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black transition hover:scale-[1.03]"
                    >
                      <Github className="h-4 w-4" /> View on GitHub
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2 text-xs text-white/60">
                      <Lock className="h-3.5 w-3.5" />
                      Repository not public yet — happy to share details on request
                    </div>
                  )}
                  <button
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/65 transition hover:border-white hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" /> Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Shimmer keyframe injected inline */}
      <style>{`
        @keyframes shimmerBg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </main>
  );
}
