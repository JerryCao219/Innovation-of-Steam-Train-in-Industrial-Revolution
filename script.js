const scenes = [
  {
    year: "1804–1825",
    kicker: "From stationary power to motion",
    title: "The First Steam Railways",
    summary: "Steam power moved from mines and factories onto rails. The earliest locomotives were experimental machines designed mainly to move heavy industrial loads.",
    tags: ["Industry", "Coal", "Technology"],
    impact: "Coal and heavy goods could be moved more reliably. Most people, however, still depended on roads, canals, and horse-drawn transport.",
    shift: "Engineers and mine owners began to see steam power as mobile rather than fixed in one building.",
    state: "Early railways were short, experimental, and closely tied to coal mines and industrial transport.",
    innovation: "High-pressure steam power was adapted to a moving locomotive, offering an alternative to stationary engines and horse haulage.",
    movement: "The experiment begins"
  },
  {
    year: "1825–1830",
    kicker: "From industrial route to public service",
    title: "Railways Become Public",
    summary: "The Stockton & Darlington and Liverpool & Manchester railways demonstrated that steam railways could carry passengers and goods for the wider public.",
    tags: ["Mobility", "Employment", "Investment"],
    impact: "Journeys became faster and new jobs appeared. Investors, engineers, workers, and passengers encountered different opportunities and risks.",
    shift: "People started to treat rail travel as a public service rather than only a tool for moving coal.",
    state: "Passenger and goods services expanded, but rail travel remained new, unfamiliar, and sometimes frightening.",
    innovation: "Purpose-built public railways combined locomotives, stations, ticketing, and regular passenger services in ways earlier wagonways had not.",
    movement: "Passengers come aboard"
  },
  {
    year: "1830s",
    kicker: "Speed, scale, and society",
    title: "A Faster Kind of Life",
    summary: "As routes and services multiplied, railways began to change how quickly people, products, and information could move across England.",
    tags: ["Trade", "Mail", "Leisure", "Class"],
    impact: "Trade, mail, newspapers, commuting, and leisure travel accelerated. Fares and separate carriage classes shaped who could benefit and in what comfort.",
    shift: "Travellers began planning journeys around timetables and expecting greater speed, regularity, and reach.",
    state: "Networks grew and railway companies competed for passengers, freight, and investment, while access remained unequal.",
    innovation: "Improved locomotives, tracks, signalling, and carriage design allowed heavier loads, faster journeys, and more regular services than horse-drawn transport.",
    movement: "The network gathers speed"
  },
  {
    year: "1840s–1850s",
    kicker: "A network and its costs",
    title: "Progress Meets Resistance",
    summary: "Rapid expansion made railways a national force, but it also exposed safety failures, financial speculation, class divisions, and damage to existing communities.",
    tags: ["Safety", "Regulation", "Housing", "Finance"],
    impact: "Cheaper travel and faster food distribution widened opportunities. Accidents, speculation, and displacement revealed that progress also produced unequal costs.",
    shift: "The public increasingly demanded affordable fares, safer travel, and government action instead of leaving every decision to private companies.",
    state: "Railways became a national system, while construction and operation could be disruptive, dangerous, and financially unstable.",
    innovation: "Stronger infrastructure, developing standards, accident investigation, and parliamentary regulation responded to problems that earlier systems had not solved.",
    movement: "Society demands answers"
  },
  {
    year: "1860s–1870",
    kicker: "Railways enter everyday life",
    title: "A Nation Reorganised",
    summary: "By this stage, railways were no longer simply a novelty. They were reshaping where people lived, how they worked, and how towns and regions connected.",
    tags: ["Urban Growth", "Commuting", "Work", "Daily Life"],
    impact: "People could live, work, shop, and socialise across greater distances. Railway towns grew, while class and regional inequalities persisted.",
    shift: "Commuting, day trips, and timetable-based routines became normal for growing numbers of people.",
    state: "Towns, suburbs, industries, and labour markets increasingly developed around railway connections, but not everyone shared the benefits equally.",
    innovation: "More reliable engines, connected routes, organised timetables, and cheap-workmen's services made rail travel more practical than earlier fragmented routes.",
    movement: "The final station approaches"
  },
  {
    year: "Impact Summary",
    kicker: "The journey's end",
    title: "Innovation Moved More Than Trains",
    summary: "Steam railways transformed England by shrinking journey times and expanding trade, work, and mobility. Yet their benefits were uneven: passengers, investors, workers, and displaced residents experienced the same innovation in very different ways.",
    tags: ["Change Over Time", "Different Perspectives", "Historical Significance"],
    impact: "The deepest impact was not speed alone but the reorganisation of everyday life. Its opportunities and costs were unevenly shared.",
    shift: "People moved from viewing railways as a dangerous novelty to depending on them for work, leisure, goods, and communication.",
    state: "By 1870, railways were an established transport system rather than an experiment, although earlier inequalities and risks had not disappeared.",
    innovation: "The lasting innovation was a connected and increasingly regulated network, not simply one locomotive or one inventor.",
    movement: "Destination reached"
  }
];

