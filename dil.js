// Dil: tarayıcı Türkçe değilse İngilizce sayfaya geçer (konum kullanılmaz).
// Kullanıcı dili elle seçerse tercih bu tarayıcıda hatırlanır (çerez değil, yerel depolama).
(function () {
  var ANAHTAR = 'copia-dil';
  var sayfa = document.documentElement.lang;
  var tercih = null;
  try { tercih = localStorage.getItem(ANAHTAR); } catch (e) {}
  var diller = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  var turkce = diller.some(function (d) { return /^tr\b/i.test(d); });
  var istenen = tercih || (turkce ? 'tr' : 'en');
  if (istenen !== sayfa) {
    var karsi = document.querySelector('link[rel="alternate"][hreflang="' + istenen + '"]');
    if (karsi) { location.replace(karsi.href); return; }
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-dil]').forEach(function (a) {
      a.addEventListener('click', function () { try { localStorage.setItem(ANAHTAR, a.getAttribute('data-dil')); } catch (e) {} });
    });
    var dugme = document.querySelector('.menu-ac');
    if (dugme) dugme.addEventListener('click', function () {
      var nav = document.querySelector('header.menu nav');
      var acik = nav.classList.toggle('acik');
      dugme.setAttribute('aria-expanded', acik ? 'true' : 'false');
    });
  });
})();
