
document.addEventListener('DOMContentLoaded', () => {
  // --- INICIALIZACIÓN DE FIRESTORE ---
  const db = firebase.firestore();

  // --- ELEMENTOS DEL DOM ---
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const categoryButtons = document.querySelectorAll('.category-button');
  const menuGrid = document.getElementById('menu-grid');
  const photoGallery = document.querySelector('photo-gallery');

  // --- MODAL ---
  const modal = document.getElementById('product-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const closeButton = document.querySelector('.close-button');

  // --- FUNCIÓN PARA CARGAR PRODUCTOS DESDE FIRESTORE ---
  const loadProductsByCategory = (category) => {
    menuGrid.innerHTML = '<p class="loading-message">Cargando productos...</p>'; // Mensaje de carga

    db.collection('products').where('category', '==', category).orderBy('name').get()
      .then(snapshot => {
        menuGrid.innerHTML = ''; // Limpiar la grilla

        if (snapshot.empty) {
          menuGrid.innerHTML = '<p class="no-products-message">No hay productos disponibles en esta categoría por el momento.</p>';
          return;
        }

        snapshot.forEach(doc => {
          const product = doc.data();
          const item = document.createElement('div');
          item.className = 'menu-item';
          item.style.cursor = 'pointer'; // Indicar que el elemento es cliqueable

          // Acortar la descripción para la tarjeta
          const shortDescription = product.description.length > 50 
            ? product.description.substring(0, 50) + '...'
            : product.description;

          item.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${shortDescription}</p>
          `;
          menuGrid.appendChild(item);

          // Evento para abrir el modal con los datos completos
          item.addEventListener('click', () => {
            modalImg.src = product.image;
            modalTitle.textContent = product.name;
            modalDescription.textContent = product.description; // Mostrar descripción completa
            modal.style.display = 'block';
          });
        });
      })
      .catch(error => {
        console.error("Error al cargar productos: ", error);
        menuGrid.innerHTML = '<p class="error-message">Error al cargar los productos. Por favor, inténtalo de nuevo más tarde.</p>';
      });
  };

  // --- EVENTO PARA LOS BOTONES DE CATEGORÍA ---
  categoryButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      if (photoGallery) photoGallery.style.display = 'none';
      if (menuGrid) menuGrid.style.display = 'grid';
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const category = button.dataset.category;
      loadProductsByCategory(category);
    });
  });

  // --- MENÚ RESPONSIVE ---
  if (menuToggle && navLinks) {
    navLinks.addEventListener('click', (event) => {
      if (event.target.tagName === 'A') menuToggle.checked = false;
    });
  }

  // --- CERRAR EL MODAL ---
  if (modal) {
    closeButton.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (event) => {
      if (event.target == modal) modal.style.display = 'none';
    });
  }
});
