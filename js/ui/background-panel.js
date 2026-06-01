(function (PS) {
  "use strict";
  var dom=PS.ui.dom, controls=PS.ui.controls;
  function create(store,snapshot) {
    var bg=snapshot.scene.background,root=dom.el("div",{className:"list"});
    function change(key,value,gesture){if(gesture)store.updateDuringGesture(function(next){next.background[key]=value;});else store.endGesture();}
    root.appendChild(controls.field({label:"Color",type:"color"},bg.color,function(value,gesture){change("color",value,gesture);}));
    root.appendChild(controls.field({label:"Transparent",type:"toggle"},bg.transparent,function(value){store.update(function(next){next.background.transparent=value;});}));
    root.appendChild(controls.field({label:"Master speed",type:"range",min:.2,max:3,step:.1},bg.masterSpeed,function(value,gesture){change("masterSpeed",value,gesture);}));
    root.appendChild(controls.field({label:"Intensity",type:"range",min:.2,max:2,step:.1},bg.intensity,function(value,gesture){change("intensity",value,gesture);}));
    root.appendChild(controls.field({label:"Seed",type:"range",min:1,max:9999,step:1},bg.seed,function(value,gesture){change("seed",value,gesture);}));
    root.appendChild(controls.field({label:"Sizing",type:"select",options:[{label:"Full viewport",value:"viewport"},{label:"Fill parent",value:"parent"}]},bg.sizing,function(value){store.update(function(next){next.background.sizing=value;});}));
    return root;
  }
  PS.ui.backgroundPanel={ create:create };
})(window.PatternStudio);

