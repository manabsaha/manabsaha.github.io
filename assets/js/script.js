const EMAIL = "manabsahams@gmail.com";

const PROJECTS = [
  {
    id: "order-tracking",
    title: "Order Tracking & Invoices",
    category: "enterprise",
    categoryLabel: "Enterprise",
    kind: "Allegion",
    period: "2023–Now",
    tagline: "Ground-up replacement for enterprise order and invoice workflows.",
    stack: [".NET", "EF Core", "Angular", "SQL Server"],
    visual: "order",
    points: [
      "Replaced legacy order and invoicing screens with modular .NET + Angular.",
      "Refined data grids, filtering, and validation for accurate handling.",
      "Backed by automated unit tests and clean CI/CD releases."
    ]
  },
  {
    id: "payment-portal",
    title: "Enterprise Payment Portal",
    category: "payments",
    categoryLabel: "Payments & APIs",
    kind: "Allegion",
    period: "2023–Now",
    tagline: "Real-time ACH and credit card payments via Orbipay & CyberSource.",
    stack: ["C#", "Orbipay", "CyberSource", "Azure SQL"],
    visual: "payment",
    points: [
      "Unified ACH and credit card processing inside one self-service portal.",
      "Isolated gateway contracts with clear transaction status tracking.",
      "Added defensive validation and Application Insights tracing."
    ]
  },
  {
    id: "partner-onboarding",
    title: "Partner Onboarding & Legal",
    category: "enterprise",
    categoryLabel: "Enterprise",
    kind: "Allegion",
    period: "2023–Now",
    tagline: "Automated rebates, Power BI, DocuSign, Dropbox & SharePoint.",
    stack: [".NET", "DocuSign", "Power BI", "SharePoint"],
    visual: "onboarding",
    points: [
      "Digitalized partner legal sign-offs across DocuSign, Dropbox, and SharePoint.",
      "Automated rebate generation tied directly to onboarding state.",
      "Connected live workflow metrics to Power BI reporting."
    ]
  },
  {
    id: "b2b-apis",
    title: "B2B Integration APIs",
    category: "payments",
    categoryLabel: "Payments & APIs",
    kind: "Allegion",
    period: "2023–Now",
    tagline: "Real-time REST APIs syncing internal systems with partners.",
    stack: ["REST APIs", "Auth0", "Azure DevOps", "XUnit"],
    visual: "api",
    points: [
      "Delivered consistent REST contracts for live partner data exchange.",
      "Secured endpoints with Auth0 and structured error semantics.",
      "Protected reliability with automated XUnit + MOQ coverage."
    ]
  },
  {
    id: "case-crm-repo",
    title: "Case Mgmt & Central Repo",
    category: "enterprise",
    categoryLabel: "Enterprise",
    kind: "Allegion",
    period: "2022–2023",
    tagline: "Microsoft CRM case flows with role & region access controls.",
    stack: ["Angular", "Microsoft CRM", "RBAC", "SonarQube"],
    visual: "crm",
    points: [
      "Redesigned case-management UI synced with Microsoft CRM.",
      "Built role-based and region-based access across the central repository.",
      "Embedded MOQ, SonarQube, and Blackduck quality checks."
    ]
  },
  {
    id: "door-detection-ml",
    title: "Floor-Plan Door Detection",
    category: "ai",
    categoryLabel: "AI",
    kind: "ML POC",
    period: "2022",
    tagline: "Detects door types from blueprints with Azure AI & ML.NET.",
    stack: ["ML.NET", "Azure AI", "C#", "Storage"],
    visual: "ml",
    points: [
      "Built an automated floor-plan classification proof-of-concept.",
      "Combined Azure Cognitive Services and ML.NET inside a .NET workflow.",
      "Delivered clear accuracy evaluation for stakeholder review."
    ]
  }
];

