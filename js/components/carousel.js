export class Carousel {
  constructor(container, { autoplay = true, interval = 5000 } = {}) {
    this.container = container;
    this.track = container.querySelector('.carousel-track');
    this.slides = [...this.track.children];
    this.current = 0;
    this.autoplay = autoplay;
    this.interval = interval;
    this._timer = null;

    this._initControls();
    this._update();
    if (autoplay) this._startAutoplay();
  }

  _initControls() {
    const prev = this.container.querySelector('.carousel-prev');
    const next = this.container.querySelector('.carousel-next');
    prev?.addEventListener('click', () => this.prev());
    next?.addEventListener('click', () => this.next());

    this.dotsContainer = this.container.querySelector('.carousel-dots');
    if (this.dotsContainer) {
      this.slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.addEventListener('click', () => this.goTo(i));
        this.dotsContainer.appendChild(dot);
      });
    }
  }

  goTo(index) {
    if (index < 0) index = this.slides.length - 1;
    if (index >= this.slides.length) index = 0;
    this.current = index;
    this._update();
    if (this.autoplay) this._restartAutoplay();
  }

  next() { this.goTo(this.current + 1); }
  prev() { this.goTo(this.current - 1); }

  _update() {
    this.track.style.transform = `translateX(-${this.current * 100}%)`;
    this.dotsContainer?.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === this.current);
    });
  }

  _startAutoplay() {
    this._timer = setInterval(() => this.next(), this.interval);
  }

  _restartAutoplay() {
    this.stop();
    this._startAutoplay();
  }

  stop() {
    clearInterval(this._timer);
  }

  destroy() {
    this.stop();
    this.slides = [];
    this.track = null;
    this.container = null;
  }
}
