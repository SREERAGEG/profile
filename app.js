/**
 * Sreerag EG — Precision Telemetry Portfolio Interactions
 * Pure Vanilla ES6 module, zero external runtime dependencies.
 */

const ARCHITECTURE_LAYERS = [
  {
    code: 'LAYER 01 // INGRESS & VALIDATION BOUNDARY',
    title: 'FastAPI Ingestion Gateway',
    sla: '100+ Daily Runs · 1x ECS API Node',
    summary:
      'High-concurrency ASGI ingress validating inbound claim, enrollment, and retrieval payloads via strict Pydantic schemas before non-blocking queue dispatch.',
    tradeoffs: [
      'Dispatches HTTP 202 jobs asynchronously rather than holding open API connections during multi-minute insurance portal sessions.',
      'Dynamically routes 100+ daily runs across 4 dedicated Celery/SQS queues by workflow type and priority.'
    ],
    resilience: [
      'Enforces typed PHI data maskers and middleware logging filters at the service boundary—guaranteeing zero PHI exposure in logs.',
      'Isolates API ingress from browser memory spikes using OAuth 2.0 / JWT guards and least-privilege IAM roles.'
    ],
    stack: ['Python 3.12', 'FastAPI', 'Pydantic', 'Uvicorn (ASGI)', 'HIPAA PHI Masker', 'OAuth 2.0 / JWT']
  },
  {
    code: 'LAYER 02 // DISTRIBUTED MESSAGE BROKER',
    title: 'AWS SQS & Priority Queues',
    sla: '4 Celery/SQS Queues + DLQ',
    summary:
      'Decouples bursty claim ingestion from external portal execution speed with segmented priority queues, dead-letter isolation, and Redis-coordinated state.',
    tradeoffs: [
      'Separated workloads into 4 specialized Celery/SQS queues instead of one monolithic queue to prevent long claim submissions from starving fast OTP/status jobs.',
      'Paired AWS SQS durability with Redis distributed locks and caching for low-latency task coordination.'
    ],
    resilience: [
      'Idempotent consumers prevent duplicate claim submissions across retries; exponential backoff handles transient portal outages.',
      'Centralized Typed Error Registry classifies retryable vs terminal failures for clean DLQ routing—cutting maintenance overhead by 30%.'
    ],
    stack: ['AWS SQS', 'Celery', 'Redis Locks & Cache', 'Dead-Letter Queues (DLQ)', 'Typed Error Registry']
  },
  {
    code: 'LAYER 03 // ELASTIC CONTAINER EXECUTION',
    title: 'AWS ECS Docker Fleet',
    sla: '3x Queue Workers + 1x API · +40% Throughput',
    summary:
      'Containerized AWS ECS cluster scaling independent worker pools that sustain 500+ automated weekly transactions with deterministic telemetry.',
    tradeoffs: [
      'Allocated 3 isolated queue worker containers alongside 1 dedicated API container so headless Chromium spikes never degrade API latency.',
      'Standardized containerized environments with Docker to eliminate local-vs-cloud browser and driver drift.'
    ],
    resilience: [
      'Automated GitHub Actions CI/CD pipelines run pytest suites and linting quality gates prior to every ECS deployment.',
      'Full CloudWatch logging & telemetry paired with least-privilege AWS IAM task roles and VPC isolation.'
    ],
    stack: ['AWS ECS (Fargate/EC2)', 'Docker', 'CloudWatch Telemetry', 'IAM Least-Privilege', 'GitHub Actions', 'Pytest']
  },
  {
    code: 'LAYER 04 // ORCHESTRATION & VALIDATION CORE',
    title: 'Playwright Engine + Pandas Validator',
    sla: '233 Modules · 8 OOP Workflow Classes',
    summary:
      'Extensible OOP browser automation core executing 8 standardized workflow patterns, unattended 2FA resolution, and canonical JSON reconciliation.',
    tradeoffs: [
      'Modeled 8 core workflow classes (enrollment, claim submission, retrieval, payment fetch, consent, waitlist, FAP verification) across 233 modules to eliminate per-script duplication.',
      'Replaced fragile OCR-on-PDF scraping with schema-driven JSON extraction and a canonical ClaimRecord envelope—cutting billing discrepancies by 25%.'
    ],
    resilience: [
      'Portal-agnostic automated email-OTP layer (watermark freshness + consume-once semantics) clears Okta 2FA barriers without human intervention.',
      'Pandas reconciliation pipelines sync structured outputs back via message queues, saving 80+ manual hours monthly.'
    ],
    stack: ['Python Playwright', 'Pandas', 'JSON Schema', 'Email-OTP 2FA Layer', 'AWS S3', 'Canonical ClaimRecord']
  },
  {
    code: 'LAYER 05 // EXTERNAL INTEGRATION BOUNDARY',
    title: 'US Healthcare Portals',
    sla: '40+ Payer & Manufacturer Portals',
    summary:
      'Heterogeneous, stateful insurance and copay portals automated reliably with self-healing selectors and LLM-accelerated module onboarding.',
    tradeoffs: [
      'Built 2,100+ lines of autonomous Python LLM agent tooling (AST parsing, queue registration, API routing) converting recorded portal runs into framework modules—collapsing onboarding from 3 days to under 4 hours.',
      'Chose Python Playwright with explicit wait determinism over legacy Selenium WebDriver to slash UI flakiness.'
    ],
    resilience: [
      'Self-healing DOM selector strategies and automated pagination adapters sustain 18+ high-traffic data integrations reliably.',
      'Strict outbound/inbound boundary validation keeps external portal handling compliant with HIPAA security controls.'
    ],
    stack: ['40+ Live Portals', 'Self-Healing Selectors', 'LLM AST Code-Gen', 'Pydantic Validation', 'HIPAA Controls']
  }
];

