"use strict";

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    const nextExpanded = !isExpanded;

    menuButton.setAttribute("aria-expanded", String(nextExpanded));
    menuButton.setAttribute("aria-label", nextExpanded ? "Close navigation" : "Open navigation");
    navigation.classList.toggle("is-open", nextExpanded);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const feedback = button.parentElement.querySelector("[data-copy-feedback]");
    const value = button.dataset.copy;

    try {
      await navigator.clipboard.writeText(value);
      if (feedback) feedback.textContent = "Address copied.";
    } catch {
      if (feedback) feedback.textContent = value;
    }
  });
});

const palette = {
  foundation: [
    ["Obsidian Black", "#090A0F", "Deepest shadow / core background"],
    ["Abyssal Indigo", "#05030E", "Void and cosmic background"],
    ["Shadow Navy", "#171827", "Cool shadow panel"],
    ["Graphite Blue-Black", "#111B27", "Structural dark neutral"],
    ["Arcane Dark Purple", "#302344", "Deep panel / nebula base"],
    ["Arcane Deep", "#240046", "Saturated dark purple"],
    ["Deep Void Plum", "#12031F", "Near-black plum"],
    ["Void Plum", "#1A0B2E", "Secondary plum depth"],
    ["Circuit Plum", "#0D041A", "Circuit UI shadow"],
    ["Deep Circuit Purple", "#350A4E", "Circuit frame purple"],
    ["Cosmic Shadow", "#100720", "Cosmic background"],
    ["Thoro Void", "#10002B", "Faction-specific near-black"],
    ["Thoro Purple", "#3C096C", "Faction-specific violet"]
  ],
  violet: [
    ["Royal Violet (HEX sheet)", "#5A347F", "Extracted brand-sheet value"],
    ["Royal Violet (alternate)", "#58347F", "Value supplied in the description"],
    ["Mystic Violet", "#7045A6", "Main violet candidate"],
    ["Electric Violet", "#7B2CBF", "High-energy violet"],
    ["Amethyst", "#9D4EDD", "Bright violet glow"],
    ["Lavender Whisper", "#C77DFF", "Luminous purple text"],
    ["Pale Lavender", "#E0AAFF", "Soft highlight"],
    ["Dragon Violet", "#8A2BE2", "Shell glow"],
    ["Bright Amethyst", "#B026FF", "Shell glow"]
  ],
  cyan: [
    ["Deep Teal", "#007F91", "Bridge tone / deep accent"],
    ["Electric Cyan", "#00C9D8", "Signature cyan candidate"],
    ["Neon Aqua", "#00E5FF", "Bright HUD cyan"],
    ["Neon Cyan", "#00F0FF", "High-intensity trace"],
    ["Cosmic Aqua", "#4CC9F0", "Lighter cyan-blue accent"],
    ["Aqua Blue", "#00B4D8", "Secondary cyan trace"],
    ["Kosmo Blue", "#0077B6", "Faction-specific deep blue"]
  ],
  magenta: [
    ["Neon Magenta", "#D92680", "Reddish-purple circuit trace"],
    ["Disruptor Pink", "#FF006E", "High-energy magenta"],
    ["Crimson", "#EF233C", "Red faction accent"],
    ["Chaos Burgundy", "#800F2F", "Faction-specific dark red-purple"]
  ],
  metal: [
    ["Cool Silver", "#A5A3B8", "Muted metallic neutral"],
    ["Platinum / Ice White", "#D7DCE2", "Primary light text"],
    ["Ice Blue Gray", "#9FA8DA", "Cool lore highlight"],
    ["Steel Blue Gray", "#748CAB", "Desaturated metallic blue-gray"],
    ["Cool Metal", "#C0C6D4", "Shell banner metal"],
    ["Helion Ivory", "#FFF1C1", "Faction-specific warm highlight"]
  ],
  gold: [
    ["Antique Gold / Brass", "#C49B58", "Warm metallic accent"],
    ["Radiant Amber Gold", "#F4B41A", "Celestial gold"],
    ["Helion Gold", "#FFD166", "Light gold highlight"],
    ["Helion Amber", "#FFB703", "Faction-specific gold"],
    ["Parchment Warm Gray", "#D8D1C2", "Warm neutral"]
  ],
  special: [
    ["Terminal Green", "#00FF66", "Status / active indicator"],
    ["Toxic Green", "#39FF14", "Rare high-voltage accent"],
    ["Cosmic Cobalt", "#1E3A8A", "Deep faction trace"],
    ["Cobalt Blue", "#2563EB", "Extended palette only"],
    ["Blue Trace", "#1E88E5", "Circuit trace"],
    ["Ice / Steel", "#748CAB", "Cool faction neutral"]
  ]
};

document.querySelectorAll("[data-palette-group]").forEach((group) => {
  const colors = palette[group.dataset.paletteGroup] || [];

  colors.forEach(([name, hex, role]) => {
    const button = document.createElement("button");
    button.className = "swatch";
    button.type = "button";
    button.setAttribute("aria-label", `Copy ${name}, ${hex}`);
    button.innerHTML = '<span class="swatch-color"></span><span class="swatch-info"><span class="swatch-name"></span><span class="swatch-hex"></span><span class="swatch-role"></span></span>';

    button.querySelector(".swatch-color").style.backgroundColor = hex;
    button.querySelector(".swatch-name").textContent = name;
    button.querySelector(".swatch-hex").textContent = hex;
    button.querySelector(".swatch-role").textContent = role;

    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(hex);
        button.querySelector(".swatch-role").textContent = `Copied ${hex}`;
      } catch {
        button.querySelector(".swatch-role").textContent = hex;
      }
    });

    group.append(button);
  });
});

// The catalogue is static HTML so every project remains available without JS.
const catalogControls = document.querySelector("[data-catalog-controls]");
if (catalogControls) {
  const search = catalogControls.querySelector("#project-search");
  const category = catalogControls.querySelector("#project-category");
  const count = catalogControls.querySelector("[data-catalog-count]");
  const empty = document.querySelector("[data-catalog-empty]");
  const cards = Array.from(document.querySelectorAll("[data-project]"));

  function filterProjects() {
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const selectedCategory = category.value;
    let visible = 0;

    for (const card of cards) {
      const content = card.textContent.toLowerCase();
      const matches = terms.every((term) => content.includes(term)) &&
        (!selectedCategory || card.dataset.category === selectedCategory);
      card.hidden = !matches;
      if (matches) visible++;
    }

    count.textContent = `${visible} of ${cards.length} projects`;
    empty.hidden = visible !== 0;
  }

  catalogControls.hidden = false;
  search.addEventListener("input", filterProjects);
  category.addEventListener("change", filterProjects);
  filterProjects();

  // Direct links to specific projects must work even after using the filter.
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches("[data-project]") && target.hidden) {
      search.value = "";
      category.value = "";
      filterProjects();
      target.scrollIntoView();
    }
  });
}
