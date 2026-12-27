(function () {
  var track = document.getElementById('projectTrack');
  if (!track) return;

  function stepSize() {
    var card = track.querySelector('.project-card');
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  }

  function slide(dir) {
    var max = track.scrollWidth - track.clientWidth;
    var x = track.scrollLeft;

    if (dir > 0 && x >= max - 4) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir < 0 && x <= 4) {
      track.scrollTo({ left: max, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: dir * stepSize(), behavior: 'smooth' });
    }
  }

  document.querySelectorAll('.carousel-controls [data-dir]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      slide(parseInt(btn.dataset.dir, 10));
    });
  });
})();

(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