const TOOLKIT_GROUPS = [
  {
    id: "backend",
    label: "Backend & Cloud",
    items: [
      { name: "C# & .NET (6–10)", desc: "REST APIs, microservices & upgrades" },
      { name: "EF Core", desc: "Models, migrations & SQL tuning" },
      { name: "Microsoft Azure", desc: "App Services, Functions & Insights" },
      { name: "SQL Server", desc: "Transactional schemas & indexing" },
      { name: "Clean Arch & CQRS", desc: "Domain & integration boundaries" },
      { name: "Auth0 & RBAC", desc: "Role & region-scoped access" }
    ]
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "Angular (v13–v21)", desc: "Enterprise SPAs & data grids" },
      { name: "TypeScript", desc: "Strict contracts aligned with APIs" },
      { name: "HTML · CSS · JS", desc: "Fast, accessible vanilla interfaces" },
      { name: "Jasmine", desc: "Component & form behavior specs" },
      { name: "Power BI", desc: "Embedded operational reporting" },
      { name: "Workflow UX", desc: "Payments & DocuSign sign-offs" }
    ]
  },
  {
    id: "quality",
    label: "Quality & DevOps",
    items: [
      { name: "XUnit & MOQ", desc: "Unit tests & dependency mocking" },
      { name: "SonarQube", desc: "Static analysis & coverage gates" },
      { name: "Blackduck", desc: "Open-source security scanning" },
      { name: "Azure DevOps", desc: "Automated build & release pipelines" },
      { name: "Git", desc: "Clean PRs & structured code review" },
      { name: "Agile / Scrum", desc: "Cross-functional iterative delivery" }
    ]
  },
  {
    id: "ai",
    label: "AI Workflows",
    items: [
      { name: "Claude Workflows", desc: "Faster delivery & code reviews" },
      { name: "ML.NET", desc: "In-process .NET model prototyping" },
      { name: "Azure Cognitive", desc: "Floor-plan visual recognition POC" },
      { name: "Test Scaffolding", desc: "Rapid edge-case test generation" },
      { name: "Design Review", desc: "Trade-off & failure-mode checks" },
      { name: "Human Verification", desc: "Gated by tests & static analysis" }
    ]
  }
];

const EXPERIENCE = [
  {
    role: "Specialist Software Engineer",
    period: "Aug 2023 – Present",
    expanded: true,
    highlights: [
      "Architected full replacement for <strong>order tracking &amp; invoicing</strong>.",
      "Built <strong>Payment Portal</strong> with Orbipay &amp; CyberSource (ACH / cards).",
      "Delivered <strong>onboarding app</strong> with Power BI, DocuSign, Dropbox &amp; SharePoint.",
      "Shipped <strong>B2B REST APIs</strong> for real-time partner sync.",
      "Adopted <strong>Claude AI workflows</strong> to speed delivery &amp; review.",
      "Led <strong>stack migrations</strong> across multiple production apps."
    ]
  },
  {
    role: "Graduate Engineering Trainee",
    period: "Aug 2022 – Jul 2023",
    expanded: true,
    highlights: [
      "Redesigned <strong>case management</strong> integrated with Microsoft CRM.",
      "Built <strong>central repository</strong> with role &amp; region access controls.",
      "Integrated <strong>MOQ, SonarQube &amp; Blackduck</strong> quality gates."
    ]
  },
  {
    role: "Software Engineering Intern",
    period: "Mar 2022 – May 2022",
    expanded: true,
    highlights: [
      "Built <strong>ML POC</strong> using Azure Cognitive Services &amp; ML.NET for floor-plan door detection."
    ]
  }
];

const NOTES = [
  {
    id: "payment-reliability",
    topic: "Payments",
    readTime: "3 min",
    title: "Payment Integrations That Fail Safely",
    points: [
      "Record internal transaction state before calling external gateways.",
      "Always attach deterministic idempotency references on retries.",
      "Map declined or pending states clearly for operations teams."
    ],
    takeaway: "Treat gateway timeouts as unknown outcomes until verified."
  },
  {
    id: "zero-disruption-migrations",
    topic: "Modernization",
    readTime: "3 min",
    title: "Upgrading .NET & Angular Safely",
    points: [
      "Lock baseline tests and SonarQube gates before touching dependencies.",
      "Separate framework bump commits from feature work.",
      "Adopt modern Angular APIs incrementally per module."
    ],
    takeaway: "Small reversible milestones outperform risky rewrites."
  },
  {
    id: "claude-workflows",
    topic: "AI Workflows",
    readTime: "2 min",
    title: "AI-Assisted Delivery With Claude",
    points: [
      "Share architecture boundaries and test expectations inside prompts.",
      "Accelerate refactoring plans and unit-test edge-case drafts.",
      "Keep tests, SonarQube, and human review as the final gate."
    ],
    takeaway: "Use AI to widen coverage, never to bypass verification."
  },
  {
    id: "clean-arch-balance",
    topic: "Architecture",
    readTime: "2 min",
    title: "Clean Architecture Without Ceremony",
    points: [
      "Isolate volatile gateways like payment processors and CRM APIs.",
      "Skip excessive abstraction layers on simple CRUD endpoints.",
      "Optimize files for the next engineer reading them."
    ],
    takeaway: "Match architectural weight to real business complexity."
  },
  {
    id: "rbac-regions",
    topic: "Security",
    readTime: "2 min",
    title: "Role & Region Access Controls",
    points: [
      "Treat API authorization policies as the single source of truth.",
      "Scope queries by both role claims and region identifiers.",
      "Mirror permissions in Angular solely for cleaner navigation."
    ],
    takeaway: "Enforce boundaries in the API first, UI second."
  },
  {
    id: "quality-gates",
    topic: "Quality",
    readTime: "2 min",
    title: "Quality Gates Teams Actually Trust",
    points: [
      "Focus SonarQube rules cleanly on newly changed code.",
      "Run Blackduck dependency checks automatically in CI/CD.",
      "Keep unit test suites fast enough to run every PR."
    ],
    takeaway: "Low-noise gates turn automation into engineering habit."
  }
];

