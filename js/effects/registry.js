(function (PS) {
  "use strict";
  var effects = [];
  function register(def) {
    def.controls = def.controls || [];
    def.defaults = def.defaults || {};
    def.previewRenderer = def.previewRenderer || { mount: function (layer, host, scheduler) {
      if (def.renderer === "canvas") return PS.effects.canvas.mount(def, layer, host, scheduler);
      host.innerHTML = PS.effects.svg.render(def, layer);
      return { update: function (next) { host.innerHTML = PS.effects.svg.render(def, next); }, setPaused: function () {}, destroy: function () { host.innerHTML = ""; } };
    }};
    def.exporter = def.exporter || function (layer) { return { effectId: def.id, layer: layer }; };
    effects.push(def);
  }
  function get(id) { return effects.find(function (item) { return item.id === id; }) || effects[0]; }
  function controls(extra) {
    return [
      { key:"color", label:"Color", type:"color" },
      { key:"density", label:"Density", type:"range", min:10, max:100, step:1 },
      { key:"speed", label:"Speed", type:"range", min:.2, max:3, step:.1 },
      { key:"size", label:"Scale", type:"range", min:.5, max:2, step:.1 },
      { key:"blur", label:"Blur", type:"range", min:0, max:12, step:1 },
    ].concat(extra || []);
  }
  function define(id, name, family, description, renderer, defaults, extraControls) {
    register({ id:id, name:name, family:family, description:description, renderer:renderer || "svg", defaults:Object.assign({ color:"#8ec5ff", density:50, speed:1, size:1, blur:0 }, defaults || {}), controls:controls(extraControls) });
  }
  PS.effects.registry = { register:register, define:define, get:get, all:function(){ return effects.slice(); }, first:function(){ return effects[0]; } };
})(window.PatternStudio);

