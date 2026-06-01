(function (PS) {
  "use strict";
  var rand = PS.core.seed.random;
  function mount(def, layer, host, scheduler) {
    var canvas = document.createElement("canvas"), ctx = canvas.getContext("2d"), points = [], width = 1, height = 1, last = 0;
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, PS.core.config.maxDevicePixelRatio), rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width); height = Math.max(1, rect.height);
      canvas.width = width * dpr; canvas.height = height * dpr;
      canvas.style.width = width + "px"; canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function build() {
      var r = rand(layer.seed), density = Number(layer.params.density || 50), count = def.id === "matrix-rain" ? Math.round(density / 2) : Math.round(density * 1.7);
      points = [];
      for (var i = 0; i < count; i += 1) points.push({ x:r()*width, y:r()*height, vx:(r()-.5)*.3, vy:.2+r()*.7, size:1+r()*3, char:0 });
    }
    function draw(time) {
      if (time - last < 24) return; last = time;
      var p = layer.params, speed = Number(p.speed || 1), color = p.color || "#ffffff";
      ctx.clearRect(0, 0, width, height);
      if (def.id === "matrix-rain") ctx.fillStyle = "rgba(0,0,0,.12)";
      points.forEach(function (pt) {
        if (def.id === "matrix-rain") {
          var glyphs = String(p.glyphs || "01<>[]{}"), char = glyphs[Math.floor((time / 180 + pt.x) % glyphs.length)];
          ctx.fillStyle = color; ctx.globalAlpha = .45 + (pt.y % 120) / 240; ctx.font = (12 + pt.size * 2) + "px ui-monospace"; ctx.fillText(char, pt.x, pt.y);
          pt.y += (1.1 + pt.size) * speed; if (pt.y > height + 20) pt.y = -20;
        } else {
          ctx.fillStyle = color; ctx.globalAlpha = def.id === "nebula-dust" ? .18 : .6;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill();
          if (def.id === "data-particles") {
            points.forEach(function (other) {
              var distance = Math.hypot(other.x - pt.x, other.y - pt.y);
              if (distance < 90) { ctx.strokeStyle = color; ctx.globalAlpha = .12 * (1-distance/90); ctx.beginPath(); ctx.moveTo(pt.x,pt.y); ctx.lineTo(other.x,other.y); ctx.stroke(); }
            });
          }
          pt.x += pt.vx * speed; pt.y -= pt.vy * speed;
          if (pt.y < -10) pt.y = height + 10; if (pt.x < -10) pt.x = width + 10; if (pt.x > width + 10) pt.x = -10;
        }
      });
      ctx.globalAlpha = 1;
    }
    var off = scheduler.add(draw);
    window.addEventListener("resize", resize); resize();
    return { update: function (next) { layer = next; build(); }, setPaused: function () {}, destroy: function () { off(); window.removeEventListener("resize", resize); canvas.remove(); } };
  }
  PS.effects.canvas = { mount: mount };
})(window.PatternStudio);

