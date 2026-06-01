(function (PS) {
  "use strict"; var d=PS.effects.registry.define;
  d("starfield","Starfield","Space","Twinkling depth field","svg",{color:"#d8ecff",density:64,twinkle:1.4},[{key:"twinkle",label:"Twinkle",type:"range",min:.2,max:3,step:.1}]);
  d("shooting-stars","Shooting stars","Space","Meteor streaks","svg",{color:"#ffffff",density:34,frequency:1.2},[{key:"frequency",label:"Frequency",type:"range",min:.4,max:3,step:.1}]);
  d("constellation-drift","Constellation drift","Space","Linked stars in motion");
  d("orbit-trails","Orbit trails","Space","Slow orbital geometry","svg",{orbitCount:5},[{key:"orbitCount",label:"Orbit count",type:"range",min:2,max:9,step:1}]);
  d("nebula-dust","Nebula dust","Space","Soft drifting particles","canvas",{color:"#9b7cff",density:58,blur:8});
})(window.PatternStudio);

