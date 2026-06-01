(function (PS) {
  "use strict";
  var dom=PS.ui.dom, accordion=PS.ui.accordion, controls=PS.ui.controls, utils=PS.core.utils, icons=PS.ui.icons;
  function iconButton(name,label,onClick) { var b=dom.el("button",{type:"button",className:"icon-button","aria-label":label,onClick:onClick}); b.innerHTML=icons.icon(name); return b; }
  function create(store,codeModal) {
    var root=document.getElementById("sidebar"),scroll=dom.el("div",{className:"sidebar__scroll"}),lastSnapshot;
    root.append(scroll);
    function savedPanel() {
      var box=dom.el("div",{className:"list"}),saves=PS.core.persistence.list(),file=dom.el("input",{type:"file",accept:"application/json",style:"display:none"});
      file.addEventListener("change",function(){var reader=new FileReader();reader.onload=function(){try{store.replace(JSON.parse(reader.result));PS.ui.toast("Scene imported.");}catch(_error){PS.ui.toast("Invalid scene JSON.");}};if(file.files[0])reader.readAsText(file.files[0]);});
      box.append(file,controls.button("Import scene JSON",function(){file.click();},"ghost"),controls.button("Download current JSON",function(){utils.download("pattern-studio-scene.json",JSON.stringify(store.getScene(),null,2),"application/json");},"ghost"));
      if(!saves.length)box.appendChild(dom.el("p",{className:"empty",text:"No local saves yet."}));
      saves.forEach(function(save){
        var item=dom.el("div",{className:"list-item"}),main=dom.el("button",{type:"button",className:"list-item__main",onClick:function(){store.replace(save.scene);}},[dom.el("span",{className:"list-item__title",text:save.scene.name}),dom.el("span",{className:"list-item__meta",text:new Date(save.savedAt).toLocaleDateString()})]);
        item.append(main,iconButton("edit","Rename saved scene",function(){var name=prompt("Rename saved scene",save.scene.name);if(name){PS.core.persistence.rename(save.id,name);render(store.getSnapshot());}}),iconButton("trash","Delete saved scene",function(){PS.core.persistence.remove(save.id);render(store.getSnapshot());}));
        box.appendChild(item);
      }); return box;
    }
    function render(snapshot) {
      lastSnapshot=snapshot;
      root.classList.toggle("is-hidden",snapshot.sidebarHidden);
      var active=document.activeElement;
      var skipTypes=["range","color","text","checkbox","select"];
      if(active && root.contains(active) && skipTypes.indexOf(active.type)>=0) return;
      var scrollTop=scroll.scrollTop;
      dom.clear(scroll);
      scroll.append(
        accordion.create("Presets",PS.ui.presetsPanel.create(store),true),
        accordion.create("Layers",PS.ui.layersPanel.create(store,snapshot),true),
        accordion.create("Selected Layer",PS.ui.layersPanel.createSelected(store,snapshot),true),
        accordion.create("Background",PS.ui.backgroundPanel.create(store,snapshot),true),
        accordion.create("Preview Content",PS.ui.previewContentPanel.create(store,snapshot),false),
        accordion.create("Saved Scenes",savedPanel(),false)
      );
      var score=snapshot.scene.layers.reduce(function(total,layer){return total+Number(layer.params.density||0);},0);
      if(score>PS.core.config.denseWarningScore)scroll.prepend(dom.el("p",{className:"warning",text:"Dense composition. Consider lowering layer density before export."}));
      scroll.scrollTop=scrollTop;
    }
    var footer=dom.el("footer",{className:"sidebar__footer"},[
      controls.button("Save",function(){var name=prompt("Save scene as",store.getScene().name);if(name){PS.core.persistence.save(store.getScene(),name);PS.ui.toast("Saved locally.");render(store.getSnapshot());}}),
      controls.button("Share",function(){var url=PS.core.urlState.url(store.getScene());location.hash=url.split("#")[1];utils.copyText(url).then(function(){PS.ui.toast(location.protocol==="file:"?"Copied local URL. Use JSON export to share with others.":"Share URL copied.");});}),
      controls.button("Export",function(){codeModal.open();},"primary")
    ]);
    root.appendChild(footer);store.subscribe(render);render(store.getSnapshot());
    return { render:function(){render(lastSnapshot||store.getSnapshot());} };
  }
  PS.ui.sidebar={ create:create };
})(window.PatternStudio);
