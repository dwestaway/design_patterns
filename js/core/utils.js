(function (PS) {
  "use strict";
  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }
  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value)));
  }
  function uid(prefix) {
    return (prefix || "id") + "-" + Math.random().toString(36).slice(2, 10);
  }
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
  function debounce(fn, delay) {
    var timer;
    return function () {
      var args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(null, args); }, delay);
    };
  }
  function byteSize(value) {
    return new Blob([String(value)]).size;
  }
  function download(filename, content, mime) {
    var url = URL.createObjectURL(new Blob([content], { type: mime || "text/plain" }));
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 0);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    return Promise.resolve();
  }
  function setPath(object, path, value) {
    var keys = path.split(".");
    var cursor = object;
    keys.slice(0, -1).forEach(function (key) { cursor = cursor[key]; });
    cursor[keys[keys.length - 1]] = value;
  }
  PS.core.utils = {
    clone: clone,
    clamp: clamp,
    uid: uid,
    escapeHtml: escapeHtml,
    debounce: debounce,
    byteSize: byteSize,
    download: download,
    copyText: copyText,
    setPath: setPath,
  };
})(window.PatternStudio);

