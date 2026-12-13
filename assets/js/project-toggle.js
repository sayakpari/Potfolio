// Project cards: switch the "Read more" button text and aria-expanded
// when a card's details open or close (Bootstrap 4 collapse events).
jQuery(function ($) {
  $('#project-section .collapse').on('show.bs.collapse hide.bs.collapse', function (e) {
    if (e.target !== this) return;
    var open = e.type === 'show';
    $('.project-toggle[data-target="#' + this.id + '"]')
      .attr('aria-expanded', open ? 'true' : 'false')
      .text(open ? 'Show less ↑' : 'Read more ↓');
  });
});
