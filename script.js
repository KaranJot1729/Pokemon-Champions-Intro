// Official Champions-style interactions: Reduced Motion toggle, dropdown, tabs, squad simulator,
// era filters, Regulation M-D explorer, scroll animations, and VGC Quiz.

// 1. Reduced Motion Toggle (matching official Champions top utility bar)
const motionToggle = document.getElementById("motion-toggle");
if (motionToggle) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    document.body.classList.add("is-reduced-motion");
    motionToggle.setAttribute("aria-pressed", "true");
  }

  motionToggle.addEventListener("click", () => {
    const isReduced = document.body.classList.toggle("is-reduced-motion");
    motionToggle.setAttribute("aria-pressed", String(isReduced));
  });
}

// 2. Mobile Menu & Community/More Dropdown
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const primaryNav = document.getElementById("primary-nav");
const dropdownBtn = document.getElementById("quick-links-btn");
const dropdownMenu = document.getElementById("quick-links-menu");

if (mobileMenuBtn && primaryNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

if (dropdownBtn && dropdownMenu) {
  dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = dropdownMenu.hasAttribute("hidden");
    if (isHidden) {
      dropdownMenu.removeAttribute("hidden");
      dropdownBtn.classList.add("is-open");
      dropdownBtn.setAttribute("aria-expanded", "true");
    } else {
      dropdownMenu.setAttribute("hidden", "");
      dropdownBtn.classList.remove("is-open");
      dropdownBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("click", () => {
    dropdownMenu.setAttribute("hidden", "");
    dropdownBtn.classList.remove("is-open");
    dropdownBtn.setAttribute("aria-expanded", "false");
  });
}

// 3. Scroll Progress & Active Link Highlight
const progressBar = document.getElementById("scroll-progress-bar");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".primary-nav > a");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

  let currentId = "";
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 150) currentId = sec.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active-link", link.getAttribute("href") === `#${currentId}`);
  });
});

// 4. Scroll Reveal Observer
const revealNodes = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

