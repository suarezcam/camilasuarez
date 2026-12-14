(function () {
  var a = document.querySelectorAll('a.mail');
  for (var i = 0; i < a.length; i++) {
    var el = a[i];
    var addr = el.getAttribute('data-u') + '@' + el.getAttribute('data-d');
    el.setAttribute('href', 'mailto:' + addr);
    el.textContent = addr;
  }
})();
