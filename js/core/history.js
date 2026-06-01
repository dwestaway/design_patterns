(function (PS) {
  "use strict";
  function create(max) {
    var past = [];
    var future = [];
    return {
      push: function (state) {
        past.push(PS.core.utils.clone(state));
        if (past.length > max) past.shift();
        future = [];
      },
      undo: function (current) {
        if (!past.length) return current;
        future.push(PS.core.utils.clone(current));
        return past.pop();
      },
      redo: function (current) {
        if (!future.length) return current;
        past.push(PS.core.utils.clone(current));
        return future.pop();
      },
      canUndo: function () { return past.length > 0; },
      canRedo: function () { return future.length > 0; },
      clear: function () { past = []; future = []; },
    };
  }
  PS.core.history = { create: create };
})(window.PatternStudio);

