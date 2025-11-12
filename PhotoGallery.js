class PhotoGallery extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.images = [
        'imagenes/michiconchas.jpeg',
        'imagenes/cheesecake-frutos-rojos.jpeg',
        'imagenes/pan-integral-con-semillas.jpeg',
        'imagenes/panque-de-manzana-y-canela.jpeg',
        'imagenes/ferrero cheescake.jpeg',
        'imagenes/Cheesecake de Lotus.jpeg'
    ];
    this.currentIndex = 0;
  }

  connectedCallback() {
    this.render();
    this.startCarousel();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .gallery-container {
            position: relative;
            width: 100%;
            max-width: 1200px; /* Max width for the gallery */
            height: 60vh; /* Responsive height */
            margin: 2rem auto; /* Centering and spacing */
            overflow: hidden;
            border-radius: 15px; /* Rounded corners */
            box-shadow: 0 10px 30px rgba(0,0,0,0.2); /* Soft shadow */
        }
        .gallery-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          transition: opacity 1.5s ease-in-out;
        }
        .gallery-slide.active {
          opacity: 1;
        }
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      </style>
      <div class="gallery-container">
        ${this.images.map((src, index) => `
          <div class="gallery-slide ${index === 0 ? 'active' : ''}">
            <img src="${src}" alt="Imagen de panadería ${index + 1}">
          </div>
        `).join('')}
      </div>
    `;
  }

  startCarousel() {
    this.carouselInterval = setInterval(() => {
      const slides = this.shadowRoot.querySelectorAll('.gallery-slide');
      if (slides.length > 0) {
        slides[this.currentIndex].classList.remove('active');
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        slides[this.currentIndex].classList.add('active');
      }
    }, 4000); // Change image every 4 seconds
  }

  disconnectedCallback() {
      clearInterval(this.carouselInterval);
  }
}

customElements.define('photo-gallery', PhotoGallery);