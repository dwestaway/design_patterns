(function (PS) {
  "use strict";
  var snippets=PS.export.runtimeSnippets, utils=PS.core.utils;
  function minify(value) { return value.replace(/\s+/g," ").replace(/ ?([{};,:]) ?/g,"$1").trim(); }
  function generate(scene, compact) {
    var safe=PS.core.schema.sanitizeScene(scene), exportScene=PS.core.utils.clone(safe), css=snippets.css, html=snippets.html;
    delete exportScene.preview;
    var js=snippets.js.replace("__SCENE__",JSON.stringify(exportScene));
    if (compact) { js=minify(js); css=minify(css); html=minify(html); }
    var combined=["<!doctype html>","<html>","<head>","  <meta charset=\"UTF-8\">","  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">","  <title>"+utils.escapeHtml(safe.name)+"</title>","  <style>"+css+"</style>","</head>","<body>","  "+html,"  <script>"+js+"<\\/script>","</body>","</html>"].join(compact?"":"\n");
    return { html:html, css:css, js:js, combined:combined, bytes:utils.byteSize(combined) };
  }
  PS.export.codeGenerator={ generate:generate };
})(window.PatternStudio);