const SUBMISSION_BLANK = true;

function getSceneForDisplay(index) {
  const scene = scenes[index];
  if (!SUBMISSION_BLANK) return scene;
  return {
    ...scene,
    year: "",
    kicker: "",
    title: "",
    summary: "",
    impact: "",
    shift: "",
    state: "",
    innovation: "",
    movement: ""
  };
}

const partContent = {
  impact: { title: "Impact", icon: "01", tooltip: scene => scene.impact },
  state: { title: "Shift in Behavior & Current Environment for People", icon: "02", tooltip: scene => `${scene.shift} ${scene.state}` },
  innovation: { title: "Innovation Compared with Before", icon: "03", tooltip: scene => scene.innovation }
};

const hero = document.getElementById("hero");
const journey = document.getElementById("journey");
const startButton = document.getElementById("startButton");
const departureTrain = document.getElementById("departureTrain");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const sceneDots = document.getElementById("sceneDots");
const trainWindow = document.querySelector(".train-window");
const trainParts = [...document.querySelectorAll(".train-part")];
const tooltip = document.getElementById("trainTooltip");
const panelTitle = document.getElementById("panelTitle");
const panelText = document.getElementById("panelText");
const panelIcon = document.getElementById("panelIcon");
const sourcesDialog = document.getElementById("sourcesDialog");

let currentScene = 0;
let selectedPart = null;
let journeyStarted = false;

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  })[character]);
}

function createSceneDots() {
  scenes.forEach((scene, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "scene-dot";
    button.setAttribute("aria-label", `Go to ${scene.year}: ${scene.title}`);
    button.addEventListener("click", () => goToScene(index));
    sceneDots.appendChild(button);
  });
}

