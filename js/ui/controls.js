(function (PS) {
  "use strict";
  var dom=PS.ui.dom;
  function field(def, value, onInput, options) {
    options=options||{};
    var input, output, wrap=dom.el("label",{className:"field"}), row=dom.el("div",{className:"field-row"}), label=dom.el("span",{className:"field__label",text:def.label});
    if(def.type==="range") {
      input=dom.el("input",{type:"range",min:def.min,max:def.max,step:def.step||1,value:value});
      output=dom.el("span",{className:"field__output",text:String(value)});
      input.addEventListener("input",function(){ output.textContent=input.value; onInput(Number(input.value),true); });
      input.addEventListener("change",function(){ onInput(Number(input.value),false); });
      var range=dom.el("div",{className:"range-line"},[input,output]); row.append(label,range);
    } else if(def.type==="color") {
      input=dom.el("input",{type:"color",value:value}); input.addEventListener("input",function(){onInput(input.value,true);}); input.addEventListener("change",function(){input.blur();onInput(input.value,false);}); row.append(label,input);
    } else if(def.type==="toggle") {
      input=dom.el("input",{type:"checkbox"}); input.checked=!!value; input.addEventListener("change",function(){onInput(input.checked,false);}); row.append(label,input);
    } else if(def.type==="select") {
      input=dom.el("select"); (def.options||[]).forEach(function(item){var opt=dom.el("option",{value:item.value,text:item.label}); opt.selected=item.value===value; input.appendChild(opt);}); input.addEventListener("change",function(){onInput(input.value,false);}); row.append(label,input);
    } else {
      input=dom.el("input",{type:"text",value:value}); input.addEventListener("change",function(){onInput(input.value,false);}); row.append(label,input);
    }
    if(options.disabled) input.disabled=true;
    wrap.appendChild(row); return wrap;
  }
  function button(label, onClick, className) { return dom.el("button",{type:"button",className:"button "+(className||""),text:label,onClick:onClick}); }
  PS.ui.controls={ field:field, button:button };
})(window.PatternStudio);
