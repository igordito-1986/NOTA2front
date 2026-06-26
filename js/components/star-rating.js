export function renderStars(rating, max = 5) {
  const container = document.createElement('span');
  container.className = 'star-rating';
  container.setAttribute('aria-label', `${rating} de ${max} estrellas`);

  for (let i = 1; i <= max; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    if (i <= Math.floor(rating)) {
      star.classList.add('filled');
      star.textContent = '★';
    } else if (i === Math.ceil(rating) && rating % 1 >= 0.25) {
      star.classList.add('half');
      star.textContent = '★';
    } else {
      star.textContent = '☆';
    }
    container.appendChild(star);
  }

  return container;
}

export function renderInteractiveStars(onChange, initial = 0) {
  const container = document.createElement('span');
  container.className = 'star-rating';
  container.style.cursor = 'pointer';

  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('span');
    star.className = `star${i <= initial ? ' filled' : ''}`;
    star.textContent = i <= initial ? '★' : '☆';
    star.dataset.value = i;

    star.addEventListener('mouseenter', () => {
      container.querySelectorAll('.star').forEach((s, idx) => {
        s.classList.toggle('filled', idx < i);
        s.textContent = idx < i ? '★' : '☆';
      });
    });

    star.addEventListener('click', () => {
      container.querySelectorAll('.star').forEach((s, idx) => {
        s.classList.toggle('filled', idx < i);
        s.textContent = idx < i ? '★' : '☆';
      });
      onChange(i);
    });

    container.appendChild(star);
  }

  container.addEventListener('mouseleave', () => {
    const current = container.querySelector('.filled:last-of-type');
    const val = current ? parseInt(current.dataset.value) : 0;
    container.querySelectorAll('.star').forEach((s, idx) => {
      s.classList.toggle('filled', idx < val);
      s.textContent = idx < val ? '★' : '☆';
    });
  });

  return container;
}
