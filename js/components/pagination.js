export function renderPagination(current, total, onChange) {
  if (total <= 1) return document.createDocumentFragment();

  const nav = document.createElement('nav');
  nav.className = 'pagination';

  const prev = document.createElement('button');
  prev.className = 'pagination-btn';
  prev.textContent = '‹';
  prev.disabled = current <= 1;
  prev.addEventListener('click', () => onChange(current - 1));
  nav.appendChild(prev);

  const range = 2;
  const start = Math.max(1, current - range);
  const end = Math.min(total, current + range);

  if (start > 1) {
    nav.appendChild(_pageBtn(1, current === 1, onChange));
    if (start > 2) {
      const dots = document.createElement('span');
      dots.className = 'pagination-btn';
      dots.textContent = '...';
      dots.disabled = true;
      nav.appendChild(dots);
    }
  }

  for (let i = start; i <= end; i++) {
    nav.appendChild(_pageBtn(i, i === current, onChange));
  }

  if (end < total) {
    if (end < total - 1) {
      const dots = document.createElement('span');
      dots.className = 'pagination-btn';
      dots.textContent = '...';
      dots.disabled = true;
      nav.appendChild(dots);
    }
    nav.appendChild(_pageBtn(total, current === total, onChange));
  }

  const next = document.createElement('button');
  next.className = 'pagination-btn';
  next.textContent = '›';
  next.disabled = current >= total;
  next.addEventListener('click', () => onChange(current + 1));
  nav.appendChild(next);

  return nav;
}

function _pageBtn(num, active, onClick) {
  const btn = document.createElement('button');
  btn.className = `pagination-btn${active ? ' active' : ''}`;
  btn.textContent = num;
  btn.addEventListener('click', () => onClick(num));
  return btn;
}
