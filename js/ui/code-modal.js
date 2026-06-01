(function (PS) {
  "use strict";
  var dom=PS.ui.dom,controls=PS.ui.controls,utils=PS.core.utils,icons=PS.ui.icons;
  function create(store) {
    var root=document.getElementById("code-modal"),tab="combined",compact=false;
    function close(){root.classList.remove("is-open");root.setAttribute("aria-hidden","true");}
    function render() {
      var code=PS.export.codeGenerator.generate(store.getScene(),compact),dialog=dom.el("div",{className:"modal__dialog",role:"dialog","aria-modal":"true"});
      var header=dom.el("div",{className:"modal__header"},[dom.el("h2",{text:"Export code"}),controls.button("Close",close,"ghost")]);
      var tabs=dom.el("div",{className:"modal__tabs"});
      ["combined","html","css","js"].forEach(function(name){tabs.appendChild(dom.el("button",{type:"button",className:"modal__tab"+(tab===name?" is-active":""),text:name.toUpperCase(),onClick:function(){tab=name;render();}}));});
      var area=dom.el("textarea",{className:"code-view",readonly:"readonly","aria-label":"Generated "+tab+" code"});area.value=code[tab];
      var compactCheck=dom.el("input",{type:"checkbox"});compactCheck.checked=compact;compactCheck.addEventListener("change",function(){compact=compactCheck.checked;render();});
      var footer=dom.el("div",{className:"modal__footer"},[
        dom.el("label",{className:"field-row"},[compactCheck,dom.el("span",{text:"Minify output · "+code.bytes+" bytes"})]),
        dom.el("div",{className:"modal__footer-actions"},[
          controls.button("Copy tab",function(){utils.copyText(code[tab]).then(function(){PS.ui.toast("Copied "+tab+" code.");});}),
          controls.button("Download HTML",function(){utils.download(store.getScene().name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".html",code.combined,"text/html");},"primary")
        ])
      ]);
      dialog.append(header,tabs,dom.el("div",{className:"modal__body"},[area]),footer);dom.clear(root).appendChild(dialog);
    }
    root.addEventListener("click",function(event){if(event.target===root)close();});
    document.addEventListener("keydown",function(event){if(event.key==="Escape")close();});
    return { open:function(){render();root.classList.add("is-open");root.setAttribute("aria-hidden","false");} };
  }
  PS.ui.codeModal={ create:create };
})(window.PatternStudio);

