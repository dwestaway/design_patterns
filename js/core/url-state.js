(function (PS) {
  "use strict";
  function encode(scene) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(PS.core.schema.sanitizeScene(scene))))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function decode(hash) {
    if (!hash) return null;
    try {
      var encoded = hash.replace(/^#scene=/, "").replace(/-/g, "+").replace(/_/g, "/");
      while (encoded.length % 4) encoded += "=";
      return PS.core.schema.sanitizeScene(JSON.parse(decodeURIComponent(escape(atob(encoded)))));
    } catch (_error) { return null; }
  }
  function url(scene) {
    return window.location.href.split("#")[0] + "#scene=" + encode(scene);
  }
  PS.core.urlState = { encode: encode, decode: decode, url: url };
})(window.PatternStudio);