function renderScene(animate = false) {
  const scene = getSceneForDisplay(currentScene);
  const isFinal = currentScene === scenes.length - 1;

  document.getElementById("sceneYear").textContent = scene.year;
  document.getElementById("sceneKicker").textContent = scene.kicker;
  document.getElementById("sceneTitle").textContent = scene.title;
  document.getElementById("sceneSummary").textContent = scene.summary;
  document.getElementById("sceneCounter").textContent = `${String(currentScene + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
  document.getElementById("progressBar").style.width = `${(currentScene / (scenes.length - 1)) * 100}%`;
  document.getElementById("movementLabel").textContent = scene.movement;
  document.getElementById("finalImpacts").hidden = !isFinal;
  document.getElementById("arrivalNote").hidden = !isFinal;

  [...sceneDots.children].forEach((dot, index) => {
    dot.classList.toggle("is-active", index === currentScene);
    dot.setAttribute("aria-current", index === currentScene ? "step" : "false");
  });

  previousButton.disabled = currentScene === 0;
  nextButton.textContent = isFinal ? "↻ Restart journey" : currentScene === scenes.length - 2 ? "Arrive at summary →" : "Next departure →";

  if (window.innerWidth > 600) {
    trainWindow.style.transform = `translateX(${currentScene * 1.35}%)`;
  }

  if (animate) {
    trainWindow.classList.remove("is-advancing");
    void trainWindow.offsetWidth;
    trainWindow.classList.add("is-advancing");
    window.setTimeout(() => trainWindow.classList.remove("is-advancing"), 850);
  }

  selectedPart = null;
  trainParts.forEach(part => {
    part.classList.remove("is-selected");
    part.setAttribute("aria-pressed", "false");
  });
  resetPanel();
}

function goToScene(index) {
  const nextIndex = Math.max(0, Math.min(index, scenes.length - 1));
  if (nextIndex === currentScene) return;
  currentScene = nextIndex;
  renderScene(true);
}

function startJourney() {
  if (journeyStarted) return;
  journeyStarted = true;
  departureTrain.classList.add("is-moving");
  hero.classList.add("is-leaving");
  const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 80 : 1150;

  window.setTimeout(() => {
    hero.hidden = true;
    journey.hidden = false;
    document.body.classList.add("journey-active");
    renderScene();
    window.scrollTo(0, 0);
    document.getElementById("sceneTitle").focus({ preventScroll: true });
  }, delay);
}

function resetPanel() {
  panelIcon.textContent = "↗";
  panelTitle.textContent = "Explore the train";
  panelText.innerHTML = "<p>Hover over or select a train section.</p><p class=\"panel-guide\"><strong>Tail:</strong> Impact<br><strong>Body:</strong> Shift in behavior + current environment for people<br><strong>Head:</strong> Innovation compared with before</p>";
}

function showPart(partName, pin = false) {
  const scene = getSceneForDisplay(currentScene);
  const content = partContent[partName];
  panelIcon.textContent = content.icon;
  panelTitle.textContent = content.title;

  if (partName === "state") {
    panelText.innerHTML = `<div class="state-section"><h4>Shift in behavior</h4><p>${escapeHtml(scene.shift)}</p></div><div class="state-section"><h4>Current environment for people</h4><p>${escapeHtml(scene.state)}</p></div>`;
  } else {
    panelText.innerHTML = `<p>${escapeHtml(content.tooltip(scene))}</p>`;
  }

  if (pin) {
    selectedPart = partName;
    trainParts.forEach(part => {
      const isSelected = part.dataset.part === partName;
      part.classList.toggle("is-selected", isSelected);
      part.setAttribute("aria-pressed", String(isSelected));
    });
  }
}

function positionTooltip(event) {
  const padding = 16;
  const rect = tooltip.getBoundingClientRect();
  let left = event.clientX + 18;
  let top = event.clientY + 18;
  if (left + rect.width > window.innerWidth - padding) left = event.clientX - rect.width - 18;
  if (top + rect.height > window.innerHeight - padding) top = event.clientY - rect.height - 18;
  tooltip.style.left = `${Math.max(padding, left)}px`;
  tooltip.style.top = `${Math.max(padding, top)}px`;
}

function showTooltip(partName, event) {
  const content = partContent[partName];
  tooltip.innerHTML = `<strong>${escapeHtml(content.title)}</strong>${escapeHtml(content.tooltip(getSceneForDisplay(currentScene)))}`;
  tooltip.hidden = false;
  if (event) positionTooltip(event);
}

function hideTooltip() {
  tooltip.hidden = true;
}

trainParts.forEach(part => {
  const partName = part.dataset.part;
  part.setAttribute("aria-pressed", "false");
  part.addEventListener("mouseenter", event => {
    showPart(partName);
    showTooltip(partName, event);
  });
  part.addEventListener("mousemove", positionTooltip);
  part.addEventListener("mouseleave", () => {
    hideTooltip();
    if (selectedPart) showPart(selectedPart);
    else resetPanel();
  });
  part.addEventListener("focus", () => showPart(partName));
  part.addEventListener("blur", () => {
    if (selectedPart) showPart(selectedPart);
    else resetPanel();
  });
  part.addEventListener("click", () => {
    showPart(partName, true);
    hideTooltip();
  });
  part.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showPart(partName, true);
    }
  });
});

startButton.addEventListener("click", startJourney);
previousButton.addEventListener("click", () => goToScene(currentScene - 1));
nextButton.addEventListener("click", () => {
  if (currentScene === scenes.length - 1) goToScene(0);
  else goToScene(currentScene + 1);
});

document.addEventListener("keydown", event => {
  if (!journeyStarted || journey.hidden || sourcesDialog.open) return;
  if (event.key === "ArrowRight") goToScene(currentScene + 1);
  if (event.key === "ArrowLeft") goToScene(currentScene - 1);
  if (event.key === "Escape") {
    selectedPart = null;
    trainParts.forEach(part => part.classList.remove("is-selected"));
    resetPanel();
    hideTooltip();
  }
});

document.getElementById("sourcesButton").addEventListener("click", () => sourcesDialog.showModal());
document.getElementById("closeSources").addEventListener("click", () => sourcesDialog.close());
sourcesDialog.addEventListener("click", event => {
  if (event.target === sourcesDialog) sourcesDialog.close();
});

if (SUBMISSION_BLANK) {
  document.body.classList.add("submission-blank");
  document.querySelector(".hero .eyebrow").textContent = "";
  document.querySelector(".hero-intro").textContent = "";
  document.querySelectorAll(".final-impacts article").forEach(article => {
    article.querySelectorAll("span, h3, p").forEach(element => {
      element.textContent = "";
    });
  });
}

createSceneDots();
