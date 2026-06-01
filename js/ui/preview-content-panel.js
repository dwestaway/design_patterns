(function (PS) {
  "use strict";
  var dom=PS.ui.dom,controls=PS.ui.controls;
  function create(store,snapshot) {
    var preview=snapshot.scene.preview,root=dom.el("div",{className:"list"});
    function update(key,value,gesture) { if(gesture)store.updateDuringGesture(function(next){next.preview[key]=value;}); else if(document.activeElement && document.activeElement.type==="color") store.endGesture(); else store.update(function(next){next.preview[key]=value;}); }
    root.appendChild(controls.field({label:"Template",type:"select",options:[{label:"None",value:"none"},{label:"Hero",value:"hero"},{label:"Text block",value:"text"},{label:"Cards",value:"cards"}]},preview.type,function(value){update("type",value,false);}));
    root.appendChild(controls.field({label:"Heading",type:"text"},preview.heading,function(value){update("heading",value,false);}));
    root.appendChild(controls.field({label:"Body",type:"text"},preview.body,function(value){update("body",value,false);}));
    root.appendChild(controls.field({label:"CTA",type:"text"},preview.cta,function(value){update("cta",value,false);}));
    root.appendChild(controls.field({label:"Align",type:"select",options:[{label:"Left",value:"left"},{label:"Center",value:"center"}]},preview.align,function(value){update("align",value,false);}));
    root.appendChild(controls.field({label:"Text color",type:"color"},preview.color,function(value,gesture){update("color",value,gesture);}));
    root.appendChild(dom.el("p",{className:"meta",text:"Preview only. This content is excluded from exported pattern code."}));
    return root;
  }
  PS.ui.previewContentPanel={ create:create };
})(window.PatternStudio);

