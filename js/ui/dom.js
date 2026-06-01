(function (PS) {
  "use strict";
  function el(tag, attrs, children) {
    var node=document.createElement(tag), key;
    attrs=attrs||{};
    for(key in attrs) {
      if(key==="className") node.className=attrs[key];
      else if(key==="text") node.textContent=attrs[key];
      else if(key.indexOf("on")===0) node.addEventListener(key.slice(2).toLowerCase(),attrs[key]);
      else if(attrs[key]!==undefined) node.setAttribute(key,attrs[key]);
    }
    (children||[]).forEach(function(child){ if(child) node.appendChild(child); });
    return node;
  }
  function clear(node) { while(node.firstChild) node.removeChild(node.firstChild); return node; }
  PS.ui.dom={ el:el, clear:clear };
})(window.PatternStudio);

