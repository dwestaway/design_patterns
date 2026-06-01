(function (PS) {
  "use strict";
  var escape = PS.core.utils.escapeHtml;
  var random = PS.core.seed.random;
  function n(value, fallback) { return Number(value == null ? fallback : value); }
  function svg(body, style) {
    return '<svg class="pattern-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice"><style>' + style + "</style>" + body + "</svg>";
  }
  function particles(layer, kind) {
    var p = layer.params, rand = random(layer.seed), count = Math.round(n(p.density, 50) * 1.25), out = [];
    for (var i = 0; i < count; i += 1) {
      var x = rand() * 1000, y = rand() * 700, size = (0.8 + rand() * 3) * n(p.size, 1), delay = -rand() * 14, duration = 5 + rand() * 15;
      if (kind === "snow") out.push('<circle class="snow" cx="' + x + '" cy="' + y + '" r="' + size + '" style="animation-delay:' + delay + 's;animation-duration:' + duration + 's"/>');
      else if (kind === "bubbles") out.push('<circle class="bubble" cx="' + x + '" cy="' + y + '" r="' + (size * 4) + '" style="animation-delay:' + delay + 's;animation-duration:' + duration + 's"/>');
      else if (kind === "fireflies") out.push('<circle class="fly" cx="' + x + '" cy="' + y + '" r="' + (size * 1.4) + '" style="animation-delay:' + delay + 's;animation-duration:' + duration + 's"/>');
      else out.push('<circle class="star" cx="' + x + '" cy="' + y + '" r="' + size + '" style="animation-delay:' + delay + 's;animation-duration:' + duration + 's"/>');
    }
    return out.join("");
  }
  function paths(layer, kind) {
    var p = layer.params, rand = random(layer.seed), density = n(p.density, 50), out = [];
    if (kind === "rain") {
      for (var i = 0; i < Math.round(density * 1.3); i += 1) {
        var x = rand() * 1100, y = rand() * 700, len = 14 + rand() * 45;
        out.push('<line class="rain" x1="' + x + '" y1="' + y + '" x2="' + (x - 8) + '" y2="' + (y + len) + '" style="animation-delay:' + (-rand() * 4) + 's"/>');
      }
    } else if (kind === "wave" || kind === "topo" || kind === "mesh") {
      var rows = Math.round(7 + density / 6), amp = n(p.amplitude, kind === "mesh" ? 25 : 12);
      for (var row = 0; row < rows; row += 1) {
        var y0 = 80 + row * (560 / rows), d = "M -40 " + y0;
        for (var x0 = 0; x0 <= 1080; x0 += 90) d += " Q " + (x0 + 45) + " " + (y0 + (row % 2 ? amp : -amp)) + " " + (x0 + 90) + " " + y0;
        out.push('<path class="line line-' + row + '" d="' + d + '"/>');
      }
    } else if (kind === "circuit") {
      for (var j = 0; j < 18; j += 1) {
        var sy = 35 + j * 38, end = 520 + rand() * 420;
        out.push('<path class="circuit" d="M -20 ' + sy + " H " + (120 + rand() * 220) + " V " + (sy + (rand() > .5 ? 28 : -28)) + " H " + end + '"/>');
      }
    }
    return out.join("");
  }
  function render(def, layer) {
    var p = layer.params, c = escape(p.color), c2 = escape(p.color2 || p.color), c3 = escape(p.color3 || p.color), c4 = escape(p.color4 || p.color), speed = Math.max(.1, n(p.speed, 1)), blur = n(p.blur, 0), common = "svg{color:" + c + ";filter:blur(" + blur + "px)}";
    var body = "", style = common;
    switch (def.id) {
      case "starfield":
        body = particles(layer, "stars"); style += ".star{fill:currentColor;animation:twinkle " + (3 / speed) + "s ease-in-out infinite alternate}@keyframes twinkle{to{opacity:.18;transform:scale(.45);transform-origin:center}}"; break;
      case "shooting-stars":
        for (var m = 0, r = random(layer.seed); m < Math.round(n(p.density, 30) / 8); m += 1) body += '<line class="meteor" x1="' + (r() * 1000) + '" y1="' + (r() * 380) + '" x2="' + (r() * 1000 + 110) + '" y2="' + (r() * 380 + 110) + '" style="animation-delay:' + (-r() * 7) + 's"/>';
        style += ".meteor{stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-dasharray:2 180;animation:meteor " + (4 / speed) + "s linear infinite}@keyframes meteor{to{transform:translate(-380px,380px);stroke-dashoffset:-180}}"; break;
      case "constellation-drift":
        var rr = random(layer.seed), points = [];
        for (var q = 0; q < Math.round(n(p.density, 38) / 4); q += 1) points.push([rr() * 1000, rr() * 700]);
        points.forEach(function (pt, idx) { if (idx) body += '<line x1="' + points[idx - 1][0] + '" y1="' + points[idx - 1][1] + '" x2="' + pt[0] + '" y2="' + pt[1] + '"/>'; body += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="3"/>'; });
        body = '<g class="drift">' + body + "</g>"; style += "line{stroke:currentColor;stroke-width:1;opacity:.26}circle{fill:currentColor}.drift{animation:drift " + (20 / speed) + "s ease-in-out infinite alternate}@keyframes drift{to{transform:translate(28px,-18px)}}"; break;
      case "orbit-trails":
        for (var o = 0; o < n(p.orbitCount, 5); o += 1) body += '<ellipse class="orbit o' + o + '" cx="500" cy="350" rx="' + (110 + o * 52) + '" ry="' + (55 + o * 26) + '"/>';
        style += ".orbit{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:3 10;transform-origin:500px 350px;animation:orbit " + (20 / speed) + "s linear infinite}.o1,.o3{animation-direction:reverse}@keyframes orbit{to{transform:rotate(360deg)}}"; break;
      case "rain": body = paths(layer, "rain"); style += ".rain{stroke:currentColor;stroke-width:1;opacity:.7;animation:fall " + (1.7 / speed) + "s linear infinite}@keyframes fall{to{transform:translate(-100px,760px)}}"; break;
      case "snow": body = particles(layer, "snow"); style += ".snow{fill:currentColor;animation:fall " + (8 / speed) + "s linear infinite}@keyframes fall{to{transform:translate(40px,760px)}}"; break;
      case "fireflies": body = particles(layer, "fireflies"); style += ".fly{fill:currentColor;filter:drop-shadow(0 0 7px currentColor);animation:fly " + (8 / speed) + "s ease-in-out infinite alternate}@keyframes fly{to{transform:translate(45px,-55px);opacity:.3}}"; break;
      case "bubbles": body = particles(layer, "bubbles"); style += ".bubble{fill:none;stroke:currentColor;opacity:.5;animation:rise " + (9 / speed) + "s linear infinite}@keyframes rise{to{transform:translateY(-760px)}}"; break;
      case "circuit-pulse": body = paths(layer, "circuit"); style += ".circuit{fill:none;stroke:currentColor;stroke-width:2;stroke-dasharray:10 80;animation:pulse " + (2 / speed) + "s linear infinite}@keyframes pulse{to{stroke-dashoffset:-180}}"; break;
      case "scanline-grid": body = '<defs><pattern id="grid" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0V38" fill="none" stroke="currentColor" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)"/><rect class="scan" width="100%" height="80" fill="currentColor"/>'; style += "rect{opacity:.22}.scan{opacity:.16;animation:scan " + (4 / speed) + "s linear infinite}@keyframes scan{to{transform:translateY(780px)}}"; break;
      case "dot-grid-pulse": body = '<defs><pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="currentColor"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/>'; style += "rect{opacity:.56;animation:grid " + (3 / speed) + "s ease-in-out infinite alternate}@keyframes grid{to{opacity:.2}}"; break;
      case "animated-mesh": body = paths(layer, "mesh"); style += ".line{fill:none;stroke:currentColor;stroke-width:1;opacity:.6;animation:mesh " + (8 / speed) + "s ease-in-out infinite alternate}@keyframes mesh{to{transform:translateY(26px)}}"; break;
      case "wave-lines": body = paths(layer, "wave"); style += ".line{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.7;animation:wave " + (7 / speed) + "s ease-in-out infinite alternate}@keyframes wave{to{transform:translateX(80px)}}"; break;
      case "floating-polygons":
        for (var g = 0, rg = random(layer.seed); g < Math.round(n(p.density, 40) / 5); g += 1) { var gx = rg()*1000, gy=rg()*700, gs=20+rg()*70; body += '<polygon class="poly p'+g+'" points="'+gx+','+(gy-gs)+' '+(gx+gs)+','+gy+' '+gx+','+(gy+gs)+' '+(gx-gs)+','+gy+'" style="animation-delay:'+(-rg()*8)+'s"/>'; }
        style += ".poly{fill:none;stroke:currentColor;opacity:.6;animation:poly " + (9 / speed) + "s ease-in-out infinite alternate}@keyframes poly{to{transform:translate(30px,-55px) rotate(20deg)}}"; break;
      case "animated-gradient":
        var gradientColors = [c,c2,c3,c4], gradientRand = random(layer.seed), blobCount = Math.round(n(p.blobCount,4)), intensity = n(p.intensity,1);
        body = '<defs><filter id="gradient-blur"><feGaussianBlur stdDeviation="'+(50+n(p.blur,10)*4)+'"/></filter></defs><g filter="url(#gradient-blur)">';
        for (var ag=0; ag<blobCount; ag+=1) {
          var agx=120+gradientRand()*760, agy=80+gradientRand()*540, agr=(150+gradientRand()*170)*n(p.size,1), agOpacity=(.38+gradientRand()*.26)*intensity;
          body += '<circle class="gradient-blob gb'+ag+'" cx="'+agx+'" cy="'+agy+'" r="'+agr+'" fill="'+gradientColors[ag%gradientColors.length]+'" opacity="'+agOpacity+'" style="animation-delay:'+(-gradientRand()*12)+'s"/>';
        }
        body += '</g>';
        style += ".gradient-blob{transform-box:fill-box;transform-origin:center;animation:gradient-drift " + (12/speed) + "s ease-in-out infinite alternate}.gb1,.gb3,.gb5{animation-direction:alternate-reverse}@keyframes gradient-drift{to{transform:translate(95px,-65px) scale(1.22)}}"; break;
      case "aurora-ribbons":
        body = '<defs><linearGradient id="aurora"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><path class="ribbon r1" d="M-80 530 Q220 80 510 380 T1100 120 V760 H-80Z"/><path class="ribbon r2" d="M-80 640 Q250 240 560 440 T1100 240 V760 H-80Z"/>';
        style += ".ribbon{fill:url(#aurora);filter:blur(44px);opacity:.48;animation:aurora " + (12/speed) + "s ease-in-out infinite alternate}.r2{opacity:.32;animation-direction:alternate-reverse}@keyframes aurora{to{transform:translate(65px,-48px) scale(1.08)}}"; break;
      case "lava-blobs":
        body = '<defs><linearGradient id="lava"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs>';
        for (var b=0, rb=random(layer.seed); b<8; b+=1) body += '<circle class="blob" cx="'+(rb()*1000)+'" cy="'+(rb()*700)+'" r="'+(40+rb()*110)+'" style="animation-delay:'+(-rb()*10)+'s"/>';
        style += ".blob{fill:url(#lava);filter:blur(30px);opacity:.5;animation:blob " + (10/speed) + "s ease-in-out infinite alternate}@keyframes blob{to{transform:translate(80px,-45px) scale(1.25)}}"; break;
      case "topographic-lines": body = paths(layer, "topo"); style += ".line{fill:none;stroke:currentColor;stroke-width:1;opacity:.65;animation:topo " + (10 / speed) + "s ease-in-out infinite alternate}@keyframes topo{to{transform:translate(35px,-18px)}}"; break;
    }
    return svg(body, style);
  }
  PS.effects.svg = { render: render };
})(window.PatternStudio);
