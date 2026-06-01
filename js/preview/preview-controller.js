(function (PS) {
  "use strict";
  function create(store) {
    var preview=document.getElementById("preview"), studio=document.getElementById("studio");
    var scheduler=PS.preview.scheduler.create(), layers=PS.preview.layerHost.create(document.getElementById("layer-host"),scheduler), overlay=PS.preview.overlay.create(document.getElementById("preview-overlay"));
    function update(snapshot) {
      var scene=snapshot.scene;
      preview.style.backgroundColor=scene.background.transparent ? "transparent" : scene.background.color;
      studio.classList.toggle("is-paused",snapshot.paused);
      scheduler.setPaused(snapshot.paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      layers.update(scene); overlay.update(scene.preview);
    }
    var unsubscribe=store.subscribe(update); update(store.getSnapshot());
    return { destroy:function(){ unsubscribe(); scheduler.destroy(); layers.destroy(); } };
  }
  PS.preview.controller={ create:create };
})(window.PatternStudio);
