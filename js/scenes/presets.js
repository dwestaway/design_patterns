(function (PS) {
  "use strict";
  var utils = PS.core.utils;
  function layer(effectId, options) {
    options = options || {};
    var effect = PS.effects.registry.get(effectId);
    return {
      id: options.id || utils.uid("layer"),
      effectId: effect.id,
      enabled: options.enabled !== false,
      opacity: options.opacity == null ? 1 : options.opacity,
      blendMode: options.blendMode || "screen",
      seed: options.seed || Math.floor(Math.random() * 9000) + 1000,
      params: Object.assign({}, effect.defaults, options.params || {}),
    };
  }
  function scene(name, color, layers, preview) {
    return {
      version: 1,
      name: name,
      background: { color:color, transparent:false, masterSpeed:1, intensity:1, seed:2048, sizing:"viewport" },
      layers: layers,
      preview: Object.assign({ type:"hero", heading:"Design beyond the expected.", body:"A lightweight animated background for modern interfaces.", cta:"Explore", align:"left", color:"#f4f4f4" }, preview || {}),
    };
  }
  var presets = [
    scene("Deep Space","#050818",[layer("nebula-dust",{opacity:.58,seed:101}),layer("starfield",{opacity:.9,seed:102}),layer("constellation-drift",{opacity:.35,seed:103})],{heading:"Find your next horizon."}),
    scene("Meteor Shower","#030611",[layer("starfield",{opacity:.74,seed:201}),layer("shooting-stars",{opacity:.95,seed:202})],{heading:"Move at light speed."}),
    scene("Neon Matrix","#020905",[layer("matrix-rain",{opacity:.8,seed:301}),layer("scanline-grid",{opacity:.26,seed:302})],{heading:"Build the next system."}),
    scene("Aurora Night","#071427",[layer("aurora-ribbons",{opacity:.78,seed:401}),layer("starfield",{opacity:.5,seed:402})],{heading:"Quiet systems. Bright ideas."}),
    scene("Cyber Grid","#07091a",[layer("scanline-grid",{opacity:.5,seed:501}),layer("circuit-pulse",{opacity:.72,seed:502}),layer("data-particles",{opacity:.56,seed:503})],{heading:"Connected by design."}),
    scene("Rainy Night","#07131b",[layer("rain",{opacity:.76,seed:601}),layer("fireflies",{opacity:.24,seed:602})],{heading:"Make room for focus."}),
    scene("Calm Waves","#081d25",[layer("wave-lines",{opacity:.7,seed:701}),layer("aurora-ribbons",{opacity:.28,seed:702})],{heading:"Create a calmer rhythm."}),
  ];
  function clone(item) {
    var next = utils.clone(item);
    next.layers.forEach(function (entry) { entry.id = utils.uid("layer"); });
    return next;
  }
  PS.scenes = { presets:presets, layer:layer, clone:clone, defaultScene:function(){ return clone(presets[0]); } };
})(window.PatternStudio);

