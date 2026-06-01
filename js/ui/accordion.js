(function (PS) {
  "use strict";
  var dom=PS.ui.dom, icons=PS.ui.icons;
  function create(title, content, expanded) {
    var body=dom.el("div",{className:"accordion__body"},[content]), section=dom.el("section",{className:"accordion"+(expanded===false?" is-collapsed":"")});
    var button=dom.el("button",{className:"accordion__header",type:"button","aria-expanded":expanded===false?"false":"true"});
    button.innerHTML='<span>'+PS.core.utils.escapeHtml(title)+'</span><span class="accordion__chevron">'+icons.icon("chevron")+"</span>";
    button.addEventListener("click",function(){ var collapsed=section.classList.toggle("is-collapsed"); button.setAttribute("aria-expanded",String(!collapsed)); });
    section.appendChild(button); section.appendChild(body); return section;
  }
  PS.ui.accordion={ create:create };
})(window.PatternStudio);

