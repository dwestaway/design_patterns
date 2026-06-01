(function (PS) {
  "use strict";
  var dom=PS.ui.dom;
  function create(store) {
    var root=dom.el("div",{className:"list"});
    root.appendChild(dom.el("p",{className:"section-label",text:"Curated scene"}));
    var sceneSelect=dom.el("select",{"aria-label":"Curated scene"});
    PS.scenes.presets.forEach(function(scene,index){var option=dom.el("option",{value:String(index),text:scene.name+" · "+scene.layers.length+" layers"});option.selected=scene.name===store.getScene().name;sceneSelect.appendChild(option);});
    root.appendChild(sceneSelect);
    root.appendChild(PS.ui.controls.button("Load preset",function(){store.replace(PS.scenes.clone(PS.scenes.presets[Number(sceneSelect.value)]));},"primary"));
    root.appendChild(dom.el("p",{className:"section-label",text:"Add individual effect"}));
    var select=dom.el("select",{"aria-label":"Individual effect"});
    PS.effects.registry.all().forEach(function(effect){select.appendChild(dom.el("option",{value:effect.id,text:effect.family+" · "+effect.name}));});
    root.appendChild(select);
    root.appendChild(PS.ui.controls.button("Add effect",function(){if(!store.addLayer(PS.scenes.layer(select.value))) PS.ui.toast("Layer limit reached.");},"primary"));
    return root;
  }
  PS.ui.presetsPanel={ create:create };
})(window.PatternStudio);
