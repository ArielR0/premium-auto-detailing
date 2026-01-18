document.querySelectorAll('.card').forEach(card => {
  const img = card.getAttribute('data-img');
  card.style.setProperty('--img', `url(${img})`);
});