/* Minimal Monochrome SVG Visuals (1 subtle highlight tone) */
function getProjectVisual(type) {
  switch (type) {
    case "order":
      return `
        <svg viewBox="0 0 360 202" aria-hidden="true">
          <rect x="44" y="34" width="272" height="134" rx="8" fill="#101010" stroke="#2c2c2c"/>
          <rect x="62" y="54" width="84" height="9" rx="2" fill="#fafafa"/>
          <rect x="260" y="54" width="38" height="9" rx="2" fill="#262626"/>
          <line x1="62" y1="78" x2="298" y2="78" stroke="#1f1f1f"/>
          <rect x="62" y="94" width="126" height="7" rx="2" fill="#3f3f46"/>
          <rect x="262" y="94" width="36" height="7" rx="2" fill="#fafafa" class="svg-bar-grow"/>
          <rect x="62" y="116" width="96" height="7" rx="2" fill="#2d2d2d"/>
          <rect x="262" y="116" width="36" height="7" rx="2" fill="#5eead4" class="svg-bar-grow" style="animation-delay:0.4s"/>
          <rect x="62" y="138" width="142" height="7" rx="2" fill="#3f3f46"/>
          <rect x="262" y="138" width="36" height="7" rx="2" fill="#a1a1aa" class="svg-bar-grow" style="animation-delay:0.8s"/>
        </svg>`;
    case "payment":
      return `
        <svg viewBox="0 0 360 202" aria-hidden="true">
          <rect x="30" y="72" width="82" height="58" rx="7" fill="#101010" stroke="#52525b"/>
          <rect x="42" y="88" width="24" height="14" rx="2" fill="#fafafa"/>
          <rect x="42" y="112" width="54" height="5" rx="2" fill="#2e2e2e"/>
          <path d="M112 101 L156 101" stroke="#5eead4" stroke-width="1.5" class="svg-dash-flow"/>
          <circle cx="180" cy="101" r="24" fill="#101010" stroke="#fafafa" stroke-width="1.5"/>
          <text x="180" y="105" text-anchor="middle" fill="#fafafa" font-family="IBM Plex Mono, monospace" font-size="10">API</text>
          <path d="M204 91 L248 64" stroke="#a1a1aa" stroke-width="1.4" class="svg-dash-flow"/>
          <path d="M204 111 L248 138" stroke="#a1a1aa" stroke-width="1.4" class="svg-dash-flow" style="animation-delay:0.5s"/>
          <rect x="248" y="42" width="82" height="44" rx="6" fill="#101010" stroke="#3f3f46"/>
          <text x="289" y="68" text-anchor="middle" fill="#fafafa" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="600">Orbipay</text>
          <rect x="248" y="116" width="82" height="44" rx="6" fill="#101010" stroke="#3f3f46"/>
          <text x="289" y="142" text-anchor="middle" fill="#d4d4d8" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600">CyberSource</text>
        </svg>`;
    case "onboarding":
      return `
        <svg viewBox="0 0 360 202" aria-hidden="true">
          <circle cx="180" cy="101" r="62" fill="none" stroke="#262626" stroke-dasharray="3 6"/>
          <circle cx="180" cy="101" r="26" fill="#101010" stroke="#fafafa" stroke-width="1.4"/>
          <text x="180" y="105" text-anchor="middle" fill="#fafafa" font-family="IBM Plex Mono, monospace" font-size="9">FLOW</text>
          <g class="spin-slow" style="transform-origin:180px 101px">
            <circle cx="180" cy="39" r="10" fill="#0d0d0d" stroke="#fafafa" stroke-width="1.6"/>
            <circle cx="242" cy="101" r="10" fill="#0d0d0d" stroke="#5eead4" stroke-width="1.6"/>
            <circle cx="180" cy="163" r="10" fill="#0d0d0d" stroke="#71717a" stroke-width="1.6"/>
            <circle cx="118" cy="101" r="10" fill="#0d0d0d" stroke="#a1a1aa" stroke-width="1.6"/>
          </g>
        </svg>`;
    case "api":
      return `
        <svg viewBox="0 0 360 202" aria-hidden="true">
          <rect x="36" y="54" width="64" height="94" rx="7" fill="#101010" stroke="#3f3f46"/>
          <rect x="48" y="74" width="40" height="5" rx="2" fill="#fafafa"/>
          <rect x="48" y="90" width="30" height="5" rx="2" fill="#2e2e2e"/>
          <rect x="48" y="106" width="34" height="5" rx="2" fill="#2e2e2e"/>
          <rect x="260" y="54" width="64" height="94" rx="7" fill="#101010" stroke="#3f3f46"/>
          <rect x="272" y="74" width="40" height="5" rx="2" fill="#5eead4"/>
          <rect x="272" y="90" width="32" height="5" rx="2" fill="#2e2e2e"/>
          <rect x="272" y="106" width="26" height="5" rx="2" fill="#2e2e2e"/>
          <path d="M100 84 Q180 38 260 84" fill="none" stroke="#fafafa" stroke-width="1.4" class="svg-dash-flow"/>
          <path d="M260 118 Q180 164 100 118" fill="none" stroke="#5eead4" stroke-width="1.4" class="svg-dash-flow" style="animation-delay:0.7s"/>
          <rect x="148" y="84" width="64" height="34" rx="6" fill="#0d0d0d" stroke="#52525b"/>
          <text x="180" y="105" text-anchor="middle" fill="#fafafa" font-family="IBM Plex Mono, monospace" font-size="10">REST</text>
        </svg>`;
    case "crm":
      return `
        <svg viewBox="0 0 360 202" aria-hidden="true">
          <rect x="86" y="34" width="188" height="134" rx="8" fill="#101010" stroke="#2c2c2c"/>
          <rect x="108" y="54" width="144" height="24" rx="4" fill="#161616" stroke="#52525b"/>
          <text x="180" y="70" text-anchor="middle" fill="#d4d4d8" font-family="IBM Plex Mono, monospace" font-size="9">AUTH0 · RBAC</text>
          <rect x="108" y="90" width="66" height="58" rx="5" fill="#141414" stroke="#fafafa"/>
          <text x="141" y="123" text-anchor="middle" fill="#fafafa" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600">Cases</text>
          <rect x="186" y="90" width="66" height="58" rx="5" fill="#141414" stroke="#3f3f46"/>
          <text x="219" y="123" text-anchor="middle" fill="#d4d4d8" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600">MS CRM</text>
          <line x1="174" y1="119" x2="186" y2="119" stroke="#fafafa" stroke-width="1.5" class="svg-dash-flow"/>
        </svg>`;
    default:
      return `
        <svg viewBox="0 0 360 202" aria-hidden="true">
          <rect x="80" y="36" width="200" height="130" rx="6" fill="#101010" stroke="#2c2c2c"/>
          <path d="M110 138 L110 64 L250 64 L250 138 Z" fill="none" stroke="#3f3f46" stroke-width="1.4"/>
          <path d="M150 138 L150 100 A36 36 0 0 1 186 138" fill="rgba(196,181,253,0.16)" stroke="#c4b5fd" stroke-width="1.6"/>
          <rect x="196" y="76" width="38" height="38" fill="rgba(255,255,255,0.04)" stroke="#52525b" stroke-dasharray="3 3"/>
          <g class="svg-scan-line">
            <line x1="88" y1="48" x2="272" y2="48" stroke="#fafafa" stroke-width="1.6" stroke-opacity="0.8"/>
          </g>
        </svg>`;
  }
}

