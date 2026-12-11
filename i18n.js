(function () {
  "use strict";

  var STORAGE_KEY = "bassforge_site_language";
  var SUPPORTED_LANGUAGES = ["es", "en"];

  var translations = {
    es: {
      meta_description: "BassForge 1.1.4 disponible en Google Play. Nuevos temas de personalización, nueva pantalla de carga y mejoras en las notificaciones de actualizaciones.",
      og_title: "BassForge — Tu música, tu sonido",
      og_description: "BassForge 1.1.4 ya disponible en Google Play. Nuevos temas de personalización, nueva pantalla de carga y mejoras en las notificaciones de actualizaciones.",
      document_title: "BassForge 1.1.4 — Tu música, tu sonido",
      brand_aria: "BassForge, ir al inicio",
      nav_aria: "Navegación principal",
      nav_functions: "Funciones",
      nav_news: "Novedades",
      nav_updates: "Actualizaciones",
      nav_faq: "Preguntas",
      play_link: "Google Play ↗",
      language_selector: "Idioma",
      language_es: "Cambiar idioma a español",
      language_en: "Cambiar idioma a inglés",
      logo_alt: "Logotipo oficial de BassForge",
      hero_eyebrow: "Reproductor local · Android · Audio Lab",
      hero_line_1: "Tu música.",
      hero_line_2: "Tu sonido.",
      hero_line_3: "A tu manera.",
      hero_lead: "Escucha tu biblioteca local y personaliza tu experiencia con herramientas de audio, controles de graves y ambientes de sonido en una sola aplicación.",
      hero_explore: "Explorar BassForge",
      hero_version: "Conocer la versión 1.1.4",
      hero_note: "Distribución mediante Google Play · Este sitio es informativo",
      hero_art_aria: "Ilustración conceptual de Audio Lab y sus controles de sonido",
      panel_title: "AUDIO LAB / BASSFORGE",
      equalizer_label: "ECUALIZACIÓN",
      equalizer_customize: "PERSONALIZA TU SONIDO",
      equalizer_bass: "BAJOS",
      equalizer_mids: "MEDIOS",
      equalizer_treble: "AGUDOS",
      metric_slowed: "SLOWED",
      metric_subsonic: "SUBSÓNICO",
      metric_ambience: "AMBIENTE",
      metric_hall: "Hall",
      custom_profiles: "Perfiles personalizados",
      profile_detail: "Audio · DSP · Ambiente",
      hero_caption: "Representación conceptual · No es una captura de la aplicación",
      features_eyebrow: "Funciones",
      features_title: "Más control sobre tu audio",
      features_intro: "Una biblioteca local con herramientas para adaptar el sonido a tus preferencias.",
      feature_equalizer_title: "Ecualizador",
      feature_equalizer_description: "Ajusta las bandas de frecuencia y adapta el carácter de tu música desde Audio Lab.",
      feature_sub_title: "Control Sub",
      feature_sub_description: "Gestiona los graves y el filtro subsónico con opciones de 25, 30 y 35 Hz.",
      feature_concert_title: "Concert Hall",
      feature_concert_description: "Agrega una sensación de ambiente y reverberación a tu reproducción.",
      feature_slowed_title: "Slowed",
      feature_slowed_description: "Escucha a una velocidad y un tono más bajos con tres intensidades seleccionables.",
      feature_library_title: "Biblioteca local",
      feature_library_description: "Organiza y reproduce la música almacenada en tu dispositivo Android.",
      feature_bluetooth_title: "Bluetooth y AUX",
      feature_bluetooth_description: "Personaliza el sonido por Bluetooth o mediante auriculares y dispositivos AUX de 3.5 mm, con perfiles independientes para salida auxiliar.",
      status_available: "DISPONIBLE EN GOOGLE PLAY",
      release_description: "La versión 1.1.4 incorpora nuevos temas de personalización, una nueva pantalla de carga y mejoras en el sistema de notificaciones de actualizaciones.",
      current_version: "Versión actual · 1.1.4",
      published_description: "Publicada en Google Play. La distribución e instalación de actualizaciones se realiza exclusivamente desde la tienda.",
      release_play: "Ver BassForge en Google Play",
      release_more: "Disponible ahora: nuevos temas de personalización, nueva pantalla de carga y mejoras en las notificaciones de actualizaciones.",
      release_news: "Novedades de la versión 1.1.4",
      release_114_title_1: "Nuevos temas de personalización",
      release_114_description_1: "Elige entre nuevas variantes visuales para adaptar BassForge a tu estilo.",
      release_114_title_2: "Nueva pantalla de carga",
      release_114_description_2: "Una experiencia de inicio renovada con la identidad Dark Aurora.",
      release_114_title_3: "Mejoras en las notificaciones",
      release_114_description_3: "Avisos de actualización más claros y controlados desde BassForge.",
      history_113_label: "Versión anterior · versión 1.1.3",
      history_113_title_1: "DSP también por AUX de 3.5 mm",
      history_113_description_1: "Procesa el audio en auriculares y dispositivos cableados compatibles, además de Bluetooth.",
      history_113_title_2: "Perfiles exclusivos para salida auxiliar",
      history_113_description_2: "Crea y administra configuraciones AUX independientes de tus perfiles generales y Bluetooth.",
      history_113_title_3: "Predeterminado y nombre opcional",
      history_113_description_3: "Elige un perfil AUX favorito y añade un nombre descriptivo para reconocerlo fácilmente.",
      history_112_label: "Mejora anterior · versión 1.1.2",
      history_112_title: "Consulta de actualizaciones",
      history_112_description: "Comprobación y avisos desde «Acerca de BassForge», usando la fuente oficial de versiones.",
      updates_eyebrow: "Actualizaciones oficiales",
      updates_title: "Al día, sin complicaciones",
      updates_intro: "Este sitio ofrece información de versiones. La instalación y actualización de BassForge se realiza mediante Google Play.",
      updates_play_question: "¿Buscas BassForge en Google Play?",
      updates_available_prefix: "BassForge 1.1.4 ya está disponible en Google Play. Comprueba las actualizaciones desde",
      updates_settings_path: "Ajustes → Acerca de BassForge → Buscar actualizaciones",
      updates_available_suffix: "; la instalación se gestiona desde Google Play.",
      updates_open_play: "Abrir Google Play",
      updates_verified: "Ficha oficial verificada en Google Play",
      faq_eyebrow: "Preguntas frecuentes",
      faq_title: "Lo que debes saber",
      faq_1_question: "¿BassForge reproduce música sin conexión?",
      faq_1_answer: "BassForge está diseñado para reproducir música almacenada localmente. Las funciones de consulta de actualizaciones utilizan internet, pero no son necesarias para escuchar tu biblioteca local.",
      faq_2_question: "¿Dónde se publican las actualizaciones?",
      faq_2_answer: "Por el momento, la distribución de BassForge se realiza únicamente mediante Google Play. Esta página es informativa y no ofrece descargas directas de APK.",
      faq_3_question: "¿Qué es Audio Lab?",
      faq_3_answer: "Es el apartado de BassForge que reúne herramientas para personalizar el sonido, como ecualización, controles de graves, Concert Hall y Slowed.",
      faq_4_question: "¿Cómo compruebo si BassForge está actualizado?",
      faq_4_answer: "En BassForge, abre Ajustes → Acerca de BassForge → Buscar actualizaciones. La aplicación consulta el manifiesto oficial de versiones. Las nuevas versiones se instalan desde Google Play.",
      faq_5_question: "¿La página instala actualizaciones automáticamente?",
      faq_5_answer: "No. El sitio muestra información pública de versiones. La instalación y las actualizaciones de la aplicación se gestionan desde Google Play.",
      faq_6_question: "¿Puedo usar el DSP con auriculares AUX?",
      faq_6_answer: "Sí. BassForge admite dispositivos de audio compatibles mediante AUX de 3.5 mm. Puedes crear perfiles exclusivos para esta salida y elegir uno como predeterminado. La autorización del procesamiento depende de la salida de audio efectiva.",
      footer_label: "BassForge · Sitio informativo oficial",
      footer_top: "Volver arriba ↑"
    },
    en: {
      meta_description: "BassForge 1.1.4 available on Google Play. New customization themes, a new loading screen, and improvements to update notifications.",
      og_title: "BassForge — Your music, your sound",
      og_description: "BassForge 1.1.4 is now available on Google Play. New customization themes, a new loading screen, and improvements to update notifications.",
      document_title: "BassForge 1.1.4 — Your music, your sound",
      brand_aria: "BassForge, go to home",
      nav_aria: "Main navigation",
      nav_functions: "Features",
      nav_news: "What's new",
      nav_updates: "Updates",
      nav_faq: "FAQ",
      play_link: "Google Play ↗",
      language_selector: "Language",
      language_es: "Switch language to Spanish",
      language_en: "Switch language to English",
      logo_alt: "Official BassForge logo",
      hero_eyebrow: "Local player · Android · Audio Lab",
      hero_line_1: "Your music.",
      hero_line_2: "Your sound.",
      hero_line_3: "Your way.",
      hero_lead: "Listen to your local library and personalize your experience with audio tools, bass controls, and sound environments in one app.",
      hero_explore: "Explore BassForge",
      hero_version: "Discover version 1.1.4",
      hero_note: "Distributed through Google Play · This site is informational",
      hero_art_aria: "Conceptual illustration of Audio Lab and its sound controls",
      panel_title: "AUDIO LAB / BASSFORGE",
      equalizer_label: "EQUALIZER",
      equalizer_customize: "CUSTOMIZE YOUR SOUND",
      equalizer_bass: "BASS",
      equalizer_mids: "MIDS",
      equalizer_treble: "TREBLE",
      metric_slowed: "SLOWED",
      metric_subsonic: "SUBSONIC",
      metric_ambience: "AMBIENCE",
      metric_hall: "Hall",
      custom_profiles: "Custom profiles",
      profile_detail: "Audio · DSP · Ambience",
      hero_caption: "Conceptual representation · Not a screenshot of the app",
      features_eyebrow: "Features",
      features_title: "More control over your audio",
      features_intro: "A local library with tools to shape sound to your preferences.",
      feature_equalizer_title: "Equalizer",
      feature_equalizer_description: "Adjust the frequency bands and shape your music from Audio Lab.",
      feature_sub_title: "Sub Control",
      feature_sub_description: "Manage bass and the subsonic filter with 25, 30, and 35 Hz options.",
      feature_concert_title: "Concert Hall",
      feature_concert_description: "Add a sense of ambience and reverberation to your playback.",
      feature_slowed_title: "Slowed",
      feature_slowed_description: "Listen at a lower speed and pitch with three selectable intensities.",
      feature_library_title: "Local library",
      feature_library_description: "Organize and play music stored on your Android device.",
      feature_bluetooth_title: "Bluetooth & AUX",
      feature_bluetooth_description: "Customize sound over Bluetooth or with 3.5 mm headphones and AUX devices, with independent profiles for auxiliary output.",
      status_available: "AVAILABLE ON GOOGLE PLAY",
      release_description: "Version 1.1.4 adds new customization themes, a new loading screen, and improvements to the update notification system.",
      current_version: "Current version · 1.1.4",
      published_description: "Published on Google Play. App installation and updates are handled exclusively by the store.",
      release_play: "View BassForge on Google Play",
      release_more: "Available now: new customization themes, a new loading screen, and improvements to the update notification system.",
      release_news: "What's new in version 1.1.4",
      release_114_title_1: "New customization themes",
      release_114_description_1: "Choose from new visual variants to make BassForge your own.",
      release_114_title_2: "New loading screen",
      release_114_description_2: "A renewed startup experience with the Dark Aurora identity.",
      release_114_title_3: "Improved notifications",
      release_114_description_3: "Clearer update alerts managed from BassForge.",
      history_113_label: "Previous version · 1.1.3",
      history_113_title_1: "DSP over 3.5 mm AUX",
      history_113_description_1: "Process audio through compatible headphones and wired devices, as well as Bluetooth.",
      history_113_title_2: "Profiles for auxiliary output",
      history_113_description_2: "Create and manage AUX configurations independent from general and Bluetooth profiles.",
      history_113_title_3: "Default and optional name",
      history_113_description_3: "Choose a favorite AUX profile and add a descriptive name.",
      history_112_label: "Earlier improvement · 1.1.2",
      history_112_title: "Update checks",
      history_112_description: "Checks and alerts from “About BassForge” using the official version source.",
      updates_eyebrow: "Official updates",
      updates_title: "Up to date, without the hassle",
      updates_intro: "This site provides version information. BassForge installation and updates are handled through Google Play.",
      updates_play_question: "Looking for BassForge on Google Play?",
      updates_available_prefix: "BassForge 1.1.4 is now available on Google Play. Check for updates from",
      updates_settings_path: "Settings → About BassForge → Check for updates",
      updates_available_suffix: "; installation is handled by Google Play.",
      updates_open_play: "Open Google Play",
      updates_verified: "Official Google Play listing verified",
      faq_eyebrow: "Frequently asked questions",
      faq_title: "What you should know",
      faq_1_question: "Does BassForge play music offline?",
      faq_1_answer: "BassForge is designed to play music stored locally. Update checks use the internet, but they are not needed to listen to your local library.",
      faq_2_question: "Where are updates published?",
      faq_2_answer: "For now, BassForge is distributed exclusively through Google Play. This page is informational and does not offer direct APK downloads.",
      faq_3_question: "What is Audio Lab?",
      faq_3_answer: "It is the BassForge area for sound customization tools such as equalization, bass controls, Concert Hall, and Slowed.",
      faq_4_question: "How do I check whether BassForge is up to date?",
      faq_4_answer: "In BassForge, open Settings → About BassForge → Check for updates. The app checks the official version manifest. New versions are installed through Google Play.",
      faq_5_question: "Does the website install updates automatically?",
      faq_5_answer: "No. The site provides public version information. App installation and updates are handled through Google Play.",
      faq_6_question: "Can I use DSP with AUX headphones?",
      faq_6_answer: "Yes. BassForge supports compatible audio devices through 3.5 mm AUX. You can create profiles dedicated to this output and choose one as default. Processing authorization depends on the effective audio output.",
      footer_label: "BassForge · Official information site",
      footer_top: "Back to top ↑"
    }
  };

  function normalizeLanguage(value) {
    if (typeof value !== "string") return null;
    var language = value.toLowerCase().split("-")[0];
    return SUPPORTED_LANGUAGES.indexOf(language) >= 0 ? language : null;
  }

  function getStoredLanguage() {
    try {
      return normalizeLanguage(window.localStorage.getItem(STORAGE_KEY));
    } catch (_) {
      return null;
    }
  }

  function detectBrowserLanguage() {
    var candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
    for (var i = 0; i < candidates.length; i += 1) {
      var language = normalizeLanguage(candidates[i]);
      if (language) return language;
    }
    return "es";
  }

  function saveLanguage(language) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (_) {
      // La página continúa funcionando con el idioma de la sesión actual.
    }
  }

  function translate(language, key) {
    return (translations[language] && translations[language][key]) || translations.es[key] || key;
  }

  function applyLanguage(language, persist) {
    var selected = normalizeLanguage(language) || "es";
    document.documentElement.lang = selected;

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      node.textContent = translate(selected, node.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (node) {
      node.getAttribute("data-i18n-attr").split(",").forEach(function (mapping) {
        var parts = mapping.trim().split(":");
        if (parts.length === 2) node.setAttribute(parts[0], translate(selected, parts[1]));
      });
    });

    document.title = translate(selected, "document_title");
    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-language") === selected));
    });

    if (persist) saveLanguage(selected);
  }

  document.querySelectorAll("[data-language]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLanguage(button.getAttribute("data-language"), true);
    });
  });

  applyLanguage(getStoredLanguage() || detectBrowserLanguage(), false);
}());