// 5. Learn VGC Tabs (+ quick-jump support from dropdown)
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function activateTab(tabKey) {
  tabButtons.forEach((b) => {
    const match = b.dataset.tab === tabKey;
    b.classList.toggle("active", match);
    b.setAttribute("aria-selected", String(match));
  });
  tabPanels.forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabKey}`);
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => activateTab(btn.dataset.tab));
});

document.querySelectorAll("[data-jump-tab]").forEach((link) => {
  link.addEventListener("click", () => activateTab(link.dataset.jumpTab));
});

// 6. Interactive Bring 6, Pick 4 Squad Practice
const rosterCards = document.querySelectorAll(".roster-card");
const simCounter = document.getElementById("sim-counter");
const simFeedback = document.getElementById("sim-feedback");
const simReset = document.getElementById("sim-reset");
let selectedSquad = [];

function updateSimulator() {
  if (simCounter) simCounter.textContent = `${selectedSquad.length} / 4 Selected`;
  if (!simFeedback) return;

  if (selectedSquad.length === 0) {
    simFeedback.textContent = "Select 4 squad roles above to preview your Lead pair and Back pair.";
    return;
  }
  if (selectedSquad.length < 4) {
    simFeedback.textContent = `Selected: ${selectedSquad.map((s) => s.name).join(", ")}. Pick ${
      4 - selectedSquad.length
    } more.`;
    return;
  }

  const leads = `${selectedSquad[0].name} + ${selectedSquad[1].name}`;
  const back = `${selectedSquad[2].name} + ${selectedSquad[3].name}`;
  const hasSpeed = selectedSquad.some((s) => s.role === "speed" || s.role === "trickroom");
  const advice = hasSpeed
    ? "Strong structure: you have Speed Control to manage turn order in 4v4 Doubles."
    : "Tip: try including Tailwind or Trick Room so your squad controls turn order.";

  simFeedback.innerHTML = `<strong>Leads:</strong> ${leads} &nbsp;|&nbsp; <strong>Back:</strong> ${back}<br>${advice}`;
}

rosterCards.forEach((card) => {
  card.addEventListener("click", () => {
    const name = card.dataset.name;
    const role = card.dataset.role;
    const idx = selectedSquad.findIndex((i) => i.name === name);

    if (idx !== -1) {
      selectedSquad.splice(idx, 1);
      card.classList.remove("selected");
    } else if (selectedSquad.length < 4) {
      selectedSquad.push({ name, role });
      card.classList.add("selected");
    }
    updateSimulator();
  });
});

if (simReset) {
  simReset.addEventListener("click", () => {
    selectedSquad = [];
    rosterCards.forEach((c) => c.classList.remove("selected"));
    updateSimulator();
  });
}

// 7. VGC History Era Filter
const eraButtons = document.querySelectorAll("[data-era-filter]");
const historyCards = document.querySelectorAll("#vgc-timeline .history-card");

eraButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const era = btn.dataset.eraFilter;
    eraButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    historyCards.forEach((card) => {
      const visible = era === "all" || card.dataset.era === era;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

// 8. Regulation M-D & Mechanics Explorer
const mechData = {
  "reg-md": {
    badge: "CURRENT RULESET",
    title: "Regulation M-D (December 2026 – March 2027)",
    desc: "Competitive play in Pokémon Champions progresses through rolling M-series regulations (M-A, M-B, M-C, and now Regulation M-D). Matches run as Level 50 Double Battles using Bring 6, Pick 4, anchored by Mega Evolution rosters.",
    bullets: [
      "Format: Level 50 Double Battles (Bring 6, Pick 4)",
      "Schedule: Runs December 2026 through March 2027",
      "Focus: Mega Evolution-centered competitive pool"
    ]
  },
  mega: {
    badge: "ACTIVE MECHANIC",
    title: "Mega Evolution (80+ Mega Forms)",
    desc: "Mega Evolution is the centerpiece of M-series competition, featuring 80+ Mega Evolutions—including newer additions like Mega Garchomp Z, Mega Heatran, and Mega Tatsugiri (with its signature ability Premium Grade).",
    bullets: [
      "Requirement: Pokémon must hold its matching Mega Stone",
      "Limit: Mega Evolve once per battle per team",
      "Updates: Returning and new Megas feature updated abilities and stats"
    ]
  },
  omni: {
    badge: "SIGNATURE GEAR",
    title: "The Omni Ring (Omni-Band)",
    desc: "The Omni Ring is the signature wrist-worn device in Pokémon Champions, serving as the unified successor to the Mega Ring, Z-Ring, and Dynamax Band. Official Regulation Sets govern which mechanic is active each season.",
    bullets: [
      "Role: Unifies generational battle mechanics conceptually",
      "Regulation Control: Current M-series rules activate Mega Evolution",
      "Balance: Prevents unchecked gimmick stacking in ranked play"
    ]
  },
  tera: {
    badge: "FORMAT STATUS",
    title: "Terastallization Legality",
    desc: "Early reveal trailers teased Mega Charizard X facing off against a Terastallized Dondozo. However, Terastallization is currently shelved and inactive in standard Pokémon Champions competitive regulations.",
    bullets: [
      "Status in Reg M-D: Not active in standard ranked rules",
      "Reason: Combining Tera and Megas requires separate balancing",
      "Current Anchor: Mega Evolution leads official play"
    ]
  }
};

const mechBtns = document.querySelectorAll(".mech-btn");
const mechBadge = document.getElementById("mech-badge");
const mechTitle = document.getElementById("mech-title");
const mechDesc = document.getElementById("mech-desc");
const mechBullets = document.getElementById("mech-bullets");

mechBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const info = mechData[btn.dataset.mech];
    if (!info) return;

    mechBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    if (mechBadge) mechBadge.textContent = info.badge;
    if (mechTitle) mechTitle.textContent = info.title;
    if (mechDesc) mechDesc.textContent = info.desc;
    if (mechBullets) mechBullets.innerHTML = info.bullets.map((b) => `<li>${b}</li>`).join("");
  });
});

// 9. Interactive Knowledge Quiz
const quizQuestions = [
  {
    q: "In official VGC matches, how many Pokémon do you register vs. bring into battle?",
    options: [
      "Register 6, pick 4 for battle",
      "Register 6, use all 6 in Single Battles",
      "Register 4, pick 2 for battle"
    ],
    answer: 0,
    explain: "VGC uses Bring 6, Pick 4 Double Battles—2 Leads and 2 in the back."
  },
  {
    q: "Where and when was the first official Pokémon Video Game World Championships held?",
    options: ["London in 2014", "San Diego in 2009", "Yokohama in 2023"],
    answer: 1,
    explain: "Official VGC launched in 2009 with Worlds in San Diego, California (won by Kazuyuki Tsuji)."
  },
  {
    q: "Which current Regulation Set runs in Pokémon Champions from December 2026 to March 2027?",
    options: ["Regulation G", "Regulation M-D", "Series 12"],
    answer: 1,
    explain: "Pokémon Champions moved through M-A, M-B, and M-C into Regulation M-D (Dec 2026 – Mar 2027)."
  },
  {
    q: "How many times can a team Mega Evolve per battle in Pokémon Champions?",
    options: [
      "Once per battle per team",
      "Up to 4 times per battle",
      "Every turn without a Mega Stone"
    ],
    answer: 0,
    explain: "A team can Mega Evolve once per battle, provided the Pokémon holds its Mega Stone."
  },
  {
    q: "Is Terastallization active in current standard Pokémon Champions competitive regulations?",
    options: [
      "Yes, alongside Dynamax in every match",
      "No—it was teased in trailers, but is currently inactive in standard regulations",
      "Only in 6v6 Single Battles"
    ],
    answer: 1,
    explain: "Terastallization appeared in early trailers, but current standard Champions regulations focus on Mega Evolution."
  }
];

let quizIndex = 0;
let score = 0;

const quizProgress = document.getElementById("quiz-progress");
const quizScore = document.getElementById("quiz-score");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNext = document.getElementById("quiz-next");
const quizRestart = document.getElementById("quiz-restart");

function renderQuestion() {
  const item = quizQuestions[quizIndex];
  if (!item || !quizQuestion || !quizOptions) return;

  if (quizProgress) quizProgress.textContent = `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  if (quizScore) quizScore.textContent = `Score: ${score}`;
  quizQuestion.textContent = item.q;
  if (quizFeedback) quizFeedback.textContent = "";
  if (quizNext) quizNext.hidden = true;
  if (quizRestart) quizRestart.hidden = true;

  quizOptions.innerHTML = "";
  item.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt";
    btn.textContent = optText;
    btn.addEventListener("click", () => handleAnswer(idx));
    quizOptions.appendChild(btn);
  });
}