/* State */
const state = {
  activeFilter: "all",
  activeToolkitTab: "backend",
  inquiryMode: "role",
  activeProjectId: null,
  activeNoteId: null,
  lastFocusedElement: null
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function copyText(value, successMessage) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    showToast(successMessage);
  } catch {
    showToast(`Copy manually: ${value}`);
  }
}

/* Calm Monochrome Particle Field */
function setupHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  const hero = document.getElementById("hero-section");
  if (!canvas || !hero || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: -9999, y: -9999 };
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.offsetWidth;
    height = hero.offsetHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(34, Math.max(16, Math.floor(width / 40)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: 1.4 + Math.random() * 1.4
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const distM = Math.hypot(dxm, dym);
      if (distM < 120 && distM > 0) {
        p.x += (dxm / distM) * 0.9;
        p.y += (dym / distM) * 0.9;
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = "#ffffff";
          ctx.globalAlpha = (1 - dist / 130) * 0.14;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "#e4e4e7";
      ctx.globalAlpha = 0.45;
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(step);
  }

  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  hero.addEventListener("pointerleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener("resize", resize);
  resize();
  step();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      step();
    }
  });
}

/* Sliding Active Filter Indicator */
function updateFilterSlider() {
  const container = document.getElementById("project-filters");
  const slider = document.getElementById("filter-slider");
  const activeBtn = container?.querySelector(".filter-btn.is-active");
  if (!container || !slider || !activeBtn) return;

  const containerRect = container.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  slider.style.width = `${btnRect.width}px`;
  slider.style.height = `${btnRect.height}px`;
  slider.style.transform = `translate(${btnRect.left - containerRect.left - 3}px, ${btnRect.top - containerRect.top - 3}px)`;
}

