(function (PS) {
  "use strict";
  test("schema clamps invalid values",function(){var scene=PS.scenes.defaultScene();scene.background.masterSpeed=999;scene.layers[0].opacity=-10;var safe=PS.core.schema.sanitizeScene(scene);equal(safe.background.masterSpeed,3);equal(safe.layers[0].opacity,0);});
  test("schema ignores unknown persisted fields",function(){var scene=PS.scenes.defaultScene();scene.unknown="remove";scene.layers[0].unknown="remove";var safe=PS.core.schema.sanitizeScene(scene);assert(!("unknown" in safe));assert(!("unknown" in safe.layers[0]));});
  test("schema removes layers above limit",function(){var scene=PS.scenes.defaultScene();scene.layers.push(PS.scenes.layer("rain"),PS.scenes.layer("snow"));equal(PS.core.schema.sanitizeScene(scene).layers.length,3);});
})(window.PatternStudio);

