(function (PS) {
  "use strict";
  var dom=PS.ui.dom, icons=PS.ui.icons, utils=PS.core.utils;
  function iconButton(name,label,onClick) { var b=dom.el("button",{type:"button",className:"icon-button","aria-label":label,onClick:onClick}); b.innerHTML=icons.icon(name); return b; }
  function create(store, snapshot) {
    var root=dom.el("div",{className:"list"}), layers=snapshot.scene.layers;
    if(!layers.length) return dom.el("p",{className:"empty",text:"No layers yet. Choose an effect under Presets."});
    layers.forEach(function(layer,index){
      var effect=PS.effects.registry.get(layer.effectId), item=dom.el("div",{className:"list-item"+(layer.id===snapshot.selectedLayerId?" is-active":"")});
      var visible=dom.el("input",{type:"checkbox","aria-label":"Toggle "+effect.name}); visible.checked=layer.enabled;
      visible.addEventListener("change",function(){store.update(function(next){next.layers[index].enabled=visible.checked;});});
      var main=dom.el("button",{type:"button",className:"list-item__main",onClick:function(){store.selectLayer(layer.id);}},[dom.el("span",{className:"list-item__title",text:effect.name}),dom.el("span",{className:"list-item__meta",text:effect.family})]);
      item.append(visible,main);
      if(index>0)item.appendChild(iconButton("up","Move layer up",function(){store.update(function(next){var x=next.layers.splice(index,1)[0];next.layers.splice(index-1,0,x);});}));
      if(index<layers.length-1)item.appendChild(iconButton("down","Move layer down",function(){store.update(function(next){var x=next.layers.splice(index,1)[0];next.layers.splice(index+1,0,x);});}));
      item.appendChild(iconButton("duplicate","Duplicate layer",function(){var copy=utils.clone(layer);copy.id=utils.uid("layer");if(!store.addLayer(copy))PS.ui.toast("Layer limit reached.");}));
      item.appendChild(iconButton("trash","Delete layer",function(){store.update(function(next){next.layers.splice(index,1);});}));
      root.appendChild(item);
    });
    return root;
  }
  function updateValue(store, layerIndex, key, value, gesture) {
    if(gesture) store.updateDuringGesture(function(next){var layer=next.layers[layerIndex];if(layer.effectId==="animated-gradient")PS.effects.gradient.applyParam(layer.params,key,value);else layer.params[key]=value;});
    else store.endGesture();
  }
  function createSelected(store,snapshot) {
    var index=snapshot.scene.layers.findIndex(function(layer){return layer.id===snapshot.selectedLayerId;});
    if(index<0)return dom.el("p",{className:"empty",text:"Select a layer in the list above to edit it."});
    var layer=snapshot.scene.layers[index],effect=PS.effects.registry.get(layer.effectId),root=dom.el("div",{className:"list"});
    var picker=dom.el("select"); PS.effects.registry.all().forEach(function(item){var option=dom.el("option",{value:item.id,text:item.family+" · "+item.name});option.selected=item.id===layer.effectId;picker.appendChild(option);});
    picker.addEventListener("change",function(){store.update(function(next){var selected=next.layers[index];selected.effectId=picker.value;selected.params=utils.clone(PS.effects.registry.get(picker.value).defaults);});});
    root.appendChild(dom.el("label",{className:"field"},[dom.el("span",{className:"field__label",text:"Effect"}),picker]));
    root.appendChild(PS.ui.controls.field({key:"opacity",label:"Opacity",type:"range",min:0,max:1,step:.05},layer.opacity,function(value,gesture){if(gesture)store.updateDuringGesture(function(next){next.layers[index].opacity=value;});else store.endGesture();}));
    root.appendChild(PS.ui.controls.field({key:"blend",label:"Blend mode",type:"select",options:["normal","screen","multiply","overlay","lighten"].map(function(value){return{label:value,value:value};})},layer.blendMode,function(value){store.update(function(next){next.layers[index].blendMode=value;});}));
    effect.controls.forEach(function(def){root.appendChild(PS.ui.controls.field(def,layer.params[def.key],function(value,gesture){
      if(def.type==="range"||def.type==="color")updateValue(store,index,def.key,value,gesture);
      else store.update(function(next){
        var layer=next.layers[index];
        if(layer.effectId==="animated-gradient")PS.effects.gradient.applyParam(layer.params,def.key,value);else layer.params[def.key]=value;
      });
    }));});
    return root;
  }
  PS.ui.layersPanel={ create:create, createSelected:createSelected };
})(window.PatternStudio);
