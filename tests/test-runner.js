(function () {
  "use strict";
  var tests=[];
  window.test=function(name,fn){tests.push({name:name,fn:fn});};
  window.assert=function(value,message){if(!value)throw new Error(message||"Assertion failed");};
  window.equal=function(actual,expected,message){if(actual!==expected)throw new Error((message||"Values differ")+": expected "+expected+", received "+actual);};
  window.addEventListener("DOMContentLoaded",function(){
    var results=document.getElementById("results"),passed=0;
    tests.forEach(function(item){
      var li=document.createElement("li");
      try{item.fn();passed+=1;li.className="pass";li.textContent="PASS · "+item.name;}
      catch(error){li.className="fail";li.textContent="FAIL · "+item.name+" · "+error.message;}
      results.appendChild(li);
    });
    var summary=document.getElementById("summary");summary.textContent=passed+" / "+tests.length+" passed";summary.className=passed===tests.length?"pass":"fail";
  });
})();

