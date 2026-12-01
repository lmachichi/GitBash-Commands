const categories = [
  { name: "Navigation", file: "01-navigation/commands.md" },
  { name: "Java", file: "02-java/java-commands.md" },
  { name: "Maven", file: "03-maven/maven-commands.md" },
  { name: "Git & GitHub", file: "04-git-github/git-commands.md" },
  { name: "Spring Boot", file: "05-spring-boot/spring-boot-commands.md" },
  { name: "Bases de données", file: "06-database/database-commands.md" },
];

const commandList = document.querySelector("#command-list");
const categoryFilters = document.querySelector("#category-filters");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const loadError = document.querySelector("#load-error");
const toast = document.querySelector("#toast");

let allCommands = [];
let activeCategory = "Toutes";
let toastTimer;

function cleanInline(value) {
  return value.replace(/`/g, "").replace(/\\\|/g, "|").trim();
}

function looksLikeCommand(line) {
  const value = cleanInline(line);
  return /^(?:\.\/mvnw|mvnw|mvn|git|java|javac|where\.exe|echo|export|find|grep|history|du|file|stat|clear|pwd|ls|cd|mkdir|touch|cat|cp|mv|rm|mariadb|mysql|netstat|sort|head)\b/.test(value);
}

function parseMarkdown(markdown, category) {
  const lines = markdown.split(/\r?\n/);
  const commands = [];
  const seen = new Set();
  let section = category.name;
  let inCodeBlock = false;

  function add(command, description = section) {
    const value = cleanInline(command);
    if (!value || !looksLikeCommand(value) || seen.has(value.toLowerCase())) return;
    seen.add(value.toLowerCase());
    commands.push({ command: value, description: description || "Commande de la bibliothèque", category: category.name });
  }

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }

    if (inCodeBlock) {
      if (trimmed && !trimmed.startsWith("#")) add(trimmed);
      continue;
    }

    const heading = trimmed.match(/^#{2,3}\s+(.+)$/);
    if (heading) {
      section = heading[1].trim();
      continue;
    }

    if (trimmed.startsWith("|") && !/^\|[\s:|-]+\|?$/.test(trimmed)) {
      const cells = trimmed.replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
      if (cells.length >= 2 && !/^(commande|command)$/i.test(cells[0])) {
        const command = cells.slice(0, -1).join(" | ");
        add(command, cells.at(-1) || section);
      }
      continue;
    }

    if (looksLikeCommand(trimmed)) add(trimmed);
  }

  return commands;
}

function renderFilters() {
  const options = ["Toutes", ...categories.map((category) => category.name)];
  categoryFilters.replaceChildren(...options.map((name) => {
    const button = document.createElement("button");
    button.className = "filter-button";
    button.type = "button";
    button.textContent = name;
    button.setAttribute("aria-pressed", String(name === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = name;
      renderFilters();
      renderCommands();
    });
    return button;
  }));
}

function renderCommands() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const visible = allCommands.filter((item) => {
    const matchesCategory = activeCategory === "Toutes" || item.category === activeCategory;
    const searchable = `${item.command} ${item.description} ${item.category}`.toLocaleLowerCase("fr");
    return matchesCategory && searchable.includes(query);
  });

  if (sortSelect.value === "command") visible.sort((a, b) => a.command.localeCompare(b.command, "fr"));
  else visible.sort((a, b) => categories.findIndex((c) => c.name === a.category) - categories.findIndex((c) => c.name === b.category) || a.command.localeCompare(b.command, "fr"));

  commandList.replaceChildren(...visible.map(createCard));
  emptyState.hidden = visible.length !== 0;
  resultCount.textContent = `${visible.length} commande${visible.length > 1 ? "s" : ""}${query || activeCategory !== "Toutes" ? " trouvée" + (visible.length > 1 ? "s" : "") : " dans la bibliothèque"}`;
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "command-card";

  const top = document.createElement("div");
  top.className = "card-top";
  const label = document.createElement("span");
  label.className = "category-label";
  label.textContent = `${item.category} · ${item.description}`;
  const copy = document.createElement("button");
  copy.className = "copy-button";
  copy.type = "button";
  copy.textContent = "Copier";
  copy.setAttribute("aria-label", `Copier ${item.command}`);
  copy.addEventListener("click", () => copyCommand(item.command));
  top.append(label, copy);

  const command = document.createElement("h3");
  command.textContent = item.command;
  card.append(top, command);
  return card;
}

async function copyCommand(command) {
  try {
    await navigator.clipboard.writeText(command);
    showToast("Commande copiée !");
  } catch {
    showToast("La copie n’est pas disponible dans ce navigateur.");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

async function loadLibrary() {
  try {
    const results = await Promise.all(categories.map(async (category) => {
      const response = await fetch(category.file);
      if (!response.ok) throw new Error(`Impossible de lire ${category.file}`);
      return parseMarkdown(await response.text(), category);
    }));
    allCommands = results.flat();
    renderFilters();
    renderCommands();
  } catch (error) {
    console.error(error);
    resultCount.textContent = "";
    loadError.hidden = false;
  }
}

searchInput.addEventListener("input", renderCommands);
sortSelect.addEventListener("change", renderCommands);
document.querySelector("#reset-search").addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "Toutes";
  renderFilters();
  renderCommands();
  searchInput.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    renderCommands();
    searchInput.blur();
  }
});

loadLibrary();
