// Dynamic animations, scroll progress, Omni Ring/Reg M-D switcher, VGC era timeline,
// Bring 6 Pick 4 simulator, and 5-question VGC Quiz.

// 1. Reduced Motion Toggle
const motionToggle = document.getElementById("motion-toggle");
if (motionToggle) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    document.body.classList.add("is-reduced-motion");
    motionToggle.setAttribute("aria-pressed", "true");
  }

  motionToggle.addEventListener("click", () => {
    const reduced = document.body.classList.toggle("is-reduced-motion");
    motionToggle.setAttribute("aria-pressed", String(reduced));
  });
}

// 2. Mobile Nav Toggle
const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Scroll Progress & Active Section Highlight
const progressBar = document.getElementById("scroll-progress-bar");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".primary-nav a");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }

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
  revealNodes.forEach((el) => observer.observe(el));
} else {
  revealNodes.forEach((el) => el.classList.add("is-visible"));
}

// 5. Cross-Platform Arena & Regulation M-D Interactive Topics
const arenaTopics = {
  reg: {
    title: "Regulation M-D (December 2026 – March 2027)",
    body: "Follows rolling M-series rulesets (M-A, M-B, M-C, and M-D). Runs Level 50 Double Battles (Bring 6, Pick 4) across Ranked, Casual, and Private Battles on Nintendo Switch, Switch 2, iOS, and Android."
  },
  mega: {
    title: "Mega Evolution (80+ Mega Forms)",
    body: "Anchors the current M-series competitive pool, featuring 80+ Mega Evolutions including Mega Garchomp Z, Mega Heatran, and Mega Tatsugiri (with its signature ability Premium Grade). Hold a Mega Stone; Mega Evolve once per battle per team."
  },
  omni: {
    title: "The Omni Ring (Omni-Band)",
    body: "Signature wrist-worn device in Pokémon Champions that conceptually unifies generational mechanics (Mega Ring, Z-Ring, Dynamax Band). Official Regulation Sets dictate which mechanic is active each competitive season."
  },
  tera: {
    title: "Terastallization Status",
    body: "Early promotional trailers teased Mega Charizard X facing a Terastallized Dondozo. However, Terastallization is currently shelved and not active in standard Pokémon Champions competitive regulations."
  },
  home: {
    title: "Pokémon HOME & Matchmaking Modes",
    body: "Link Pokémon HOME to bring compatible partners from Scarlet & Violet and Pokémon GO into Ranked Battles (global ladder), Casual Battles, or custom Private Battles in Single & Double formats."
  },
  origin: {
    title: "How Pokémon Champions Was Born",
    body: "Born to fill a 20-year standalone console battle gap after Pokémon Battle Revolution (2006). Developed by The Pokémon Works (The Pokémon Company + ILCA joint studio formed March 2024) and planned by Game Freak; revealed Feb 27, 2025."
  }
};

const topicTabs = document.querySelectorAll(".dark-pill-tab");
const topicTitle = document.getElementById("topic-title");
const topicBody = document.getElementById("topic-body");

topicTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const info = arenaTopics[tab.dataset.topic];
    if (!info) return;

    topicTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    if (topicTitle) topicTitle.textContent = info.title;
    if (topicBody) topicBody.textContent = info.body;
  });
});

// 6. VGC History Era Switcher
const eraContent = {
  "2008-2013": [
    {
      kicker: "ERA 01 • 2008–2010",
      title: "Dawn of the Official VGC Circuit",
      body: "Following the 2008 Video Game Showdown (Diamond & Pearl), official VGC launched in 2009 at San Diego (Platinum), crowning Kazuyuki Tsuji as the first World Champion. In 2010 (HeartGold & SoulSilver), Restricted Legends like Kyogre, Groudon, and Rayquaza shaped weather-driven doubles."
    }
  ],
  "2014-2019": [
    {
      kicker: "ERA 02 • 2014–2017",
      title: "Mega Evolution, Primals & Level 50 Scaling",
      body: "Pokémon X & Y (2014) brought VGC into 3D and debuted Mega Evolution—highlighted by Se Jun Park's iconic Pachirisu Worlds win. ORAS (2016) saw Primal Groudon, Primal Kyogre, and Mega Rayquaza, while Sun & Moon (2017) introduced Z-Moves and standardized auto-leveling of all Pokémon to Level 50."
    }
  ],
  "2020-2025": [
    {
      kicker: "ERA 03 • 2020–2025",
      title: "Switch Era: Dynamax & Terastallization",
      body: "Sword & Shield (2020–2022) introduced 3-turn Dynamax, the online Players Cup, and Series 12's return to London Worlds. Scarlet & Violet (2023–2025) revolutionized VGC with Terastallization and Open Team Sheets across Yokohama (2023) and Honolulu (2024, Regulation G)."
    }
  ],
  "2026+": [
    {
      kicker: "ERA 04 • 2026+",
      title: "San Francisco Worlds & Pokémon Champions",
      body: "The 2026 World Championships arrive in San Francisco (Moscone Center & Chase Center) as competitive battling transitions onto Pokémon Champions—launching on Switch (Apr 8, 2026) and mobile (Jun 17, 2026) under Mega-anchored Regulation M-D."
    }
  ]
};

