(function (PS) {
  "use strict";
  var html = '<div class="ps-background" aria-hidden="true"><canvas class="ps-canvas"></canvas></div>';
  var css = [
    ".ps-background{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:var(--ps-bg,#050818)}",
    ".ps-canvas{display:block;width:100%;height:100%}",
    "@media (prefers-reduced-motion:reduce){.ps-canvas{opacity:.75}}",
  ].join("\n");
  var runtime = [
    "(function(){",
    '  "use strict";',
    "  var scene=__SCENE__;",
    '  var root=document.querySelector(".ps-background"),canvas=root.querySelector(".ps-canvas"),ctx=canvas.getContext("2d");',
    "  var w=1,h=1,dpr=1,frame=0,raf=0,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;",
    "  function rand(seed){var v=Math.abs(Math.floor(seed))||1;return function(){v=v*16807%2147483647;return(v-1)/2147483646}}",
    "  function build(layer){var r=rand(layer.seed),count=layer.effectId==='animated-gradient'?(layer.params.blobCount||4):Math.round((layer.params.density||50)*1.35),a=[];for(var i=0;i<count;i++)a.push({x:r()*w,y:r()*h,vx:(r()-.5)*.5,vy:.3+r()*1.2,s:1+r()*3,phase:r()*Math.PI*2});return a}",
    "  var layers=scene.layers.filter(function(l){return l.enabled}).map(function(l){return{cfg:l,points:build(l)}});",
    "  function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);layers.forEach(function(l){l.points=build(l.cfg)})}",
    "  function drawLayer(item,time){var l=item.cfg,p=l.params,c=p.color||'#fff',speed=(p.speed||1)*(scene.background.masterSpeed||1);ctx.globalAlpha=l.opacity*(scene.background.intensity||1);ctx.fillStyle=c;ctx.strokeStyle=c;",
    "    item.points.forEach(function(pt,i){var kind=l.effectId;if(kind==='animated-gradient'){var colors=[p.color,p.color2,p.color3,p.color4],scale=(p.size||1),radius=(130+pt.s*36)*scale,x=pt.x+Math.sin(time/3600*speed+pt.phase)*70,y=pt.y+Math.cos(time/4200*speed+pt.phase)*52,g=ctx.createRadialGradient(x,y,0,x,y,radius);g.addColorStop(0,colors[i%4]);g.addColorStop(1,'transparent');ctx.globalAlpha=l.opacity*(p.intensity||1);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill()}else if(kind==='matrix-rain'){ctx.font=(12+pt.s*2)+'px monospace';var g=String(p.glyphs||'01<>[]{}');ctx.fillText(g[Math.floor((time/180+i)%g.length)],pt.x,pt.y);pt.y+=(1+pt.s)*speed}",
    "      else if(kind==='rain'||kind==='shooting-stars'){ctx.beginPath();ctx.moveTo(pt.x,pt.y);ctx.lineTo(pt.x-10,pt.y+35);ctx.stroke();pt.y+=6*speed;pt.x-=1.5*speed}",
    "      else if(kind==='scanline-grid'||kind==='dot-grid-pulse'){ctx.globalAlpha=l.opacity*.35;ctx.fillRect(pt.x,pt.y,2,2)}",
    "      else if(kind==='wave-lines'||kind==='topographic-lines'||kind==='animated-mesh'){if(i%7===0){ctx.beginPath();ctx.moveTo(0,pt.y);for(var x=0;x<w;x+=60)ctx.lineTo(x,pt.y+Math.sin(x/90+time/1000)*18);ctx.stroke()}}",
    "      else{ctx.beginPath();ctx.arc(pt.x,pt.y,pt.s,0,Math.PI*2);ctx.fill();if(kind==='data-particles'&&i>0){var prev=item.points[i-1];ctx.globalAlpha=l.opacity*.18;ctx.beginPath();ctx.moveTo(prev.x,prev.y);ctx.lineTo(pt.x,pt.y);ctx.stroke()}pt.y-=pt.vy*speed;pt.x+=pt.vx*speed}",
    "      if(pt.y>h+40)pt.y=-30;if(pt.y< -40)pt.y=h+30;if(pt.x< -40)pt.x=w+30;if(pt.x>w+40)pt.x=-30;",
    "    });",
    "  }",
    "  function draw(time){ctx.clearRect(0,0,w,h);layers.forEach(function(l){drawLayer(l,time)});ctx.globalAlpha=1;if(!reduced)raf=requestAnimationFrame(draw)}",
    "  root.style.setProperty('--ps-bg',scene.background.transparent?'transparent':scene.background.color);",
    "  addEventListener('resize',resize);resize();draw(0);",
    "  addEventListener('beforeunload',function(){cancelAnimationFrame(raf);removeEventListener('resize',resize)});",
    "})();",
  ].join("\n");
  PS.export.runtimeSnippets = { html:html, css:css, js:runtime };
})(window.PatternStudio);