function initScrollReveal() {
  document.documentElement.classList.add('js-enabled');
  const targets = Array.from(document.querySelectorAll('.reveal'));
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealElement = (el) => {
    if (el.classList.contains('is-visible')) return;
    const delay = Number(el.dataset.delay || 0);
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`;
    }
    el.classList.add('is-visible');
  };

  const revealInOrAboveViewport = () => {
    targets.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 40) {
        revealElement(el);
      }
    });
  };

  // Immediately reveal elements already within or above initial viewport
  revealInOrAboveViewport();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 40) {
          revealElement(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
  );

  targets.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      observer.observe(el);
    }
  });

  window.addEventListener('scroll', revealInOrAboveViewport, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealInOrAboveViewport, 120));
}

function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    drawer.classList.toggle('hidden', !isOpen);
    iconOpen?.classList.toggle('hidden', isOpen);
    iconClose?.classList.toggle('hidden', !isOpen);
  };

  toggleBtn.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!expanded);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function initArchitectureExplorer() {
  const nodes = Array.from(document.querySelectorAll('.arch-node'));
  const connectors = Array.from(document.querySelectorAll('.arch-connector'));
  const prevBtn = document.getElementById('arch-prev-btn');
  const nextBtn = document.getElementById('arch-next-btn');
  const counterEl = document.getElementById('arch-step-counter');

  const panelEl = document.getElementById('arch-inspector-panel');
  const codeEl = document.getElementById('inspector-layer-code');
  const titleEl = document.getElementById('inspector-title');
  const slaEl = document.getElementById('inspector-sla');
  const summaryEl = document.getElementById('inspector-summary');
  const tradeoffsEl = document.getElementById('inspector-tradeoffs');
  const resilienceEl = document.getElementById('inspector-resilience');
  const stackEl = document.getElementById('inspector-stack');

  if (!nodes.length || !panelEl) return;

  let activeIndex = 0;

  const renderBullets = (listEl, items) => {
    if (!listEl) return;
    listEl.innerHTML = '';
    items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      listEl.appendChild(li);
    });
  };

  const renderStack = (containerEl, tags) => {
    if (!containerEl) return;
    containerEl.innerHTML = '';
    tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tag;
      containerEl.appendChild(span);
    });
  };

  const selectLayer = (index, { focusNode = false } = {}) => {
    const boundedIndex = ((index % ARCHITECTURE_LAYERS.length) + ARCHITECTURE_LAYERS.length) % ARCHITECTURE_LAYERS.length;
    activeIndex = boundedIndex;
    const layer = ARCHITECTURE_LAYERS[boundedIndex];

    nodes.forEach((node, idx) => {
      const isSelected = idx === boundedIndex;
      const isAlongPath = idx <= boundedIndex;
      node.classList.toggle('is-active', isSelected);
      node.classList.toggle('is-path', isAlongPath);
      node.setAttribute('aria-selected', String(isSelected));
    });

    connectors.forEach((conn, idx) => {
      conn.classList.toggle('is-active', idx < boundedIndex);
    });

    if (counterEl) {
      counterEl.textContent = `0${boundedIndex + 1} / 0${ARCHITECTURE_LAYERS.length}`;
    }

    panelEl.setAttribute('aria-labelledby', `arch-tab-${boundedIndex}`);
    if (codeEl) codeEl.textContent = layer.code;
    if (titleEl) titleEl.textContent = layer.title;
    if (slaEl) slaEl.textContent = layer.sla;
    if (summaryEl) summaryEl.textContent = layer.summary;
    renderBullets(tradeoffsEl, layer.tradeoffs);
    renderBullets(resilienceEl, layer.resilience);
    renderStack(stackEl, layer.stack);

    if (focusNode) {
      nodes[boundedIndex].focus();
    }
  };

  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  nodes.forEach((node, idx) => {
    node.addEventListener('click', () => selectLayer(idx));
    if (supportsHover) {
      node.addEventListener('mouseenter', () => selectLayer(idx));
    }
    node.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        selectLayer(idx + 1, { focusNode: true });
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        selectLayer(idx - 1, { focusNode: true });
      } else if (event.key === 'Home') {
        event.preventDefault();
        selectLayer(0, { focusNode: true });
      } else if (event.key === 'End') {
        event.preventDefault();
        selectLayer(ARCHITECTURE_LAYERS.length - 1, { focusNode: true });
      }
    });
  });

  prevBtn?.addEventListener('click', () => selectLayer(activeIndex - 1));
  nextBtn?.addEventListener('click', () => selectLayer(activeIndex + 1));

  selectLayer(0);
}

function initCopyEmail() {
  const buttons = Array.from(document.querySelectorAll('.copy-email-btn'));
  const toast = document.getElementById('toast-banner');
  const toastMsg = document.getElementById('toast-message');
  if (!buttons.length) return;

  let toastTimer = null;

  const showToast = (message) => {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } finally {
      document.body.removeChild(textarea);
    }
    return ok;
  };

  buttons.forEach((btn) => {
    const labelEl = btn.querySelector('.copy-email-label');
    const defaultLabel = labelEl ? labelEl.textContent : '';

    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'sreerageg@gmail.com';
      try {
        await copyText(email);
        if (labelEl) {
          labelEl.textContent = 'Copied!';
          btn.classList.add('is-copied');
          setTimeout(() => {
            labelEl.textContent = defaultLabel;
            btn.classList.remove('is-copied');
          }, 2000);
        }
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });
}

function initActiveNavSpy() {
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', matches);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target?.id) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initMobileDrawer();
  initArchitectureExplorer();
  initCopyEmail();
  initActiveNavSpy();
});
