(function (PS) {
  "use strict"; var d=PS.effects.registry.define;
  d("rain","Rain","Atmosphere","Diagonal rainfall","svg",{angle:-12},[{key:"angle",label:"Angle",type:"range",min:-45,max:45,step:1}]);
  d("snow","Snow","Atmosphere","Soft falling snow","svg",{color:"#ffffff"});
  d("fireflies","Fireflies","Atmosphere","Warm wandering lights","svg",{color:"#ffd36a",glow:7},[{key:"glow",label:"Glow",type:"range",min:0,max:16,step:1}]);
  d("bubbles","Bubbles","Atmosphere","Rising glassy rings","svg",{color:"#8ee8ff"});
})(window.PatternStudio);

