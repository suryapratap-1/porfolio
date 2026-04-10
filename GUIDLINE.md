# Portfolio Build Prompt — Full Stack Engineer & DevOps Architect

> Copy this entire prompt into Claude Code or a new Claude chat to generate your complete portfolio codebase.

---

## 🎯 DESIGN PHILOSOPHY & AESTHETIC

**Aesthetic Direction**: "Terminal Luxury" — the raw power of a developer's terminal fused with high-end, refined luxury design. Think: matte black surfaces, electric cyan/teal accent glows, monospace elegance, geometric precision. NOT generic purple gradient portfolio. NOT flat minimal. It should feel like looking at a cockpit of a high-performance system.

**Color Palette (strict)**:

- Background primary: `#0A0A0F` (near-black, slightly blue-tinted)
- Background secondary: `#0F0F1A`
- Background card: `#12121F`
- Accent primary: `#00FFD1` (electric teal/cyan)
- Accent secondary: `#7B61FF` (deep violet)
- Text primary: `#F0F0FF`
- Text secondary: `#8888AA`
- Border: `rgba(0, 255, 209, 0.12)`
- Glow: `rgba(0, 255, 209, 0.06)`

**Typography**:

- Display headings: `Space Mono` (Google Fonts) — monospace, technical, unique
- Body & UI: `DM Sans` (Google Fonts) — clean, modern, readable
- Code snippets: `Fira Code` (Google Fonts) — with ligatures

**Key Visual Motifs**:

- Subtle dot-grid background pattern (CSS only, very faint)
- Thin glowing borders (1px, accent color at 15% opacity)
- Cyan glow effects on hover and active states (`box-shadow` with accent color)
- Floating particle system in hero section (canvas-based)
- Asymmetric section layouts — never centered-everything

---

