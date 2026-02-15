/* =========================================
   PhantomLayer — Animations + Nav + Google Dorks
========================================= */

const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

async function typeLines(el, lines, opts = {}) {
  const speed = opts.speed ?? 22;
  const lineDelay = opts.lineDelay ?? 420;
  const prefix = opts.prefix ?? "";
  if (!el) return;

  if (prefersReducedMotion) {
    el.textContent = lines.map(l => prefix + l).join("\n");
    return;
  }

  el.textContent = "";
  for (let i = 0; i < lines.length; i++) {
    const line = prefix + lines[i];
    await typeText(el, line + (i < lines.length - 1 ? "\n" : ""), speed);
    await wait(lineDelay);
  }
}

function typeText(el, text, speed) {
  return new Promise(resolve => {
    let i = 0;
    const tick = () => {
      el.textContent += text.charAt(i);
      i++;
      if (i < text.length) setTimeout(tick, speed);
      else resolve();
    };
    tick();
  });
}

function wait(ms){ return new Promise(r => setTimeout(r, ms)); }

function safe(fn){
  try { fn(); } catch (err) {
    console.error("PhantomLayer script error:", err);
  }
}

function normalize(s){
  return (s || "").replace(/\s+/g, " ").trim();
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  safe(() => {
    const toggle = document.querySelector(".nav__toggle");
    const links = document.getElementById("navLinks");

    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const isOpen = document.body.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      links.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
          if (document.body.classList.contains("nav-open")) {
            document.body.classList.remove("nav-open");
            toggle.setAttribute("aria-expanded", "false");
          }
        });
      });

      document.addEventListener("click", (e) => {
        if (!document.body.classList.contains("nav-open")) return;
        const insideNav = e.target.closest ? e.target.closest(".nav") : null;
        if (!insideNav) {
          document.body.classList.remove("nav-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
  });

  // Landing terminal
  safe(() => {
    const terminalOutput = document.getElementById("terminalOutput");
    if (terminalOutput) {
      typeLines(terminalOutput, [
        "Accessing layer...",
        "Scanning identity...",
        "Welcome to PhantomLayer"
      ], { prefix: "> ", speed: 18, lineDelay: 380 });
    }
  });

  // Manifesto (with IntersectionObserver fallback)
  safe(() => {
    const manifestoOutput = document.getElementById("manifestoOutput");
    if (!manifestoOutput) return;

    const manifestoLines = [
      "We are not criminals.",
      "We are not heroes.",
      "We are the exposure.",
      "Systems lie.",
      "Security is illusion.",
      "Trust is exploitable.",
      "We break silence.",
      "We reveal weakness.",
      "We vanish before panic.",
      "— Ghaith Riabi, Founder · Layer 7 · PhantomLayer"
    ];

    const start = () => typeLines(manifestoOutput, manifestoLines, { speed: 16, lineDelay: 320 });

    if (prefersReducedMotion) {
      start();
      return;
    }

    const section = document.getElementById("manifesto");
    const hasIO = typeof window.IntersectionObserver !== "undefined";
    if (!hasIO || !section) {
      start();
      return;
    }

    const io = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) {
        start();
        io.disconnect();
      }
    }, { threshold: 0.25 });

    io.observe(section);
  });

  // Smooth anchor scroll
  safe(() => {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", id);
      });
    });
  });

  // Archive "Read More" -> Google Dorks (sources)
  safe(() => {
    const dorks = {
      vulnerability: {
        sites: [
          "site:nvd.nist.gov",
          "site:cve.mitre.org",
          "site:github.com/advisories",
          "site:security.snyk.io",
          "site:msrc.microsoft.com",
          "site:googleprojectzero.blogspot.com",
          "site:packetstormsecurity.com"
        ],
        extras: [
          "CVE",
          "advisory",
          "proof of concept",
          "patch",
          "mitigation"
        ]
      },
      tool: {
        sites: [
          "site:github.com",
          "site:gitlab.com",
          "site:pypi.org",
          "site:npmjs.com",
          "site:crates.io",
          "site:docker.com",
          "site:readthedocs.io"
        ],
        extras: [
          "documentation",
          "usage",
          "install",
          "release",
          "security"
        ]
      }
    };

    document.querySelectorAll(".card").forEach(card => {
      const link = card.querySelector(".card__link");
      if (!link) return;

      const useGoogle = link.getAttribute("data-google") === "true";
      if (!useGoogle) return;

      const href = normalize(link.getAttribute("href"));

      // If a real URL is provided, still open safely in new tab
      if (href && href !== "#") {
        if (/^https?:\/\//i.test(href)) {
          link.setAttribute("target", "_blank");
          link.setAttribute("rel", "noopener noreferrer");
        }
        return;
      }

      const type = (card.dataset.type || "").toLowerCase();
      const title = normalize(card.querySelector(".card__title")?.textContent) || "PhantomLayer";
      const tag = normalize(card.querySelector(".tag")?.textContent);

      // Optional explicit query per-link
      const queryOverride = normalize(link.getAttribute("data-query"));
      if (queryOverride) {
        link.setAttribute("href", `https://www.google.com/search?q=${encodeURIComponent(queryOverride)}`);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        return;
      }

      const profile = dorks[type] || {
        sites: ["site:github.com", "site:nvd.nist.gov", "site:cve.mitre.org"],
        extras: ["advisory", "documentation"]
      };

      const sitesPart = `(${profile.sites.join(" OR ")})`;
      const extrasPart = `(${profile.extras.join(" OR ")})`;
      const tagHint = tag ? `(${tag})` : "";

      const query = `${title} ${tagHint} ${extrasPart} ${sitesPart}`.replace(/\s+/g, " ").trim();

      link.setAttribute("href", `https://www.google.com/search?q=${encodeURIComponent(query)}`);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
  });
});
