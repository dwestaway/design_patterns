(function (PS) {
  "use strict";
  function create() {
    var tasks = [], paused = false, id;
    function tick(time) {
      if (!paused) tasks.slice().forEach(function (task) { task(time); });
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return {
      add:function (task) { tasks.push(task); return function () { tasks = tasks.filter(function (item) { return item !== task; }); }; },
      setPaused:function (value) { paused = value; },
      destroy:function () { cancelAnimationFrame(id); tasks = []; },
    };
  }
  PS.preview.scheduler = { create:create };
})(window.PatternStudio);

