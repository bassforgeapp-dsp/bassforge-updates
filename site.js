/* General interface behavior for the Dark Aurora site. */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-navigation");

  if (!header || !toggle || !nav) return;

  root.classList.add("js");

  var links = Array.prototype.slice.call(nav.querySelectorAll("[data-nav-link]"));
  var mobileQuery = window.matchMedia("(max-width: 38.75rem)");
  var compactQuery = window.matchMedia("(max-width: 72rem)");
  var homeLink = links.find(function (link) { return link.getAttribute("href") === "#inicio"; });
  var sections = links
    .filter(function (link) { return link.getAttribute("href") !== "#inicio"; })
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);
  var currentLink = null;
  var activeFrame = null;

  function setCurrent(link) {
    if (currentLink === link) return;
    currentLink = link || null;
    links.forEach(function (item) {
      item.removeAttribute("aria-current");
      item.classList.remove("is-current");
    });
    if (link) {
      link.setAttribute("aria-current", "location");
      link.classList.add("is-current");
    }
  }

  function syncAnchorOffset() {
    var isSticky = window.getComputedStyle(header).position === "sticky";
    var offset = isSticky ? Math.ceil(header.getBoundingClientRect().height) : 0;
    root.style.setProperty("--anchor-offset", offset + "px");
  }

  function sectionLinkForHash(hash) {
    if (!hash || hash === "#inicio") return homeLink;
    return links.find(function (link) { return link.getAttribute("href") === hash; }) || null;
  }

  function syncHashActive() {
    var hashLink = sectionLinkForHash(window.location.hash);
    if (hashLink) setCurrent(hashLink);
  }

  function syncActiveSection() {
    if (homeLink && window.scrollY <= 8 && (!window.location.hash || window.location.hash === "#inicio")) {
      setCurrent(homeLink);
      return;
    }

    var isSticky = window.getComputedStyle(header).position === "sticky";
    var reference = isSticky ? header.getBoundingClientRect().height + 12 : 12;
    var documentHeight = document.documentElement.scrollHeight;
    var viewportBottom = window.scrollY + window.innerHeight;
    var activeSection = null;

    if (viewportBottom >= documentHeight - 2 && sections.length) {
      activeSection = sections[sections.length - 1];
    } else {
      var containing = sections.filter(function (section) {
        var rect = section.getBoundingClientRect();
        return rect.top <= reference && rect.bottom > reference;
      });
      if (containing.length) {
        activeSection = containing[containing.length - 1];
      } else {
        var upcoming = sections.find(function (section) {
          return section.getBoundingClientRect().bottom > reference;
        });
        activeSection = upcoming || sections[sections.length - 1] || null;
      }
    }

    if (activeSection) {
      var activeLink = links.find(function (link) {
        return link.getAttribute("href") === "#" + activeSection.id;
      });
      if (activeLink) setCurrent(activeLink);
    }
  }

  function scheduleActiveSync() {
    if (activeFrame !== null) return;
    var run = function () {
      activeFrame = null;
      syncActiveSection();
    };
    if (typeof window.requestAnimationFrame === "function") {
      activeFrame = window.requestAnimationFrame(run);
    } else {
      activeFrame = window.setTimeout(run, 0);
    }
  }

  syncAnchorOffset();
  if ("ResizeObserver" in window) {
    new ResizeObserver(function () {
      syncAnchorOffset();
      scheduleActiveSync();
    }).observe(header);
  }

  function syncLabel(isOpen) {
    var label = isOpen ? toggle.getAttribute("data-menu-close-label") : toggle.getAttribute("data-menu-open-label");
    if (label) toggle.setAttribute("aria-label", label);
  }

  function setMenu(isOpen, returnFocus) {
    var nextState = Boolean(isOpen);
    toggle.setAttribute("aria-expanded", String(nextState));
    toggle.classList.toggle("is-open", nextState);
    nav.classList.toggle("is-open", nextState);
    syncLabel(nextState);

    if (nextState && compactQuery.matches) {
      var firstLink = nav.querySelector("a[href]");
      if (firstLink) firstLink.focus({ preventScroll: true });
    } else if (!nextState && returnFocus) {
      toggle.focus({ preventScroll: true });
    }
  }

  function syncAudioSelectionLabel() {
    var currentLabel = document.querySelector("[data-audio-current-label]");
    var activeTool = document.querySelector("[data-audio-tool][aria-pressed=\"true\"]");
    if (currentLabel && activeTool) currentLabel.textContent = activeTool.textContent.trim();
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true", false);
  });

  document.querySelectorAll("a[href^=\"#\"]").forEach(function (link) {
    link.addEventListener("click", function () {
      var targetLink = sectionLinkForHash(link.getAttribute("href"));
      if (targetLink) setCurrent(targetLink);
      if (compactQuery.matches) setMenu(false, false);
    });
  });

  document.querySelectorAll("[data-language]").forEach(function (languageButton) {
    languageButton.addEventListener("click", function () {
      window.setTimeout(function () {
        syncLabel(toggle.getAttribute("aria-expanded") === "true");
        syncAudioSelectionLabel();
        renderThemeCatalogLanguage();
        renderGalleryLanguage();
        scheduleActiveSync();
      }, 0);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      event.preventDefault();
      setMenu(false, true);
    }
  });

  document.addEventListener("click", function (event) {
    if (toggle.getAttribute("aria-expanded") !== "true") return;
    if (!header.contains(event.target)) setMenu(false, false);
  });

  function closeOnDesktop(event) {
    if (!event.matches) setMenu(false, false);
  }

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", closeOnDesktop);
  } else if (typeof mobileQuery.addListener === "function") {
    mobileQuery.addListener(closeOnDesktop);
  }

  function syncCompactNavigation(event) {
    root.classList.toggle("nav-compact", event.matches);
    if (event.matches) setMenu(false, false);
  }

  syncCompactNavigation(compactQuery);
  if (typeof compactQuery.addEventListener === "function") {
    compactQuery.addEventListener("change", syncCompactNavigation);
  } else if (typeof compactQuery.addListener === "function") {
    compactQuery.addListener(syncCompactNavigation);
  }

  syncHashActive();
  scheduleActiveSync();

  window.addEventListener("scroll", function () {
    scheduleActiveSync();
  }, { passive: true });

  window.addEventListener("resize", function () {
    syncAnchorOffset();
    scheduleActiveSync();
  }, { passive: true });
  window.addEventListener("hashchange", function () {
    syncHashActive();
    scheduleActiveSync();
  });
  window.addEventListener("popstate", scheduleActiveSync);
  document.querySelectorAll("details").forEach(function (details) {
    details.addEventListener("toggle", scheduleActiveSync);
  });

  var audioButtons = Array.prototype.slice.call(document.querySelectorAll("[data-audio-tool]"));
  var audioPanels = Array.prototype.slice.call(document.querySelectorAll("[data-audio-panel]"));

  function setAudioTool(tool, focusButton) {
    var selectedButton = null;
    audioButtons.forEach(function (button) {
      var selected = button.getAttribute("data-audio-tool") === tool;
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("is-active", selected);
      if (selected) selectedButton = button;
    });
    audioPanels.forEach(function (panel) {
      var selected = panel.getAttribute("data-audio-panel") === tool;
      panel.classList.toggle("is-active", selected);
    });
    syncAudioSelectionLabel();
    if (focusButton && selectedButton) selectedButton.focus({ preventScroll: true });
  }

  audioButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setAudioTool(button.getAttribute("data-audio-tool"), false);
    });
  });

  var slowedButtons = Array.prototype.slice.call(document.querySelectorAll("[data-slowed-level]"));
  var slowedValue = document.querySelector("[data-slowed-value]");

  function setSlowedLevel(level) {
    slowedButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-slowed-level") === level));
    });
    if (slowedValue) slowedValue.textContent = level + "×";
  }

  slowedButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setSlowedLevel(button.getAttribute("data-slowed-level"));
    });
  });

  if (audioButtons.length) setAudioTool("bass", false);
  if (slowedButtons.length) setSlowedLevel("0.85");

  var themeButtons = Array.prototype.slice.call(document.querySelectorAll(".theme-category-button[data-theme-category]"));
  var themePreview = document.querySelector("[data-theme-preview]");
  var themeOptions = document.querySelector("[data-theme-options]");
  var themePreviewName = document.querySelector("[data-theme-preview-name]");
  var themePreviewDescription = document.querySelector("[data-theme-preview-description]");
  var themePreviewCategory = document.querySelector("[data-theme-preview-category]");
  var themePreviewId = document.querySelector("[data-theme-preview-id]");
  var themePreviewSwatches = document.querySelector("[data-theme-preview-swatches]");
  var themePreviewDynamicNote = document.querySelector("[data-theme-preview-dynamic-note]");
  var catalog = window.BassForgeThemeCatalog;
  var selectedThemeByCategory = { GENERAL: "BASSFORGE", AMOLED: "AMOLED" };
  var selectedThemeId = "BASSFORGE";
  var selectedThemeCategory = "GENERAL";

  function catalogLanguage() {
    return document.documentElement.lang === "en" ? "en" : "es";
  }

  function catalogTheme(id) {
    if (!catalog || !catalog.themes) return null;
    return catalog.themes.find(function (theme) { return theme.id === id; }) || null;
  }

  function previewTheme(theme) {
    if (!theme) return null;
    if (!theme.dynamic) return theme;
    return catalogTheme("BASSFORGE") || theme;
  }

  function setThemePreviewColors(theme) {
    if (!themePreview || !theme) return;
    var sourceTheme = previewTheme(theme);
    var colors = sourceTheme.colors || {};
    var gradients = sourceTheme.gradients || {};
    themePreview.style.setProperty("--preview-bg", colors.background || "#000000");
    themePreview.style.setProperty("--preview-surface", colors.surface || "#080808");
    themePreview.style.setProperty("--preview-primary", colors.primary || colors.accent || "#00C2FF");
    themePreview.style.setProperty("--preview-secondary", colors.secondary || colors.accent || "#00C2FF");
    themePreview.style.setProperty("--preview-violet", colors.tertiary || colors.secondary || "#00C2FF");
    themePreview.style.setProperty("--preview-outline", colors.outline || "#202020");
    themePreview.style.setProperty("--preview-gradient-start", gradients.playerStart || colors.surfaceVariant || colors.surface || "#080808");
    themePreview.style.setProperty("--preview-gradient-end", gradients.playerEnd || colors.background || "#000000");
  }

  function renderThemeSwatches(theme) {
    if (!themePreviewSwatches || !theme) return;
    while (themePreviewSwatches.firstChild) themePreviewSwatches.removeChild(themePreviewSwatches.firstChild);
    var colors = previewTheme(theme).colors || {};
    [
      { key: "primary", label: "Primary" },
      { key: "secondary", label: "Secondary" },
      { key: "tertiary", label: "Tertiary" },
      { key: "background", label: "Background" },
      { key: "surface", label: "Surface" }
    ].forEach(function (item) {
      var swatch = document.createElement("span");
      swatch.className = "theme-preview-swatch";
      swatch.style.setProperty("--swatch-color", colors[item.key] || colors.accent || "transparent");
      swatch.setAttribute("title", item.label);
      themePreviewSwatches.appendChild(swatch);
    });
  }

  function renderThemePreview() {
    var theme = catalogTheme(selectedThemeId);
    if (!theme) return;
    var language = catalogLanguage();
    if (themePreview) {
      themePreview.setAttribute("data-theme-category", theme.category.toLowerCase());
      themePreview.setAttribute("data-theme-id", theme.id);
      themePreview.setAttribute("data-theme-dynamic", String(theme.dynamic));
    }
    setThemePreviewColors(theme);
    renderThemeSwatches(theme);
    if (themePreviewName) themePreviewName.textContent = theme.name[language];
    if (themePreviewDescription) themePreviewDescription.textContent = theme.description[language];
    if (themePreviewCategory) themePreviewCategory.textContent = theme.category;
    if (themePreviewId) themePreviewId.textContent = theme.id;
    if (themePreviewDynamicNote) {
      themePreviewDynamicNote.textContent = theme.dynamic
        ? (language === "en" ? "Dynamic Android colors are not available to this website; the preview shows the BassForge fallback." : "Los colores dinámicos de Android no están disponibles para este sitio; la muestra usa el fallback BassForge.")
        : "";
      themePreviewDynamicNote.classList.toggle("is-visible", theme.dynamic);
    }
  }

  function renderThemeOptions() {
    if (!themeOptions || !catalog || !catalog.themes) return;
    var language = catalogLanguage();
    while (themeOptions.firstChild) themeOptions.removeChild(themeOptions.firstChild);
    catalog.themes.filter(function (theme) {
      return theme.category === selectedThemeCategory;
    }).forEach(function (theme) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "theme-option";
      button.setAttribute("data-theme-id", theme.id);
      button.setAttribute("aria-pressed", String(theme.id === selectedThemeId));
      button.setAttribute("aria-label", theme.name[language]);
      var swatch = document.createElement("span");
      swatch.className = "theme-option-swatch";
      var colors = previewTheme(theme).colors || {};
      swatch.style.setProperty("--swatch-primary", colors.primary || colors.accent || "transparent");
      swatch.style.setProperty("--swatch-secondary", colors.secondary || colors.accent || "transparent");
      swatch.style.setProperty("--swatch-background", colors.background || "transparent");
      var name = document.createElement("span");
      name.className = "theme-option-name";
      name.textContent = theme.name[language];
      var id = document.createElement("span");
      id.className = "theme-option-id";
      id.textContent = theme.id;
      var marker = document.createElement("span");
      marker.className = "theme-option-marker";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = theme.id === selectedThemeId ? "✓" : "";
      button.appendChild(swatch);
      button.appendChild(name);
      button.appendChild(id);
      button.appendChild(marker);
      button.addEventListener("click", function () {
        selectedThemeId = theme.id;
        selectedThemeByCategory[selectedThemeCategory] = theme.id;
        renderThemeOptions();
        renderThemePreview();
      });
      themeOptions.appendChild(button);
    });
  }

  function renderThemeCatalogLanguage() {
    renderThemeOptions();
    renderThemePreview();
  }

  function setThemeCategory(category) {
    var normalized = category === "AMOLED" ? "AMOLED" : "GENERAL";
    selectedThemeCategory = normalized;
    selectedThemeId = selectedThemeByCategory[normalized];
    themeButtons.forEach(function (button) {
      var selected = button.getAttribute("data-theme-category") === normalized;
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("is-active", selected);
    });
    renderThemeOptions();
    renderThemePreview();
  }

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setThemeCategory(button.getAttribute("data-theme-category"));
    });
  });

  var galleryTriggers = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-open]"));
  var galleryDialog = document.getElementById("gallery-dialog");
  var galleryDialogClose = galleryDialog ? galleryDialog.querySelector("[data-gallery-close]") : null;
  var galleryDialogImage = galleryDialog ? galleryDialog.querySelector("[data-gallery-dialog-image]") : null;
  var galleryDialogTitle = galleryDialog ? galleryDialog.querySelector("[data-gallery-dialog-title]") : null;
  var galleryDialogDescription = galleryDialog ? galleryDialog.querySelector("[data-gallery-dialog-description]") : null;
  var activeGalleryTrigger = null;

  function galleryCardText(trigger, selector) {
    var node = trigger ? trigger.querySelector(selector) : null;
    return node ? node.textContent.trim() : "";
  }

  function updateGalleryDialog() {
    if (!activeGalleryTrigger || !galleryDialog) return;
    var sourceImage = activeGalleryTrigger.querySelector("img");
    if (galleryDialogImage && sourceImage) {
      galleryDialogImage.src = sourceImage.currentSrc || sourceImage.src;
      galleryDialogImage.alt = sourceImage.alt || "";
      galleryDialogImage.width = sourceImage.naturalWidth || sourceImage.width || 770;
      galleryDialogImage.height = sourceImage.naturalHeight || sourceImage.height || 1600;
    }
    if (galleryDialogTitle) galleryDialogTitle.textContent = galleryCardText(activeGalleryTrigger, "[data-gallery-title]");
    if (galleryDialogDescription) galleryDialogDescription.textContent = galleryCardText(activeGalleryTrigger, "[data-gallery-description]");
  }

  function closeGallery(returnFocus) {
    if (!galleryDialog) return;
    if (typeof galleryDialog.close === "function" && galleryDialog.open) galleryDialog.close();
    else galleryDialog.removeAttribute("open");
    if (returnFocus && activeGalleryTrigger) activeGalleryTrigger.focus({ preventScroll: true });
    activeGalleryTrigger = null;
  }

  function openGallery(trigger) {
    if (!galleryDialog) return;
    activeGalleryTrigger = trigger;
    updateGalleryDialog();
    if (typeof galleryDialog.showModal === "function") galleryDialog.showModal();
    else galleryDialog.setAttribute("open", "");
    if (galleryDialogClose) galleryDialogClose.focus({ preventScroll: true });
  }

  function renderGalleryLanguage() {
    if (activeGalleryTrigger && galleryDialog && galleryDialog.open) updateGalleryDialog();
  }

  galleryTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () { openGallery(trigger); });
  });

  if (galleryDialogClose) galleryDialogClose.addEventListener("click", function () { closeGallery(true); });
  if (galleryDialog) {
    galleryDialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeGallery(true);
    });
    galleryDialog.addEventListener("click", function (event) {
      if (event.target === galleryDialog) closeGallery(true);
    });
    galleryDialog.addEventListener("close", function () {
      if (activeGalleryTrigger) {
        activeGalleryTrigger.focus({ preventScroll: true });
        activeGalleryTrigger = null;
      }
    });
  }

  renderGalleryLanguage();

  var analyzerButtons = Array.prototype.slice.call(document.querySelectorAll("[data-analyzer-style]"));
  var analyzerPreview = document.querySelector("[data-analyzer-preview]");
  var analyzerCopies = Array.prototype.slice.call(document.querySelectorAll("[data-analyzer-copy]"));

  function setAnalyzerStyle(style) {
    analyzerButtons.forEach(function (button) {
      var selected = button.getAttribute("data-analyzer-style") === style;
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("is-active", selected);
    });
    if (analyzerPreview) analyzerPreview.setAttribute("data-analyzer-style", style);
    analyzerCopies.forEach(function (copy) {
      copy.classList.toggle("is-active", copy.getAttribute("data-analyzer-copy") === style);
    });
  }

  analyzerButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setAnalyzerStyle(button.getAttribute("data-analyzer-style"));
    });
  });

  if (themeButtons.length) setThemeCategory("GENERAL");
  if (analyzerButtons.length) setAnalyzerStyle("CLASSIC");
}());