const eraButtons = document.querySelectorAll(".era-btn");
const eraCardsContainer = document.getElementById("era-cards");

eraButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const items = eraContent[btn.dataset.era];
    if (!items || !eraCardsContainer) return;

    eraButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    eraCardsContainer.innerHTML = items
      .map(
        (item) => `
        <article class="era-detail-card">
          <span class="era-kicker">${item.kicker}</span>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>`
      )
      .join("");
  });
});

// 7. Interactive Lab Tabs (Bring 6 Pick 4 Simulator + Quiz)
const labTabs = document.querySelectorAll(".lab-tab");
const labPanels = document.querySelectorAll(".lab-panel");

labTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.lab;
    labTabs.forEach((t) => t.classList.remove("active"));
    labPanels.forEach((p) => p.classList.remove("active"));

    tab.classList.add("active");
    const panel = document.getElementById(`lab-${target}`);
    if (panel) panel.classList.add("active");
  });
});

// 8. Bring 6, Pick 4 Practice Simulator
const rosterCards = document.querySelectorAll(".roster-card");
const simCounter = document.getElementById("sim-counter");
const simFeedback = document.getElementById("sim-feedback");
const simReset = document.getElementById("sim-reset");
let selectedSquad = [];

function updateSimUI() {
  if (simCounter) simCounter.textContent = `${selectedSquad.length} / 4 Selected`;
  if (!simFeedback) return;

  if (selectedSquad.length === 0) {
    simFeedback.textContent =
      "Pick 4 roles above to see your Lead pair, Back pair, and tactical check.";
    return;
  }
  if (selectedSquad.length < 4) {
    simFeedback.textContent = `Picked: ${selectedSquad.map((s) => s.name).join(", ")}. Select ${
      4 - selectedSquad.length
    } more.`;
    return;
  }

  const leads = `${selectedSquad[0].name} + ${selectedSquad[1].name}`;
  const back = `${selectedSquad[2].name} + ${selectedSquad[3].name}`;
  const hasSpeed = selectedSquad.some((s) => s.role === "speed" || s.role === "trickroom");
  const tip = hasSpeed
    ? "Balanced pick: you have Speed Control to manage turn order in 4v4 Doubles."
    : "Tip: consider adding Tailwind or Trick Room so your squad controls turn order.";

  simFeedback.innerHTML = `<strong>Leads:</strong> ${leads} &nbsp;|&nbsp; <strong>Back:</strong> ${back}<br>${tip}`;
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
    updateSimUI();
  });
});

if (simReset) {
  simReset.addEventListener("click", () => {
    selectedSquad = [];
    rosterCards.forEach((c) => c.classList.remove("selected"));
    updateSimUI();
  });
}

// 9. Interactive 5-Question VGC Quiz
const quizData = [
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
    explain: "Official VGC launched in 2009 at San Diego, California (won by Kazuyuki Tsuji)."
  },
  {
    q: "Which Regulation Set runs in Pokémon Champions from December 2026 to March 2027?",
    options: ["Regulation G", "Regulation M-D", "Series 12"],
    answer: 1,
    explain: "Pokémon Champions moved through M-A, M-B, and M-C into Regulation M-D."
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
    explain: "Terastallization appeared in early trailers, but current standard Champions regulations center on Mega Evolution."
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

function renderQuiz() {
  const item = quizData[quizIndex];
  if (!item || !quizQuestion || !quizOptions) return;

  if (quizProgress) quizProgress.textContent = `Question ${quizIndex + 1} of ${quizData.length}`;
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
    btn.addEventListener("click", () => handleQuizAnswer(idx));
    quizOptions.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIdx) {
  const item = quizData[quizIndex];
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

  if (quizIndex < quizData.length - 1) {
    if (quizNext) quizNext.hidden = false;
  } else {
    if (quizFeedback) quizFeedback.textContent += ` Final Score: ${score} / ${quizData.length}.`;
    if (quizRestart) quizRestart.hidden = false;
  }
}

if (quizNext) {
  quizNext.addEventListener("click", () => {
    quizIndex += 1;
    renderQuiz();
  });
}

if (quizRestart) {
  quizRestart.addEventListener("click", () => {
    quizIndex = 0;
    score = 0;
    renderQuiz();
  });
}

renderQuiz();