/* Render Projects */
function getFilteredProjects() {
  if (state.activeFilter === "all") return PROJECTS;
  return PROJECTS.filter((p) => p.category === state.activeFilter);
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const count = document.getElementById("project-count");
  if (!grid || !count) return;

  const list = getFilteredProjects();
  count.textContent = `${list.length} / ${PROJECTS.length}`;

  grid.innerHTML = list
    .map(
      (project, i) => `
    <button
      type="button"
      class="project-card stagger-item"
      style="--stagger-delay: ${i * 45}ms;"
      data-project-id="${escapeHtml(project.id)}"
    >
      <div class="project-visual-stage">${getProjectVisual(project.visual)}</div>
      <div class="project-card-body">
        <p class="project-card-meta">${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.period)}</p>
        <h3 class="project-card-title">${escapeHtml(project.title)}</h3>
        <p class="project-card-tagline">${escapeHtml(project.tagline)}</p>
        <div class="project-card-footer">
          <span class="project-stack-line">${escapeHtml(project.stack.slice(0, 3).join(" · "))}</span>
          <span class="project-arrow" aria-hidden="true">→</span>
        </div>
      </div>
    </button>
  `
    )
    .join("");

  observeStaggerItems(grid);
}

/* Render Toolkit */
function renderToolkit() {
  const tabsEl = document.getElementById("toolkit-tabs");
  const panelEl = document.getElementById("toolkit-panel");
  if (!tabsEl || !panelEl) return;

  tabsEl.innerHTML = TOOLKIT_GROUPS.map((group) => {
    const selected = group.id === state.activeToolkitTab;
    return `
      <button
        type="button"
        class="tab-btn"
        role="tab"
        id="tab-${escapeHtml(group.id)}"
        aria-controls="toolkit-panel"
        aria-selected="${selected ? "true" : "false"}"
        data-toolkit-tab="${escapeHtml(group.id)}"
      >
        ${escapeHtml(group.label)}
      </button>
    `;
  }).join("");

  const activeGroup = TOOLKIT_GROUPS.find((g) => g.id === state.activeToolkitTab) || TOOLKIT_GROUPS[0];
  panelEl.setAttribute("aria-labelledby", `tab-${activeGroup.id}`);
  panelEl.innerHTML = `
    <div class="toolkit-grid">
      ${activeGroup.items
        .map(
          (item) => `
        <article class="toolkit-card">
          <h3 class="toolkit-name">${escapeHtml(item.name)}</h3>
          <p class="toolkit-desc">${escapeHtml(item.desc)}</p>
        </article>
      `
        )
        .join("")}
    </div>
  `;
}

