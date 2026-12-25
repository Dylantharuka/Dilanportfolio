(function () {
  'use strict';

  var snow = document.createElement('div');
  snow.className = 'snowfall';
  snow.setAttribute('aria-hidden', 'true');

  var count = window.matchMedia('(max-width: 767px)').matches ? 28 : 55;
  for (var i = 0; i < count; i++) {
    var flake = document.createElement('span');
    var duration = 8 + Math.random() * 10;
    flake.className = 'snowflake';
    flake.style.setProperty('--left', (Math.random() * 100) + '%');
    flake.style.setProperty('--size', (2 + Math.random() * 4) + 'px');
    flake.style.setProperty('--opacity', (0.45 + Math.random() * 0.5).toFixed(2));
    flake.style.setProperty('--duration', duration + 's');
    flake.style.setProperty('--delay', (-Math.random() * duration) + 's');
    flake.style.setProperty('--sway', (Math.random() * 70 - 35) + 'px');
    snow.appendChild(flake);
  }
  document.body.appendChild(snow);
}());
