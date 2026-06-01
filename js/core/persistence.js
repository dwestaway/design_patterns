(function (PS) {
  "use strict";
  var key = PS.core.config.savesKey;
  function list() {
    try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch (_error) { return []; }
  }
  function write(items) {
    localStorage.setItem(key, JSON.stringify(items));
    return items;
  }
  function save(scene, name) {
    var items = list();
    items.unshift({ id: PS.core.utils.uid("save"), savedAt: new Date().toISOString(), scene: PS.core.schema.sanitizeScene(Object.assign({}, scene, { name: name || scene.name })) });
    return write(items.slice(0, 30));
  }
  function remove(id) { return write(list().filter(function (item) { return item.id !== id; })); }
  function rename(id, name) {
    return write(list().map(function (item) {
      if (item.id === id) item.scene.name = String(name || item.scene.name).slice(0, 80);
      return item;
    }));
  }
  PS.core.persistence = { list: list, save: save, remove: remove, rename: rename };
})(window.PatternStudio);

