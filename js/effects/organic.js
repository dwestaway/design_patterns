(function (PS) {
  "use strict"; var d=PS.effects.registry.define;
  var palettes={
    Aurora:["#45ffc8","#4f86f4","#8b6cff","#ff5da2"],
    Ocean:["#0f4c81","#1b8ca8","#49a5ff","#8ee8ff"],
    Sunset:["#ff6d70","#ff9f68","#ffd36a","#8b6cff"],
    Candy:["#ff5da2","#8b6cff","#49a5ff","#ffb86b"]
  };
  function applyGradientParam(params,key,value) {
    params[key]=value;
    if(/^color[2-4]?$/.test(key)) params.palette="Custom";
    if(key==="palette"&&palettes[value]) {
      params.color=palettes[value][0];params.color2=palettes[value][1];params.color3=palettes[value][2];params.color4=palettes[value][3];
    }
    return params;
  }
  PS.effects.gradient={ palettes:palettes, applyParam:applyGradientParam };
  d("animated-gradient","Animated gradient","Organic","Blurred color shapes in motion","svg",{palette:"Aurora",color:"#45ffc8",color2:"#4f86f4",color3:"#8b6cff",color4:"#ff5da2",blobCount:4,intensity:1,blur:10,speed:.8,size:1.1},[
    {key:"palette",label:"Palette",type:"select",options:["Aurora","Ocean","Sunset","Candy","Custom"].map(function(value){return{label:value,value:value};})},
    {key:"color2",label:"Color 2",type:"color"},
    {key:"color3",label:"Color 3",type:"color"},
    {key:"color4",label:"Color 4",type:"color"},
    {key:"blobCount",label:"Blob count",type:"range",min:2,max:6,step:1},
    {key:"intensity",label:"Intensity",type:"range",min:.2,max:1.5,step:.1}
  ]);
  d("aurora-ribbons","Aurora ribbons","Organic","Layered luminous ribbons","svg",{color:"#59ffc8",color2:"#8b6cff"},[{key:"color2",label:"Second color",type:"color"}]);
  d("lava-blobs","Lava blobs","Organic","Slow soft blobs","svg",{color:"#ff6d70",color2:"#8a46ff",blur:10},[{key:"color2",label:"Second color",type:"color"}]);
  d("topographic-lines","Topographic lines","Organic","Layered terrain contours","svg",{color:"#75d6b1"});
})(window.PatternStudio);
