(function (PS) {
  "use strict";
  var utils = PS.core.utils;
  var config = PS.core.config;
  function create(initialScene) {
    var state = PS.core.schema.sanitizeScene(initialScene);
    var initial = utils.clone(state);
    var selectedLayerId = state.layers[0] ? state.layers[0].id : null;
    var paused = false;
    var sidebarHidden = false;
    var subscribers = [];
    var history = PS.core.history.create(config.maxHistory);
    var gestureStart = null;
    function emit() { subscribers.forEach(function (fn) { fn(api.getSnapshot()); }); }
    function mutate(mutator, options) {
      options = options || {};
      if (!options.skipHistory) history.push(state);
      var next = utils.clone(state);
      mutator(next);
      state = PS.core.schema.sanitizeScene(next);
      if (!state.layers.some(function (layer) { return layer.id === selectedLayerId; })) selectedLayerId = state.layers[0] ? state.layers[0].id : null;
      emit();
    }
    var api = {
      subscribe: function (fn) { subscribers.push(fn); return function () { subscribers = subscribers.filter(function (item) { return item !== fn; }); }; },
      getScene: function () { return utils.clone(state); },
      getSnapshot: function () { return { scene: api.getScene(), selectedLayerId: selectedLayerId, paused: paused, sidebarHidden: sidebarHidden, canUndo: history.canUndo(), canRedo: history.canRedo() }; },
      replace: function (scene) { history.push(state); state = PS.core.schema.sanitizeScene(scene); selectedLayerId = state.layers[0] ? state.layers[0].id : null; emit(); },
      reset: function () { history.push(state); state = utils.clone(initial); selectedLayerId = state.layers[0] ? state.layers[0].id : null; emit(); },
      undo: function () { state = history.undo(state); emit(); },
      redo: function () { state = history.redo(state); emit(); },
      beginGesture: function () { if (!gestureStart) gestureStart = utils.clone(state); },
      endGesture: function () { if (gestureStart) { history.push(gestureStart); gestureStart = null; emit(); } },
      update: function (mutator, options) { mutate(mutator, options); },
      updateDuringGesture: function (mutator) { api.beginGesture(); mutate(mutator, { skipHistory: true }); },
      selectLayer: function (id) { selectedLayerId = id; emit(); },
      togglePaused: function () { paused = !paused; emit(); },
      toggleSidebar: function () { sidebarHidden = !sidebarHidden; emit(); },
      addLayer: function (layer) { if (state.layers.length >= config.maxLayers) return false; mutate(function (next) { next.layers.push(layer); }); selectedLayerId = layer.id; emit(); return true; },
    };
    return api;
  }
  PS.core.store = { create: create };
})(window.PatternStudio);

