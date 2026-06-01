(function (PS) {
  "use strict";
  /**
   * @typedef {Object} BackgroundConfig
   * @property {string} color
   * @property {boolean} transparent
   * @property {number} masterSpeed
   * @property {number} intensity
   * @property {number} seed
   * @property {"viewport"|"parent"} sizing
   */
  /**
   * @typedef {Object} LayerConfig
   * @property {string} id
   * @property {string} effectId
   * @property {boolean} enabled
   * @property {number} opacity
   * @property {string} blendMode
   * @property {number} seed
   * @property {Object<string, string|number|boolean>} params
   */
  /**
   * @typedef {Object} SceneDocument
   * @property {1} version
   * @property {string} name
   * @property {BackgroundConfig} background
   * @property {LayerConfig[]} layers
   * @property {Object} preview
   */
  var utils = PS.core.utils;
  var config = PS.core.config;
  var defaults = {
    background: { color: "#050818", transparent: false, masterSpeed: 1, intensity: 1, seed: 2048, sizing: "viewport" },
    preview: { type: "hero", heading: "Design beyond the expected.", body: "A lightweight animated background for modern interfaces.", cta: "Explore", align: "left", color: "#f4f4f4" },
  };
  function string(value, fallback) {
    return typeof value === "string" ? value : fallback;
  }
  function number(value, fallback, min, max) {
    var parsed = Number(value);
    return Number.isFinite(parsed) ? utils.clamp(parsed, min, max) : fallback;
  }
  function boolean(value, fallback) {
    return typeof value === "boolean" ? value : fallback;
  }
  function sanitizeLayer(layer) {
    var input = layer || {};
    var fallbackEffect = PS.effects.registry ? PS.effects.registry.first() : { id: "starfield", defaults: {} };
    var effect = PS.effects.registry ? PS.effects.registry.get(input.effectId) : fallbackEffect;
    var params = Object.assign({}, effect.defaults);
    (effect.controls || []).forEach(function (control) {
      if (!input.params || !(control.key in input.params)) return;
      var value = input.params[control.key];
      if (control.type === "range") params[control.key] = number(value, effect.defaults[control.key], control.min, control.max);
      else if (control.type === "toggle") params[control.key] = boolean(value, effect.defaults[control.key]);
      else if (control.type === "select") {
        params[control.key] = control.options.some(function (item) { return item.value === value; }) ? value : effect.defaults[control.key];
      } else params[control.key] = string(value, effect.defaults[control.key]);
    });
    return {
      id: string(input.id, utils.uid("layer")),
      effectId: effect.id,
      enabled: boolean(input.enabled, true),
      opacity: number(input.opacity, 1, 0, 1),
      blendMode: ["normal", "screen", "multiply", "overlay", "lighten"].indexOf(input.blendMode) >= 0 ? input.blendMode : "screen",
      seed: Math.round(number(input.seed, 1000, 1, 999999)),
      params: params,
    };
  }
  function sanitizeScene(scene) {
    var input = scene || {};
    var bg = input.background || {};
    var preview = input.preview || {};
    return {
      version: 1,
      name: string(input.name, "Untitled Scene").slice(0, 80),
      background: {
        color: string(bg.color, defaults.background.color),
        transparent: boolean(bg.transparent, false),
        masterSpeed: number(bg.masterSpeed, 1, 0.2, 3),
        intensity: number(bg.intensity, 1, 0.2, 2),
        seed: Math.round(number(bg.seed, 2048, 1, 999999)),
        sizing: bg.sizing === "parent" ? "parent" : "viewport",
      },
      layers: (Array.isArray(input.layers) ? input.layers : []).slice(0, config.maxLayers).map(sanitizeLayer),
      preview: {
        type: ["none", "hero", "text", "cards"].indexOf(preview.type) >= 0 ? preview.type : defaults.preview.type,
        heading: string(preview.heading, defaults.preview.heading).slice(0, 160),
        body: string(preview.body, defaults.preview.body).slice(0, 400),
        cta: string(preview.cta, defaults.preview.cta).slice(0, 60),
        align: preview.align === "center" ? "center" : "left",
        color: string(preview.color, defaults.preview.color),
      },
    };
  }
  PS.core.schema = { sanitizeScene: sanitizeScene, sanitizeLayer: sanitizeLayer, defaults: defaults };
})(window.PatternStudio);
