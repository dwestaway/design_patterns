(function (PS) {
  "use strict";
  var paths={
    chevron:'<path d="m4 6 4 4 4-4"/>', pause:'<path d="M5 3v10M11 3v10"/>', play:'<path d="m5 3 8 5-8 5z"/>',
    random:'<path d="M3 5h2c3 0 3 6 6 6h2M11 3l2 2-2 2M3 11h2c.8 0 1.4-.4 2-1M11 9l2 2-2 2"/>',
    undo:'<path d="M6 4 3 7l3 3"/><path d="M3 7h6a4 4 0 0 1 4 4"/>', redo:'<path d="m10 4 3 3-3 3"/><path d="M13 7H7a4 4 0 0 0-4 4"/>',
    reset:'<path d="M13 8a5 5 0 1 1-1.5-3.6"/><path d="M13 3v4H9"/>', eye:'<path d="M1.5 8s2.4-4 6.5-4 6.5 4 6.5 4-2.4 4-6.5 4S1.5 8 1.5 8Z"/><circle cx="8" cy="8" r="1.6"/>',
    panel:'<path d="M2 3h12v10H2zM10 3v10"/>', close:'<path d="M4 4l8 8M12 4l-8 8"/>', up:'<path d="m4 10 4-4 4 4"/>', down:'<path d="m4 6 4 4 4-4"/>',
    trash:'<path d="M3 4h10M6 4V2h4v2M5 6v7h6V6"/>', duplicate:'<path d="M5 5h8v8H5zM3 11V3h8"/>',
    edit:'<path d="M10 2 14 6 6 14H2v-4z"/><path d="M9 3 13 7"/>'
  };
  function icon(name) { return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#AFAFAF" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.eye)+"</svg>"; }
  PS.ui.icons={ icon:icon };
})(window.PatternStudio);