## 📁 PROJECT ARCHITECTURE

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   ├── GlowCard.tsx
│   │   ├── AnimatedText.tsx
│   │   ├── TechBadge.tsx
│   │   ├── SectionHeader.tsx
│   │   └── ParticleCanvas.tsx
│   └── shared/
│       └── ScrollProgress.tsx
├── hooks/
│   ├── useScrollAnimation.ts
│   └── useTypewriter.ts
├── data/
│   └── portfolio.ts          ← all content data in one place
├── styles/
│   └── globals.css
├── types/
│   └── index.ts
└── App.tsx
```

**Tech Stack**:

- React 18+ with TypeScript (strict mode)
- Vite as build tool
- Framer Motion for all animations
- Tailwind CSS for utility styling
- React Scroll or custom smooth scroll
- Google Fonts via `@fontsource` packages

---

## 👤 PORTFOLIO OWNER DATA

Create `src/data/portfolio.ts` with this exact data:

**Personal Info**:

- Name: `Surya Pratap Das` ← replace before running
- Title: Full Stack Engineer & DevOps Architect
- Tagline: "I build systems that scale — from microservices to cloud infrastructure."
- Location: Bhubaneswar, India
- Email: `suryapratap0765@gmail.com`
- GitHub: `github.com/suryapratap-1`
- LinkedIn: `linkedin.com/in/suryapratapdas`
- Available for freelance: `true`

**Skills Data**:

```typescript
export const skillGroups = [
  {
    category: "Backend & APIs",
    icon: "⚙️",
    color: "#00FFD1",
    skills: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Python",
      "REST APIs",
      "Microservices",
      "Kafka",
      "Prisma",
    ],
  },
  {
    category: "Databases & Search",
    icon: "🗄️",
    color: "#7B61FF",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
  },
  {
    category: "AI & Data",
    icon: "🤖",
    color: "#00D4FF",
    skills: ["OpenAI API", "LangChain", "Vector Databases", "NLP"],
  },
  {
    category: "Frontend",
    icon: "🎨",
    color: "#FF6B9D",
    skills: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "TailwindCSS",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "DevOps & Cloud",
    icon: "☁️",
    color: "#00FFD1",
    skills: [
      "Docker",
      "Kubernetes",
      "AWS (EC2, ECS, S3, RDS, CloudFront, ElasticCache)",
      "Terraform",
      "Ansible",
      "CI/CD",
      "GitHub Actions",
      "Jenkins",
      "Nginx",
    ],
  },
  {
    category: "Testing & Monitoring",
    icon: "📊",
    color: "#FFB347",
    skills: ["k6", "Grafana", "Prometheus", "Loki"],
  },
];
```

**Projects Data**:

```typescript
export const projects = [
  {
    id: 1,
    title: "AI-Powered Search Platform",
    description:
      "Production-grade semantic search system using LangChain, OpenAI embeddings, and Elasticsearch. Handles 10M+ documents with sub-100ms query latency.",
    tech: [
      "Node.js",
      "LangChain",
      "Elasticsearch",
      "OpenAI API",
      "Redis",
      "Docker",
    ],
    metrics: ["10M+ docs indexed", "<100ms latency", "99.9% uptime"],
    type: "Backend / AI",
    featured: true,
    github: "#",
    live: "#",
  },
  {
    id: 2,
    title: "Microservices E-Commerce Backend",
    description:
      "Event-driven microservices architecture with Kafka message broker, API Gateway, and Kubernetes orchestration. Served 50K+ daily active users.",
    tech: ["Node.js", "Kafka", "Kubernetes", "PostgreSQL", "Redis", "AWS ECS"],
    metrics: ["50K+ DAU", "12 microservices", "Zero-downtime deploys"],
    type: "Architecture / DevOps",
    featured: true,
    github: "#",
    live: "#",
  },
  {
    id: 3,
    title: "Cloud Infrastructure Automation",
    description:
      "Full IaC setup with Terraform and Ansible for multi-region AWS deployment. Includes VPC, load balancing, auto-scaling, and full monitoring stack.",
    tech: ["Terraform", "Ansible", "AWS", "Grafana", "Prometheus", "Loki"],
    metrics: [
      "3 AWS regions",
      "90% infra cost reduction",
      "Full observability",
    ],
    type: "DevOps / Cloud",
    featured: false,
    github: "#",
    live: "#",
  },
  {
    id: 4,
    title: "Real-Time Dashboard SaaS",
    description:
      "Next.js SaaS application with real-time WebSocket data, Redux Toolkit state management, and a Tailwind UI. Includes auth, billing, and multi-tenancy.",
    tech: [
      "Next.js",
      "Redux Toolkit",
      "WebSocket",
      "PostgreSQL",
      "Prisma",
      "TailwindCSS",
    ],
    metrics: ["Real-time updates", "Multi-tenant", "RBAC auth"],
    type: "Frontend / Fullstack",
    featured: false,
    github: "#",
    live: "#",
  },
];
```

---

## 🏗️ SECTIONS — DETAILED REQUIREMENTS

### 1. Navbar

- Sticky, glassmorphism background (`backdrop-filter: blur`)
- Logo: `</>` monogram in accent cyan + name
- Nav links: Home, About, Skills, Projects, Contact
- Active section highlighting via Intersection Observer
- Smooth scroll on click
- "Available for hire" blinking green dot badge on the right
- Mobile: hamburger menu with slide-in drawer (Framer Motion)
- Framer Motion: fade-down on mount, underline slide on hover

### 2. Hero Section

- Full viewport height (`100vh`)
- **Left side (60%)**:
  - Small label: `> FULL STACK ENGINEER` in monospace, accent color, blinking cursor
  - Large heading: Name with typewriter animation
  - Subheading: tagline text
  - Two CTAs: "View My Work" (filled + glowing) + "Download CV" (outlined)
  - Social links row: GitHub, LinkedIn icons
- **Right side (40%)**:
  - Abstract animated geometric shape — rotating CSS/SVG wireframe cube or orbital rings in accent color. No photos/avatars.
- **Background**: Canvas particle system — 100 floating dots connected by lines within proximity threshold
- **Scroll indicator**: Animated bouncing arrow at bottom center

### 3. About Section

- Asymmetric layout: text left, stats grid right
- 3–4 sentences about being a passionate full-stack + DevOps engineer who loves building scalable systems at the intersection of AI and infrastructure
- Stats grid (2×2):
  - `3+` Years Experience
  - `15+` Projects Shipped
  - `10M+` Records Processed
  - `99.9%` Uptime Achieved
- Each stat: large number in accent color, muted label below
- Framer Motion: slide-in from sides on scroll into view

### 4. Skills Section

- Section header: `TECH STACK` with line decoration
- Skill groups as cards in a responsive grid (`auto-fit, minmax(280px, 1fr)`)
- **Each card (GlowCard component)**:
  - Category name + icon at top
  - Colored accent bar (category color)
  - Pills/badges for each skill
  - Hover: card lifts, border glows in category color
- Framer Motion: staggered card entrance (0.1s delay each), skill pills animate in after card appears

### 5. Projects Section

- Section header: `SELECTED WORK`
- **Featured projects (first 2)**: Large cards, full-width on mobile, side-by-side on desktop
  - Project title + type badge
  - Description
  - 3 key metrics with icons
  - Tech stack badges
  - GitHub + Live Demo links
  - Large gradient number (`01`, `02`) as background decoration
- **Other projects (last 2)**: Compact horizontal cards
- Framer Motion: cards slide up with stagger

### 6. Contact Section

- Distinct background (`#0F0F1A` with dot-grid overlay)
- **Left**: "Let's build something" heading + paragraph about freelance availability + contact info rows
- **Right**: Contact form — Name, Email, Subject, Message, Submit
  - Fields: dark background, cyan focus border glow
  - Submit: full-width, gradient, glow on hover
- Framer Motion: slide-up on scroll