/* Render Experience */
function renderExperience() {
  const listEl = document.getElementById("experience-list");
  if (!listEl) return;

  listEl.innerHTML = EXPERIENCE.map((role, index) => {
    const detailsId = `role-details-${index}`;
    return `
      <div class="role-item">
        <button
          type="button"
          class="role-toggle"
          aria-expanded="${role.expanded ? "true" : "false"}"
          aria-controls="${detailsId}"
          data-role-index="${index}"
        >
          <div>
            <h4 class="role-title">${escapeHtml(role.role)}</h4>
            <span class="role-period">${escapeHtml(role.period)}</span>
          </div>
          <span class="role-chevron" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </span>
        </button>
        <div class="role-details" id="${detailsId}" ${role.expanded ? "" : "hidden"}>
          <ul class="clean-list">
            ${role.highlights.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }).join("");
}

/* Render Minimal Editorial Notes List */
function renderNotes() {
  const listEl = document.getElementById("notes-grid");
  if (!listEl) return;

  listEl.innerHTML = NOTES.map(
    (note) => `
    <button type="button" class="note-row" data-note-id="${escapeHtml(note.id)}">
      <span class="note-row-title">${escapeHtml(note.title)}</span>
      <span class="note-row-meta">${escapeHtml(note.topic)} · ${escapeHtml(note.readTime)}</span>
      <span class="note-row-arrow" aria-hidden="true">→</span>
    </button>
  `
  ).join("");
}

/* Modals */
function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const modal = document.getElementById("project-modal");
  const meta = document.getElementById("project-modal-meta");
  const body = document.getElementById("project-modal-body");
  if (!project || !modal || !meta || !body) return;

  if (!state.activeProjectId) state.lastFocusedElement = document.activeElement;
  state.activeProjectId = project.id;

  meta.textContent = `${project.categoryLabel} · ${project.kind} · ${project.period}`;
  body.innerHTML = `
    <h3 class="modal-title" id="project-modal-title">${escapeHtml(project.title)}</h3>
    <p class="modal-lead">${escapeHtml(project.tagline)}</p>
    <div class="modal-diagram">${getProjectVisual(project.visual)}</div>
    <div class="modal-section">
      <h4>Highlights</h4>
      <ul class="clean-list">
        ${project.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
      </ul>
    </div>
    <div class="modal-section">
      <h4>Stack</h4>
      <p class="modal-stack-line">${escapeHtml(project.stack.join(" · "))}</p>
    </div>
  `;

  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close")?.focus();
}

function openNoteModal(noteId) {
  const note = NOTES.find((n) => n.id === noteId);
  const modal = document.getElementById("note-modal");
  const meta = document.getElementById("note-modal-meta");
  const body = document.getElementById("note-modal-body");
  if (!note || !modal || !meta || !body) return;

  if (!state.activeNoteId) state.lastFocusedElement = document.activeElement;
  state.activeNoteId = note.id;

  meta.textContent = `${note.topic} · ${note.readTime} read`;
  body.innerHTML = `
    <h3 class="modal-title" id="note-modal-title">${escapeHtml(note.title)}</h3>
    <div class="modal-section">
      <ul class="clean-list">
        ${note.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
      </ul>
    </div>
    <div class="modal-takeaway">
      <p class="modal-takeaway-label">Takeaway</p>
      <p>${escapeHtml(note.takeaway)}</p>
    </div>
  `;

  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close")?.focus();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (modalId === "project-modal") state.activeProjectId = null;
  if (modalId === "note-modal") state.activeNoteId = null;
  document.body.classList.remove("modal-open");
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
    state.lastFocusedElement = null;
  }
}

function stepProject(delta) {
  if (!state.activeProjectId) return;
  const list = getFilteredProjects();
  const idx = list.findIndex((p) => p.id === state.activeProjectId);
  const pool = idx >= 0 ? list : PROJECTS;
  const cur = idx >= 0 ? idx : PROJECTS.findIndex((p) => p.id === state.activeProjectId);
  openProjectModal(pool[(cur + delta + pool.length) % pool.length].id);
}

function stepNote(delta) {
  if (!state.activeNoteId) return;
  const cur = NOTES.findIndex((n) => n.id === state.activeNoteId);
  openNoteModal(NOTES[(cur + delta + NOTES.length) % NOTES.length].id);
}

/* Motion & Scroll Effects */
function setupScrollEffects() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const railLine = document.getElementById("timeline-draw-line");
  const railWrap = document.querySelector(".timeline-rail-wrap");

  if (railLine) {
    railLine.setAttribute("stroke-dasharray", "400");
    railLine.setAttribute("stroke-dashoffset", prefersReducedMotion ? "0" : "400");
  }

  let ticking = false;
  function updateOnScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / maxScroll))})`;
    }

    if (railLine && railWrap && !prefersReducedMotion) {
      const rect = railWrap.getBoundingClientRect();
      const viewH = window.innerHeight;
      const ratio = Math.min(1, Math.max(0, (viewH * 0.78 - rect.top) / Math.max(1, rect.height)));
      railLine.setAttribute("stroke-dashoffset", String(400 * (1 - ratio)));
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();
}

function observeStaggerItems(root = document) {
  const items = root.querySelectorAll(".stagger-item");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

function setupSectionReveals() {
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function setupCountUpMetrics() {
  const nodes = document.querySelectorAll("[data-count-to]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.countTo);
        const suffix = el.dataset.countSuffix || "";
        const duration = 750;
        const start = performance.now();

        function tick(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  nodes.forEach((n) => observer.observe(n));
}

function interpolateHex(from, to, t) {
  const c1 = [parseInt(from.slice(1, 3), 16), parseInt(from.slice(3, 5), 16), parseInt(from.slice(5, 7), 16)];
  const c2 = [parseInt(to.slice(1, 3), 16), parseInt(to.slice(3, 5), 16), parseInt(to.slice(5, 7), 16)];
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

function setupHeroTypewriter() {
  const hero = document.getElementById("hero-section");
  const title = document.getElementById("hero-title");
  if (!title || prefersReducedMotion) return;

  const plainTarget = title.querySelector(".typewriter-plain");
  const accentTarget = title.querySelector(".typewriter-accent");
  const cursor = title.querySelector(".typing-cursor");
  if (!plainTarget || !accentTarget || !cursor) return;

  const plainText = "Turning complex ideas into ";
  const accentText = "reliable software.";
  const accentMax = Math.max(1, accentText.length - 1);
  const total = plainText.length + accentText.length;

  let timerId = null;

  function resetHero() {
    clearTimeout(timerId);
    timerId = null;
    plainTarget.textContent = "";
    accentTarget.textContent = "";
    title.classList.add("is-typing-ready");
    cursor.classList.remove("is-typing");
  }

  function startHeroTyping() {
    resetHero();
    cursor.classList.add("is-typing");
    let idx = 0;

    function tick() {
      if (idx < plainText.length) {
        plainTarget.textContent += plainText[idx];
      } else if (idx < total) {
        const aIdx = idx - plainText.length;
        const ratio = aIdx / accentMax;
        const span = document.createElement("span");
        span.textContent = accentText[aIdx];
        span.style.color =
          ratio < 0.5
            ? interpolateHex("#c4b5fd", "#7dd3fc", ratio * 2)
            : interpolateHex("#7dd3fc", "#5eead4", (ratio - 0.5) * 2);
        accentTarget.appendChild(span);
      }

      idx++;
      if (idx < total) {
        const prevChar = idx <= plainText.length ? plainText[idx - 1] : accentText[idx - plainText.length - 1];
        const delay = prevChar === " " ? 42 : 34 + Math.random() * 18;
        timerId = setTimeout(tick, delay);
      } else {
        timerId = null;
        cursor.classList.remove("is-typing");
      }
    }

    timerId = setTimeout(tick, 140);
  }

  resetHero();

  if (!hero || !("IntersectionObserver" in window)) {
    startHeroTyping();
    return;
  }

  let hasEntered = false;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!hasEntered) {
            hasEntered = true;
            startHeroTyping();
          }
        } else {
          hasEntered = false;
          resetHero();
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(hero);
}

function setupHeroSpotlight() {
  const hero = document.getElementById("hero-section");
  const spotlight = document.getElementById("hero-spotlight");
  if (hero && spotlight && !prefersReducedMotion) {
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      spotlight.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      spotlight.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  }
}

function setupScrollSpy() {
  const sections = ["work", "toolkit", "experience", "notes", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === entry.target.id));
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((s) => observer.observe(s));
}

/* Contact Helpers */
function setInquiryMode(mode) {
  state.inquiryMode = mode;
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  const scopeField = document.getElementById("scope-field");
  if (scopeField) scopeField.hidden = mode !== "consulting";
}

function validateContactForm() {
  const name = document.getElementById("sender-name")?.value.trim() || "";
  const email = document.getElementById("sender-email")?.value.trim() || "";
  const msg = document.getElementById("sender-message")?.value.trim() || "";

  const nameError = document.getElementById("error-name");
  const emailError = document.getElementById("error-email");
  const msgError = document.getElementById("error-message");
  if (nameError) nameError.textContent = "";
  if (emailError) emailError.textContent = "";
  if (msgError) msgError.textContent = "";

  let ok = true;
  if (name.length < 2) {
    if (nameError) nameError.textContent = "Enter your name.";
    ok = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (emailError) emailError.textContent = "Enter a valid email.";
    ok = false;
  }
  if (msg.length < 10) {
    if (msgError) msgError.textContent = "Add a brief message.";
    ok = false;
  }
  return ok;
}

function buildInquirySummary() {
  const name = document.getElementById("sender-name")?.value.trim() || "";
  const email = document.getElementById("sender-email")?.value.trim() || "";
  const msg = document.getElementById("sender-message")?.value.trim() || "";
  const scope = document.getElementById("project-scope")?.value || "";
  const subject =
    state.inquiryMode === "consulting" ? `Consulting: ${scope} — ${name}` : `Role Inquiry — ${name}`;
  const body = `Hi Manab,\n\n${msg}\n\nFrom: ${name} (${email})`;
  return { subject, body };
}

/* Bind Events */
function bindEvents() {
  document.getElementById("project-filters")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-filter]");
    if (!btn) return;
    state.activeFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((el) => {
      const active = el.dataset.filter === state.activeFilter;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", active ? "true" : "false");
    });
    updateFilterSlider();
    renderProjects();
  });

  window.addEventListener("resize", updateFilterSlider);

  document.getElementById("projects-grid")?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-project-id]");
    if (card) openProjectModal(card.dataset.projectId);
  });

  document.getElementById("toolkit-tabs")?.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-toolkit-tab]");
    if (!tab) return;
    state.activeToolkitTab = tab.dataset.toolkitTab;
    renderToolkit();
    document.getElementById(`tab-${state.activeToolkitTab}`)?.focus();
  });

  document.getElementById("experience-list")?.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-role-index]");
    if (!toggle) return;
    const details = document.getElementById(`role-details-${toggle.dataset.roleIndex}`);
    if (!details) return;
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", open ? "false" : "true");
    details.hidden = open;
  });

  document.getElementById("notes-grid")?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-note-id]");
    if (card) openNoteModal(card.dataset.noteId);
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  ["project-modal", "note-modal"].forEach((id) => {
    const modal = document.getElementById(id);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(id);
    });
  });

  document.getElementById("project-prev-btn")?.addEventListener("click", () => stepProject(-1));
  document.getElementById("project-next-btn")?.addEventListener("click", () => stepProject(1));
  document.getElementById("note-prev-btn")?.addEventListener("click", () => stepNote(-1));
  document.getElementById("note-next-btn")?.addEventListener("click", () => stepNote(1));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (state.activeProjectId) closeModal("project-modal");
      else if (state.activeNoteId) closeModal("note-modal");
    }
  });

  const workCollapseBtn = document.getElementById("work-collapse-btn");
  const workBody = document.getElementById("work-body");
  const setWorkCollapsed = (collapsed) => {
    if (!workCollapseBtn || !workBody) return;
    workBody.classList.toggle("is-collapsed", collapsed);
    workBody.inert = collapsed;
    workCollapseBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    const label = workCollapseBtn.querySelector(".collapse-btn-label");
    if (label) label.textContent = collapsed ? "Expand" : "Minimize";
    try {
      localStorage.setItem("workCollapsed", collapsed ? "1" : "0");
    } catch {}
    if (!collapsed) requestAnimationFrame(updateFilterSlider);
  };
  let workStartsCollapsed = false;
  try {
    workStartsCollapsed = localStorage.getItem("workCollapsed") === "1";
  } catch {}
  setWorkCollapsed(workStartsCollapsed);
  workCollapseBtn?.addEventListener("click", () => {
    setWorkCollapsed(workCollapseBtn.getAttribute("aria-expanded") === "true");
  });
  document.querySelectorAll('a[href="#work"]').forEach((link) => {
    link.addEventListener("click", () => setWorkCollapsed(false));
  });

  const avatarDialog = document.getElementById("avatar-dialog");
  document.getElementById("avatar-btn")?.addEventListener("click", () => avatarDialog?.showModal());
  document.getElementById("avatar-dialog-close")?.addEventListener("click", () => avatarDialog?.close());
  avatarDialog?.addEventListener("click", (e) => {
    if (e.target === avatarDialog) avatarDialog.close();
  });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  menuBtn?.addEventListener("click", () => {
    if (!mobileNav) return;
    const willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    menuBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("hero-copy-email")?.addEventListener("click", () => copyText(EMAIL, "Email copied"));
  document.getElementById("copy-email-btn")?.addEventListener("click", () => copyText(EMAIL, "Email copied"));

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setInquiryMode(btn.dataset.mode));
  });

  document.getElementById("contact-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.getElementById("form-status");
    if (!validateContactForm()) {
      if (status) status.hidden = true;
      return;
    }
    const { subject, body } = buildInquirySummary();
    const a = document.createElement("a");
    a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (status) {
      status.textContent = "Draft prepared — or click Copy Brief.";
      status.hidden = false;
    }
    showToast("Email draft ready");
  });

  document.getElementById("copy-brief-btn")?.addEventListener("click", () => {
    if (!validateContactForm()) return;
    const { subject, body } = buildInquirySummary();
    copyText(`${subject}\n\n${body}`, "Brief copied");
  });
}

function init() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderProjects();
  renderToolkit();
  renderExperience();
  renderNotes();
  bindEvents();
  setupHeroTypewriter();
  setupHeroCanvas();
  setupHeroSpotlight();
  setupSectionReveals();
  setupScrollEffects();
  setupCountUpMetrics();
  setupScrollSpy();

  requestAnimationFrame(updateFilterSlider);
  document.fonts?.ready?.then(updateFilterSlider);
}

init();
