(function (PS) {
  "use strict";
  var dom=PS.ui.dom, icons=PS.ui.icons;
  function button(name,label,onClick,disabled) { var node=dom.el("button",{type:"button",className:"icon-button","aria-label":label,title:label,onClick:onClick}); node.innerHTML=icons.icon(name);node.disabled=!!disabled;return node; }
  function create(store) {
    var root=document.getElementById("toolbar");
    function render(snapshot) {
      dom.clear(root);
      root.appendChild(button(snapshot.paused?"play":"pause",snapshot.paused?"Resume animation":"Pause animation",function(){store.togglePaused();}));
      root.appendChild(button("random","Randomize seeds",function(){store.update(function(next){next.background.seed=Math.floor(Math.random()*9999)+1;next.layers.forEach(function(layer){layer.seed=Math.floor(Math.random()*9999)+1;});});}));
      root.appendChild(button("undo","Undo",function(){store.undo();},!snapshot.canUndo));
      root.appendChild(button("redo","Redo",function(){store.redo();},!snapshot.canRedo));
      root.appendChild(button("reset","Reset scene",function(){store.reset();}));
      root.appendChild(button("eye","Toggle preview content",function(){store.update(function(next){next.preview.type=next.preview.type==="none"?"hero":"none";});}));
      root.appendChild(button("panel",snapshot.sidebarHidden?"Show sidebar":"Hide sidebar",function(){store.toggleSidebar();}));
    }
    store.subscribe(render);render(store.getSnapshot());
  }
  PS.ui.toolbar={ create:create };
})(window.PatternStudio);

