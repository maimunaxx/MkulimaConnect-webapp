function scrollLeftBtn() {
  const container = document.querySelector('.scroll-container');
  container.scrollBy({
    left: -500,
    behavior: 'smooth'
  });
}

function scrollRightBtn() {
  const container = document.querySelector('.scroll-container');
  container.scrollBy({
    left: 500,
    behavior: 'smooth'
  });
}


