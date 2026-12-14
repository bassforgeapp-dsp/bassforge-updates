(function (global) {
  "use strict";

  function argbToCss(value) {
    if (typeof value !== "string" || !/^#[0-9A-Fa-f]{8}$/.test(value)) return value || null;
    var alpha = parseInt(value.slice(1, 3), 16);
    var rgb = value.slice(3);
    if (alpha === 255) return "#" + rgb;
    return "rgba(" + parseInt(rgb.slice(0, 2), 16) + ", " + parseInt(rgb.slice(2, 4), 16) + ", " + parseInt(rgb.slice(4, 6), 16) + ", " + (alpha / 255).toFixed(3).replace(/0+$/, "").replace(/\.$/, "") + ")";
  }

  function convertColors(colors) {
    var converted = {};
    Object.keys(colors || {}).forEach(function (key) {
      converted[key] = argbToCss(colors[key]);
    });
    return converted;
  }

  var source = {
    phase: "WEB-DESIGN-05A",
    targetRelease: "1.1.4",
    targetVersionCode: 15,
    sourceAuditVersion: "1.1.5",
    sourceAuditVersionCode: 16,
    equivalenceIndependentlyVerified: false,
    developerConfirmedForWebRepresentation: true,
    colorFormat: "#AARRGGBB",
    note: "Catálogo transcrito desde la auditoría Android autorizada. La equivalencia con el APK 1.1.4 se mantiene como pendiente de comparación independiente."
  };

  var themes = [
    { id: "BASSFORGE", category: "GENERAL", order: 1, dynamic: false, name: { es: "BassForge", en: "BassForge" }, description: { es: "Paleta original azul y gris profundo.", en: "Original deep blue and gray palette." }, colors: { primary: "#FF1565C0", secondary: "#FF00C2FF", tertiary: null, accent: "#FF00C2FF", background: "#FF0F1115", surface: "#FF1B1E24", surfaceElevated: null, surfaceVariant: "#FF272B33", textPrimary: "#FFF2F8FF", textSecondary: "#FFB8C8D8", onPrimary: "#FFFFFFFF", onBackground: "#FFFFFFFF", onSurface: "#FFFFFFFF", onSurfaceVariant: null, primaryContainer: null, onPrimaryContainer: null, secondaryContainer: null, onSecondaryContainer: null, onTertiary: null, outline: "#FF30343D", error: "#FFE53935", specialControlActive: "#FF08202A", analyzer: null }, gradients: { playerStart: "#FF142943", playerEnd: "#FF091421" } },
    { id: "SYSTEM", category: "GENERAL", order: 2, dynamic: true, name: { es: "Colores del sistema", en: "System colors" }, description: { es: "Colores dinámicos del sistema; la muestra usa el fallback BassForge.", en: "Dynamic system colors; the preview uses the BassForge fallback." }, colors: { primary: null, secondary: null, tertiary: null, accent: null, background: null, surface: null, surfaceElevated: null, surfaceVariant: null, textPrimary: "#FFF2F8FF", textSecondary: "#FFB8C8D8", onPrimary: null, onBackground: null, onSurface: null, onSurfaceVariant: null, primaryContainer: null, onPrimaryContainer: null, secondaryContainer: null, onSecondaryContainer: null, onTertiary: null, outline: null, error: null, specialControlActive: "#FF08202A", analyzer: null }, gradients: { playerStart: "#FF142943", playerEnd: "#FF091421" } },
    { id: "NEON_PURPLE", category: "GENERAL", order: 3, dynamic: false, name: { es: "Morado neón", en: "Neon purple" }, description: { es: "Acentos morados intensos con contraste cian.", en: "Intense purple accents with cyan contrast." }, colors: { primary: "#FF8B5CF6", secondary: "#FF22D3EE", tertiary: "#FFC084FC", accent: "#FF22D3EE", background: "#FF100B1A", surface: "#FF1A1028", surfaceElevated: null, surfaceVariant: "#FF2D1F43", textPrimary: "#FFF7F2FF", textSecondary: "#FFD8C9ED", onPrimary: "#FFFFFFFF", onBackground: "#FFF7F2FF", onSurface: "#FFF7F2FF", onSurfaceVariant: "#FFD8C9ED", primaryContainer: "#FF4C1D95", onPrimaryContainer: "#FFEDE9FE", secondaryContainer: "#FF164E63", onSecondaryContainer: "#FFCFFAFE", onTertiary: "#FF260047", outline: "#FFA78BFA", error: "#FFE53935", specialControlActive: "#FF4C1D95", analyzer: null }, gradients: { playerStart: "#FF2D1F43", playerEnd: "#FF100B1A" } },
    { id: "EMERALD", category: "GENERAL", order: 4, dynamic: false, name: { es: "Esmeralda", en: "Emerald" }, description: { es: "Acentos verdes y teal de baja luminosidad.", en: "Low-luminance green and teal accents." }, colors: { primary: "#FF10B981", secondary: "#FF14B8A6", tertiary: "#FF34D399", accent: "#FF14B8A6", background: "#FF071511", surface: "#FF0D211B", surfaceElevated: null, surfaceVariant: "#FF17332A", textPrimary: "#FFE8FFF5", textSecondary: "#FFB7D8C9", onPrimary: "#FF001B12", onBackground: "#FFE8FFF5", onSurface: "#FFE8FFF5", onSurfaceVariant: "#FFB7D8C9", primaryContainer: "#FF064E3B", onPrimaryContainer: "#FFA7F3D0", secondaryContainer: "#FF115E59", onSecondaryContainer: "#FFCCFBF1", onTertiary: "#FF002114", outline: "#FF6EE7B7", error: "#FFE53935", specialControlActive: "#FF064E3B", analyzer: null }, gradients: { playerStart: "#FF17332A", playerEnd: "#FF071511" } },
    { id: "AMBER", category: "GENERAL", order: 5, dynamic: false, name: { es: "Ámbar", en: "Amber" }, description: { es: "Acentos ámbar cálidos para una interfaz profunda.", en: "Warm amber accents for a deep interface." }, colors: { primary: "#FFF59E0B", secondary: "#FFFB923C", tertiary: "#FFFCD34D", accent: "#FFFB923C", background: "#FF181008", surface: "#FF271A0C", surfaceElevated: null, surfaceVariant: "#FF3A2815", textPrimary: "#FFFFF8ED", textSecondary: "#FFE8CBA2", onPrimary: "#FF261500", onBackground: "#FFFFF8ED", onSurface: "#FFFFF8ED", onSurfaceVariant: "#FFE8CBA2", primaryContainer: "#FF78350F", onPrimaryContainer: "#FFFFEDD5", secondaryContainer: "#FF9A3412", onSecondaryContainer: "#FFFFEDD5", onTertiary: "#FF241A00", outline: "#FFFCD34D", error: "#FFE53935", specialControlActive: "#FF78350F", analyzer: null }, gradients: { playerStart: "#FF3A2815", playerEnd: "#FF181008" } },
    { id: "RUBY", category: "GENERAL", order: 6, dynamic: false, name: { es: "Rojo rubí", en: "Ruby red" }, description: { es: "Acentos rubí y rosa sobre superficies oscuras.", en: "Ruby and pink accents over dark surfaces." }, colors: { primary: "#FFE11D48", secondary: "#FFFB7185", tertiary: "#FFF9A8D4", accent: "#FFFB7185", background: "#FF180A10", surface: "#FF2A111A", surfaceElevated: null, surfaceVariant: "#FF421A29", textPrimary: "#FFFFF1F4", textSecondary: "#FFECC2CE", onPrimary: "#FFFFF1F2", onBackground: "#FFFFF1F4", onSurface: "#FFFFF1F4", onSurfaceVariant: "#FFECC2CE", primaryContainer: "#FF881337", onPrimaryContainer: "#FFFFE4E6", secondaryContainer: "#FF9F1239", onSecondaryContainer: "#FFFFE4E6", onTertiary: "#FF3B0725", outline: "#FFFDA4AF", error: "#FFE53935", specialControlActive: "#FF881337", analyzer: null }, gradients: { playerStart: "#FF421A29", playerEnd: "#FF180A10" } },
    { id: "AMOLED", category: "AMOLED", order: 7, dynamic: false, name: { es: "Negro AMOLED", en: "AMOLED black" }, description: { es: "Negro puro. Aurora conserva sus halos si está activada.", en: "Pure black. Aurora keeps its glows when enabled." }, colors: { primary: "#FF1565C0", secondary: "#FF00C2FF", tertiary: null, accent: "#FF00C2FF", background: "#FF000000", surface: "#FF080808", surfaceElevated: null, surfaceVariant: "#FF121212", textPrimary: "#FFF2F8FF", textSecondary: "#FFB8C8D8", onPrimary: "#FFFFFFFF", onBackground: "#FFFFFFFF", onSurface: "#FFFFFFFF", onSurfaceVariant: null, primaryContainer: null, onPrimaryContainer: null, secondaryContainer: null, onSecondaryContainer: null, onTertiary: null, outline: "#FF202020", error: "#FFE53935", specialControlActive: "#FF08202A", analyzer: null }, gradients: { playerStart: "#FF142943", playerEnd: "#FF091421" } },
    { id: "AMOLED_RUBY", category: "AMOLED", order: 8, dynamic: false, name: { es: "AMOLED rubí", en: "AMOLED ruby" }, description: { es: "Negro AMOLED con acentos rubí.", en: "AMOLED black with ruby accents." }, colors: { primary: "#FFE11D48", secondary: "#FFFB7185", tertiary: "#FFF9A8D4", accent: "#FFFB7185", background: "#FF000000", surface: "#FF080808", surfaceElevated: null, surfaceVariant: "#FF121212", textPrimary: "#FFF2F8FF", textSecondary: "#FFB8C8D8", onPrimary: "#FFFFF1F2", onBackground: "#FFFFFFFF", onSurface: "#FFFFFFFF", onSurfaceVariant: null, primaryContainer: "#FF881337", onPrimaryContainer: "#FFFFE4E6", secondaryContainer: "#FF9F1239", onSecondaryContainer: "#FFFFE4E6", onTertiary: "#FF3B0725", outline: "#FF202020", error: "#FFE53935", specialControlActive: "#FF881337", analyzer: null }, gradients: { playerStart: "#FF142943", playerEnd: "#FF091421" } },
    { id: "AMOLED_AMBER", category: "AMOLED", order: 9, dynamic: false, name: { es: "AMOLED ámbar", en: "AMOLED amber" }, description: { es: "Negro AMOLED con acentos ámbar.", en: "AMOLED black with amber accents." }, colors: { primary: "#FFF59E0B", secondary: "#FFFB923C", tertiary: "#FFFCD34D", accent: "#FFFB923C", background: "#FF000000", surface: "#FF080808", surfaceElevated: null, surfaceVariant: "#FF121212", textPrimary: "#FFF2F8FF", textSecondary: "#FFB8C8D8", onPrimary: "#FF261500", onBackground: "#FFFFFFFF", onSurface: "#FFFFFFFF", onSurfaceVariant: null, primaryContainer: "#FF78350F", onPrimaryContainer: "#FFFFEDD5", secondaryContainer: "#FF9A3412", onSecondaryContainer: "#FFFFEDD5", onTertiary: "#FF241A00", outline: "#FF202020", error: "#FFE53935", specialControlActive: "#FF78350F", analyzer: null }, gradients: { playerStart: "#FF142943", playerEnd: "#FF091421" } },
    { id: "AMOLED_EMERALD", category: "AMOLED", order: 10, dynamic: false, name: { es: "AMOLED esmeralda", en: "AMOLED emerald" }, description: { es: "Negro AMOLED con acentos esmeralda.", en: "AMOLED black with emerald accents." }, colors: { primary: "#FF10B981", secondary: "#FF14B8A6", tertiary: "#FF34D399", accent: "#FF14B8A6", background: "#FF000000", surface: "#FF080808", surfaceElevated: null, surfaceVariant: "#FF121212", textPrimary: "#FFF2F8FF", textSecondary: "#FFB8C8D8", onPrimary: "#FF001B12", onBackground: "#FFFFFFFF", onSurface: "#FFFFFFFF", onSurfaceVariant: null, primaryContainer: "#FF064E3B", onPrimaryContainer: "#FFA7F3D0", secondaryContainer: "#FF115E59", onSecondaryContainer: "#FFCCFBF1", onTertiary: "#FF002114", outline: "#FF202020", error: "#FFE53935", specialControlActive: "#FF064E3B", analyzer: null }, gradients: { playerStart: "#FF142943", playerEnd: "#FF091421" } },
    { id: "AMOLED_NEON_PURPLE", category: "AMOLED", order: 11, dynamic: false, name: { es: "AMOLED morado neón", en: "AMOLED neon purple" }, description: { es: "Negro AMOLED con acentos morado neón.", en: "AMOLED black with neon purple accents." }, colors: { primary: "#FF8B5CF6", secondary: "#FF22D3EE", tertiary: "#FFC084FC", accent: "#FF22D3EE", background: "#FF000000", surface: "#FF080808", surfaceElevated: null, surfaceVariant: "#FF121212", textPrimary: "#FFF2F8FF", textSecondary: "#FFB8C8D8", onPrimary: "#FFFFFFFF", onBackground: "#FFFFFFFF", onSurface: "#FFFFFFFF", onSurfaceVariant: null, primaryContainer: "#FF4C1D95", onPrimaryContainer: "#FFEDE9FE", secondaryContainer: "#FF164E63", onSecondaryContainer: "#FFCFFAFE", onTertiary: "#FF260047", outline: "#FF202020", error: "#FFE53935", specialControlActive: "#FF4C1D95", analyzer: null }, gradients: { playerStart: "#FF142943", playerEnd: "#FF091421" } }
  ];

  var sourceReferences = {
    BASSFORGE: ["ui/theme/BassForgePaletteCatalog.kt:72-115", "ui/theme/Color.kt:9-52"],
    SYSTEM: ["ui/theme/Theme.kt:22-58", "domain/settings/model/LibrarySettings.kt:8-12", "features/settings/ui/components/BFAppThemeSheet.kt:225-236"],
    NEON_PURPLE: ["ui/theme/BassForgePaletteCatalog.kt:117-137"],
    EMERALD: ["ui/theme/BassForgePaletteCatalog.kt:138-158"],
    AMBER: ["ui/theme/BassForgePaletteCatalog.kt:159-179"],
    RUBY: ["ui/theme/BassForgePaletteCatalog.kt:180-201"],
    AMOLED: ["ui/theme/BassForgePaletteCatalog.kt:57-70,202-207", "ui/theme/Color.kt:27-29"],
    AMOLED_RUBY: ["ui/theme/BassForgePaletteCatalog.kt:209-212,342-370"],
    AMOLED_AMBER: ["ui/theme/BassForgePaletteCatalog.kt:214-217,342-370"],
    AMOLED_EMERALD: ["ui/theme/BassForgePaletteCatalog.kt:219-222,342-370"],
    AMOLED_NEON_PURPLE: ["ui/theme/BassForgePaletteCatalog.kt:224-227,342-370"]
  };

  var analyzerStyles = [
    { id: "CLASSIC", name: { es: "Clásico", en: "Classic" }, description: { es: "Curvas técnicas claras y equilibradas.", en: "Clear, balanced technical curves." } },
    { id: "NEON", name: { es: "Neón", en: "Neon" }, description: { es: "Trazos luminosos con mayor profundidad visual.", en: "Luminous traces with greater visual depth." } },
    { id: "BARS", name: { es: "Relleno", en: "Fill" }, description: { es: "Relleno continuo de la señal restaurada con la original superpuesta.", en: "Continuous restored-signal fill with the original overlaid." } },
    { id: "SEGMENTED_BARS", name: { es: "Barras", en: "Bars" }, description: { es: "Columnas segmentadas que responden a la energía de cada banda.", en: "Segmented columns that respond to the energy in each band." } }
  ];

  var audioLabControlStyles = [
    { id: "DEFAULT", name: { es: "Default", en: "Default" }, description: { es: "Conserva los controles originales de BassForge.", en: "Keeps the original BassForge controls." } },
    { id: "TOUCH_ARCS", name: { es: "Arcos táctiles", en: "Touch arcs" }, description: { es: "Arcos semicirculares con lectura central del valor.", en: "Semicircular arcs with a centered value readout." } },
    { id: "HYBRID_CARDS", name: { es: "Tarjetas híbridas", en: "Hybrid cards" }, description: { es: "Tarjetas individuales con valor y ajuste deslizante.", en: "Individual cards with a value and slider control." } }
  ];

  var equalizerStyles = [
    { id: "CLASSIC", name: { es: "Clásico", en: "Classic" }, description: { es: "Muestra las cinco bandas a la vez.", en: "Show all five bands at once." }, bands: ["64 Hz", "250 Hz", "1 kHz", "4 kHz", "16 kHz"], rangeDb: { min: -6, max: 6 } },
    { id: "BAND_SELECTOR", name: { es: "Selector de banda", en: "Band selector" }, description: { es: "Selecciona una banda y ajusta su nivel.", en: "Select one band and adjust its level." }, bands: ["64 Hz", "250 Hz", "1 kHz", "4 kHz", "16 kHz"], rangeDb: { min: -6, max: 6 } }
  ];

  global.BassForgeThemeCatalog = {
    source: source,
    themes: themes.map(function (theme) {
      return {
        id: theme.id,
        category: theme.category,
        order: theme.order,
        dynamic: theme.dynamic,
        name: theme.name,
        description: theme.description,
        colors: convertColors(theme.colors),
        gradients: convertColors(theme.gradients),
        sourceReferences: sourceReferences[theme.id] || []
      };
    }),
    analyzerStyles: analyzerStyles.map(function (style) {
      return Object.assign({}, style, { sourceReferences: ["domain/settings/model/LibrarySettings.kt:38-47", "features/audiolab/ui/components/BFBassSpectrumAnalyzer.kt"] });
    }),
    audioLabControlStyles: audioLabControlStyles.map(function (style) {
      return Object.assign({}, style, { sourceReferences: ["domain/settings/model/LibrarySettings.kt:81-85", "features/audiolab/ui/components/BFBassRestorationCard.kt", "features/settings/ui/components/BFBassRestorationControlStyleSheet.kt"] });
    }),
    equalizerStyles: equalizerStyles.map(function (style) {
      return Object.assign({}, style, { sourceReferences: ["domain/settings/model/LibrarySettings.kt:50-52", "features/audiolab/ui/components/BFEqualizerSheet.kt", "media/dsp/AudioLabProcessorController.kt:194-195"] });
    }),
    argbToCss: argbToCss
  };
}(window));
