(function (PS) {
  "use strict";
  function toast(message) {
    var region=document.getElementById("toast-region"),node=document.createElement("div");
    node.className="toast";node.textContent=message;region.appendChild(node);
    setTimeout(function(){node.remove();},2600);
  }
  PS.ui.toast=toast;
  var shared=PS.core.urlState.decode(location.hash),store=PS.core.store.create(shared||PS.scenes.defaultScene());
  PS.app={ store:store };
  PS.preview.controller.create(store);
  PS.ui.toolbar.create(store);
  var modal=PS.ui.codeModal.create(store);
  PS.ui.sidebar.create(store,modal);
  window.addEventListener("hashchange",function(){
    var decoded=PS.core.urlState.decode(location.hash);
    if(decoded) store.replace(decoded);
  });
})(window.PatternStudio);
