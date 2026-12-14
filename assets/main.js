(function () {
  var grid = document.getElementById('grid');
  if (!grid) return;
  var cols = 12, rows = 8, readout = document.getElementById('readout');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (var y = 0; y < rows; y++) {
    for (var x = 0; x < cols; x++) {
      var c = document.createElement('i');
      c.style.setProperty('--d', x + y);
      c.dataset.x = x; c.dataset.y = y;
      if (!reduce) c.className = 'on';
      grid.appendChild(c);
    }
  }
  function show(e) {
    var t = e.target;
    if (t.dataset && t.dataset.x !== undefined)
      readout.textContent = 'threadIdx = (' + t.dataset.x + ', ' + t.dataset.y + ')';
  }
  grid.addEventListener('mouseover', show);
  grid.addEventListener('mouseleave', function () {
    readout.textContent = 'Hover over the grid to pick a thread.';
  });
})();