function handleAnswer(selectedIdx) {
  const item = quizQuestions[quizIndex];
  const buttons = quizOptions.querySelectorAll(".quiz-opt");
  buttons.forEach((b, idx) => {
    b.disabled = true;
    if (idx === item.answer) b.classList.add("correct");
    if (idx === selectedIdx && idx !== item.answer) b.classList.add("wrong");
  });

  if (selectedIdx === item.answer) {
    score += 1;
    if (quizScore) quizScore.textContent = `Score: ${score}`;
    if (quizFeedback) quizFeedback.textContent = `Correct! ${item.explain}`;
  } else if (quizFeedback) {
    quizFeedback.textContent = `Not quite. ${item.explain}`;
  }

  if (quizIndex < quizQuestions.length - 1) {
    if (quizNext) quizNext.hidden = false;
  } else {
    if (quizFeedback) quizFeedback.textContent += ` Final Score: ${score} / ${quizQuestions.length}.`;
    if (quizRestart) quizRestart.hidden = false;
  }
}

if (quizNext) {
  quizNext.addEventListener("click", () => {
    quizIndex += 1;
    renderQuestion();
  });
}

if (quizRestart) {
  quizRestart.addEventListener("click", () => {
    quizIndex = 0;
    score = 0;
    renderQuestion();
  });
}

renderQuestion();