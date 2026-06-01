(function (PS) {
  "use strict";
  test("export is standalone and dependency free",function(){var code=PS.export.codeGenerator.generate(PS.scenes.defaultScene(),false).combined;assert(code.indexOf("<!doctype html>")===0);assert(code.indexOf("https://")===-1);assert(code.indexOf("requestAnimationFrame")>0);});
  test("preview overlay content never leaks into export",function(){var scene=PS.scenes.defaultScene();scene.preview.heading="SECRET PREVIEW COPY";var code=PS.export.codeGenerator.generate(scene,false).combined;assert(code.indexOf("SECRET PREVIEW COPY")===-1);});
  test("every preset exports runnable code",function(){PS.scenes.presets.forEach(function(scene){var code=PS.export.codeGenerator.generate(scene,false);assert(code.bytes>1000);assert(code.combined.indexOf("<canvas")>0);});});
  test("animated gradient export includes offline radial runtime",function(){var scene=PS.scenes.presets.find(function(item){return item.name==="Gradient Bloom";}),code=PS.export.codeGenerator.generate(scene,false).combined;assert(code.indexOf("animated-gradient")>0);assert(code.indexOf("createRadialGradient")>0);assert(code.indexOf("https://")===-1);});
})(window.PatternStudio);
