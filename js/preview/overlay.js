(function (PS) {
  "use strict";
  function create(root) {
    function text(tag, className, value) { var el=document.createElement(tag); el.className=className; el.textContent=value; return el; }
    function render(preview) {
      root.innerHTML = "";
      if (preview.type === "none") return;
      root.style.color = preview.color;
      if (preview.type === "cards") {
        var cards = document.createElement("div"); cards.className="overlay-cards";
        ["Explore","Shape","Launch"].forEach(function (title, index) {
          var card=document.createElement("article"); card.className="overlay-card";
          card.appendChild(text("h3","",title)); card.appendChild(text("p","",index === 0 ? preview.body : "A calm surface for your product story."));
          cards.appendChild(card);
        });
        root.appendChild(cards); return;
      }
      var content=document.createElement("div"); content.className="overlay-content " + preview.align;
      content.appendChild(text("p","overlay-kicker","Pattern studio"));
      content.appendChild(text("h1","overlay-heading",preview.heading));
      content.appendChild(text("p","overlay-body",preview.body));
      if (preview.type === "hero") content.appendChild(text("span","overlay-cta",preview.cta));
      root.appendChild(content);
    }
    return { update:render };
  }
  PS.preview.overlay = { create:create };
})(window.PatternStudio);

