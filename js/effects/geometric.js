(function (PS) {
  "use strict"; var d=PS.effects.registry.define;
  d("dot-grid-pulse","Dot-grid pulse","Geometric","Breathing dot lattice","svg",{color:"#6e8cff"});
  d("animated-mesh","Animated mesh","Geometric","Fluid line mesh","svg",{color:"#5578ff"});
  d("wave-lines","Wave lines","Geometric","Flowing contour waves","svg",{color:"#73a5ff",amplitude:10},[{key:"amplitude",label:"Amplitude",type:"range",min:2,max:24,step:1}]);
  d("floating-polygons","Floating polygons","Geometric","Drifting wire shapes","svg",{color:"#8d7dff"});
})(window.PatternStudio);

