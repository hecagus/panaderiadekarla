
document.addEventListener('DOMContentLoaded', () => {
  const db = firebase.firestore();
  const auth = firebase.auth();

  // --- Referencias a elementos del DOM ---
  const productForm = document.getElementById('product-form');
  const productList = document.getElementById('product-list');
  const formTitle = document.getElementById('form-title');
  const productIdField = document.getElementById('product-id');
  const saveBtn = document.getElementById('save-btn');
  const cancelBtn = document.getElementById('cancel-btn');
  const productFormContainer = document.getElementById('product-form-container');

  // Elementos para la URL de la imagen y previsualización
  const imageUrlInput = document.getElementById('product-image-url');
  const currentProductImage = document.getElementById('current-product-image');
  const noImageText = document.getElementById('no-image-text');

  let currentEditId = null;

  // --- LÓGICA DE PREVISUALIZACIÓN DE IMAGEN ---
  imageUrlInput.addEventListener('input', () => {
    const url = imageUrlInput.value.trim();
    if (url) {
      currentProductImage.src = url;
      currentProductImage.style.display = 'block';
      noImageText.style.display = 'none';
    } else {
      currentProductImage.src = '';
      currentProductImage.style.display = 'none';
      noImageText.style.display = 'block';
    }
  });

  // --- LÓGICA DEL GESTOR DE PRODUCTOS (CRUD) ---

  // Cargar productos y escuchar cambios
  auth.onAuthStateChanged(user => {
    if (user) {
      db.collection('products').orderBy('name').onSnapshot(snapshot => {
        productList.innerHTML = '';
        if (snapshot.empty) {
            productList.innerHTML = '<li>No hay productos para mostrar.</li>';
            return;
        }
        snapshot.forEach(doc => {
            const product = doc.data();
            const li = document.createElement('li');
            li.className = 'product-list-item';
            li.dataset.id = doc.id;
            li.innerHTML = `
                <img src="${product.image || 'https://via.placeholder.com/80'}" alt="${product.name}">
                <div class="product-item-info">
                    <h3>${product.name}</h3>
                    <p>Categoría: ${product.category}</p>
                </div>
                <div class="product-item-actions">
                    <button class="edit-btn">✏️</button>
                    <button class="delete-btn">🗑️</button>
                </div>
            `;
            productList.appendChild(li);
        });
      });
    }
  });

  // Guardar o Actualizar Producto
  productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const productData = {
      name: document.getElementById('product-name').value,
      category: document.getElementById('product-category').value,
      description: document.getElementById('product-description').value,
      image: imageUrlInput.value.trim() // La URL viene del campo de texto
    };
    
    saveBtn.disabled = true;
    let promise;
    if (currentEditId) {
      promise = db.collection('products').doc(currentEditId).update(productData);
    } else {
      promise = db.collection('products').add(productData);
    }

    promise.then(() => {
      resetForm();
    }).catch(error => {
      console.error('Error al guardar producto:', error);
      alert('Error al guardar el producto.');
      saveBtn.disabled = false;
    });
  });

  // Clicks en la lista (Editar o Eliminar)
  productList.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;

    const li = button.closest('li');
    const id = li.dataset.id;

    if (button.classList.contains('edit-btn')) {
      db.collection('products').doc(id).get().then(doc => {
        const product = doc.data();
        resetForm(); // Limpia el estado antes de cargar el nuevo

        formTitle.textContent = 'Editar Producto';
        currentEditId = id;
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-description').value = product.description;
        imageUrlInput.value = product.image;

        if (product.image) {
            currentProductImage.src = product.image;
            currentProductImage.style.display = 'block';
            noImageText.style.display = 'none';
        } else {
            currentProductImage.src = '';
            currentProductImage.style.display = 'none';
            noImageText.style.display = 'block';
        }

        saveBtn.textContent = 'Actualizar';
        cancelBtn.style.display = 'inline-block';
        productFormContainer.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (button.classList.contains('delete-btn')) {
      if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
        db.collection('products').doc(id).delete()
          .catch(error => console.error('Error al eliminar:', error));
      }
    }
  });
  
  // Función para resetear el formulario
  function resetForm() {
      productForm.reset();
      formTitle.textContent = 'Añadir Nuevo Producto';
      currentEditId = null;
      
      // Resetear estado de la imagen
      imageUrlInput.value = '';
      currentProductImage.src = '';
      currentProductImage.style.display = 'none';
      noImageText.style.display = 'block';
      
      saveBtn.textContent = 'Guardar Producto';
      saveBtn.disabled = false;
      cancelBtn.style.display = 'none';
  }

  cancelBtn.addEventListener('click', resetForm);

});
