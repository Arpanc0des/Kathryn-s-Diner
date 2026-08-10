(function () {
  var container = document.getElementById('menu-container');
  if (!container) return;

  fetch('assets/js/menu_2026.json')
    .then(function (r) { return r.json(); })
    .then(function (items) {
      container.innerHTML = items.map(function (item) {
        return '<div class="col-lg-6 menu-item ' + item.category + '">' +
          '<div class="menu-content"><span>' + item.name + '</span><span>' + item.price + '</span></div>' +
          (item.description ? '<div class="menu-description">' + item.description + '</div>' : '') +
          '</div>';
      }).join('');

      var iso = new Isotope(container, {
        itemSelector: '.menu-item',
        layoutMode: 'fitRows'
      });

      document.querySelectorAll('#menu-flters li:not(.menu-filter-group-label)').forEach(function (li) {
        li.addEventListener('click', function (e) {
          e.preventDefault();
          document.querySelectorAll('#menu-flters li').forEach(function (el) {
            el.classList.remove('filter-active');
          });
          this.classList.add('filter-active');
          iso.arrange({ filter: this.getAttribute('data-filter') });
          iso.on('arrangeComplete', function () { AOS.refresh(); });
        });
      });
    })
    .catch(function (err) {
      console.error('Failed to load menu data:', err);
    });
})();
