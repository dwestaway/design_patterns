(function (PS) {
  "use strict";
  function random(seed) {
    var value = Math.abs(Math.floor(seed)) || 1;
    return function () {
      value = value * 16807 % 2147483647;
      return (value - 1) / 2147483646;
    };
  }
  PS.core.seed = { random: random };
})(window.PatternStudio);

