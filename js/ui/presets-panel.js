(function (PS) {
  "use strict";
  var dom=PS.ui.dom;
  function create(store) {
    var root=dom.el("div",{className:"list"});
    root.appendChild(dom.el("p",{className:"section-label",text:"Curated scene"}));
    var sceneSelect=dom.el("select",{"aria-label":"Curated scene"});
    PS.scenes.presets.forEach(function(scene,index){
      var option=dom.el("option",{value:String(index),text:scene.name+" · "+scene.layers.length+" layers"});
      if(scene.name===store.getScene().name) option.selected=true;
      sceneSelect.appendChild(option);
    });
    sceneSelect.addEventListener("change",function(){store.replace(PS.scenes.clone(PS.scenes.presets[Number(sceneSelect.value)]));});
    root.appendChild(sceneSelect);
    root.appendChild(dom.el("p",{className:"section-label",text:"Add effect"}));
    var effectSelect=dom.el("select",{"aria-label":"Add effect"});
    effectSelect.appendChild(dom.el("option",{value:"",text:"Choose an effect…",disabled:"",selected:""}));
    var byFamily={};
    PS.effects.registry.all().forEach(function(effect){(byFamily[effect.family]=byFamily[effect.family]||[]).push(effect);});
    Object.keys(byFamily).sort().forEach(function(family){
      var group=dom.el("optgroup",{label:family});
      byFamily[family].sort(function(a,b){return a.name.localeCompare(b.name);}).forEach(function(effect){
        group.appendChild(dom.el("option",{value:effect.id,text:effect.name}));
      });
      effectSelect.appendChild(group);
    });
    effectSelect.addEventListener("change",function(){
      if(!effectSelect.value) return;
      if(!store.addLayer(PS.scenes.layer(effectSelect.value))) PS.ui.toast("Layer limit reached.");
      effectSelect.value="";
    });
    root.appendChild(effectSelect);
    return root;
  }
  PS.ui.presetsPanel={ create:create };
})(window.PatternStudio);
