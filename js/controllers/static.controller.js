import { renderStaticPage } from '../views/static.view.js';

export function staticPage(params) {
  const content = document.getElementById('main-content');
  content.innerHTML = '';
  content.appendChild(renderStaticPage(params.page));
}
