(function (PS) {
  "use strict";
  var dom=PS.ui.dom;
  function create(store) {
    var root=dom.el("div",{className:"list"});
    PS.scenes.presets.forEach(function(scene){
      root.appendChild(dom.el("button",{type:"button",className:"list-item",onClick:function(){store.replace(PS.scenes.clone(scene));}},[
        dom.el("span",{className:"list-item__main"},[dom.el("span",{className:"list-item__title",text:scene.name}),dom.el("span",{className:"list-item__meta",text:scene.layers.length+" layers"})])
      ]));
    });
    root.appendChild(dom.el("p",{className:"section-label",text:"Add individual effect"}));
    var select=dom.el("select");
    PS.effects.registry.all().forEach(function(effect){select.appendChild(dom.el("option",{value:effect.id,text:effect.family+" · "+effect.name}));});
    root.appendChild(select);
    root.appendChild(PS.ui.controls.button("Add effect",function(){if(!store.addLayer(PS.scenes.layer(select.value))) PS.ui.toast("Layer limit reached.");},"primary"));
    return root;
  }
  PS.ui.presetsPanel={ create:create };
})(window.PatternStudio);

