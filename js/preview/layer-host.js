(function (PS) {
  "use strict";
  function create(root, scheduler) {
    var mounted = {};
    function remove(id) {
      if (!mounted[id]) return;
      mounted[id].instance.destroy();
      mounted[id].host.remove();
      delete mounted[id];
    }
    function mount(layer) {
      var host = document.createElement("div"), def = PS.effects.registry.get(layer.effectId);
      host.className = "pattern-layer";
      host.dataset.layerId = layer.id;
      root.appendChild(host);
      mounted[layer.id] = { host:host, def:def, instance:def.previewRenderer.mount(layer, host, scheduler) };
    }
    function update(scene) {
      var active = {};
      scene.layers.forEach(function (layer, index) {
        var renderLayer = PS.core.utils.clone(layer);
        renderLayer.params.speed = Number(renderLayer.params.speed || 1) * scene.background.masterSpeed;
        active[layer.id] = true;
        var entry = mounted[layer.id];
        if (!entry || entry.def.id !== layer.effectId) { remove(layer.id); mount(renderLayer); entry = mounted[layer.id]; }
        entry.host.style.display = layer.enabled ? "block" : "none";
        entry.host.style.opacity = String(layer.opacity * scene.background.intensity);
        entry.host.style.mixBlendMode = layer.blendMode;
        entry.host.style.zIndex = String(index);
        entry.instance.update(renderLayer);
      });
      Object.keys(mounted).forEach(function (id) { if (!active[id]) remove(id); });
    }
    return { update:update, destroy:function () { Object.keys(mounted).forEach(remove); } };
  }
  PS.preview.layerHost = { create:create };
})(window.PatternStudio);