### 7. Footer

- Minimal: Name + tagline + social icons + "Built with React & ❤️" + year

---

## 🎬 ANIMATION SPECIFICATIONS

All scroll animations use `whileInView` with `viewport={{ once: true, margin: "-100px" }}`.

```typescript
// Section entrance
const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// Staggered children container
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// Card hover state
const cardHover = {
  y: -6,
  boxShadow: "0 0 30px rgba(0, 255, 209, 0.15)",
  borderColor: "rgba(0, 255, 209, 0.4)",
  transition: { duration: 0.25 },
};
```

**Specific animations to implement**:

- Hero: staggered text entrance, name letter-by-letter with `AnimatePresence`
- Particle system: `requestAnimationFrame` canvas loop, cancel on unmount
- Typewriter: custom hook with cursor blink
- Stats: count-up animation when scrolled into view
- Skill pills: wave entrance with stagger
- Project cards: perspective tilt on `mousemove`
- Navbar: hide on scroll down, show on scroll up (`useScroll` hook)
- Scroll progress: thin accent-colored bar at top of the page

---

## 🧱 KEY REUSABLE COMPONENTS

### `GlowCard.tsx`

Wrapper card with Framer Motion hover glow.
Props: `children`, `glowColor` (default `#00FFD1`), `className`

### `AnimatedText.tsx`

Animates text character-by-character or word-by-word.
Props: `text`, `type: 'chars' | 'words'`, `delay`, `className`

### `TechBadge.tsx`

Pill badge for tech skills.
Props: `name`, `color?`
Style: `rounded-full`, monospace font, border, subtle transparent background

### `SectionHeader.tsx`

Consistent section title treatment across all sections.
Props: `label` (small monospace tag), `title`, `align?`
Includes a decorative line/accent element.

### `ParticleCanvas.tsx`

Canvas-based particle network animation.
Props: `particleCount`, `color`, `connectionDistance`, `speed`
Must clean up `requestAnimationFrame` on component unmount.

---

## 📋 CODE QUALITY REQUIREMENTS

1. **TypeScript strict mode** — all props typed, no `any`
2. **Custom hooks** — extract all stateful logic into `hooks/` (`useTypewriter`, `useScrollAnimation`, `useParticles`, `useCountUp`)
3. **Data/content separation** — zero hardcoded strings in components; everything sourced from `portfolio.ts`
4. **Performance**:
   - Memoize with `React.memo`, `useMemo`, `useCallback` where appropriate
   - Lazy load non-hero sections with `React.lazy` + `Suspense`
   - Cancel `requestAnimationFrame` on unmount in canvas components
5. **Accessibility**:
   - Semantic HTML: `<section>`, `<article>`, `<nav>`, `<main>`
   - `aria-label` on icon-only buttons
   - Respect `prefers-reduced-motion` media query
6. **Responsive**: Mobile-first. Breakpoints: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px
7. **Clean imports**: Use `@/` absolute import alias via `tsconfig` paths

---

## 📦 DEPENDENCIES

```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.0.0",
    "react-scroll": "^1.9.0",
    "@fontsource/space-mono": "latest",
    "@fontsource/dm-sans": "latest",
    "@fontsource/fira-code": "latest"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0"
  }
}
```

---

## ✅ DELIVERABLES — Generate All Files in Full

Generate each file completely — no `...` placeholders, no TODOs. Production-ready code, commented where architecture decisions are made.

| File                        | Purpose                                              |
| --------------------------- | ---------------------------------------------------- |
| `package.json`              | Dependencies & scripts                               |
| `vite.config.ts`            | Vite config with `@/` alias                          |
| `tsconfig.json`             | TypeScript config with path aliases                  |
| `tailwind.config.ts`        | Custom theme extending the color palette above       |
| `src/styles/globals.css`    | CSS variables, dot-grid background, custom scrollbar |
| `src/types/index.ts`        | All shared TypeScript interfaces                     |
| `src/data/portfolio.ts`     | All content data                                     |
| `src/components/ui/*`       | All 5 UI primitives                                  |
| `src/components/layout/*`   | Navbar + Footer                                      |
| `src/components/sections/*` | All 6 sections                                       |
| `src/hooks/*`               | All custom hooks                                     |
| `src/App.tsx`               | Root app with lazy loading                           |

**Generation order**: `types` → `data` → `globals.css` → `ui components` → `hooks` → `sections` → `layout` → `App.tsx`

The portfolio must be immediately runnable with:

```bash
npm install && npm run dev
```

---

## 💡 PRE-FLIGHT CHECKLIST (fill before running)

- [ ] Replace `[YOUR NAME]` with your actual name
- [ ] Replace `[your@email.com]` with your email
- [ ] Replace `[username]` in GitHub and LinkedIn URLs
- [ ] Update project descriptions with your real projects
- [ ] Add your actual years of experience and project count to the About stats
