
# Blueprint: La Panadería de Karla

## Visión General

Esta aplicación web es un catálogo digital para "La Panadería de Karla", una panadería artesanal. Su propósito es mostrar los productos de la tienda de una manera atractiva y organizada, permitiendo a los clientes explorar el menú completo. La aplicación cuenta con un panel de administración protegido por contraseña para que el dueño pueda gestionar el inventario de productos (añadir, editar y eliminar).

El proyecto está construido sin frameworks, utilizando tecnologías web modernas (Web Components, ES Modules) y está integrado con Firebase para la base de datos (Firestore), autenticación (Auth) y almacenamiento de imágenes (Storage).

---

## Arquitectura y Diseño

### **Estilo y Diseño (Frontend)**

- **Diseño Visual:** Moderno, limpio y acogedor. Utiliza imágenes de alta calidad, una paleta de colores cálidos y una tipografía clara y legible.
- **Componentes:**
    - **Header/Navbar:** Navegación principal fija con logo y enlaces a las secciones. Incluye un menú hamburguesa para dispositivos móviles.
    - **Sección Hero:** Una imagen de bienvenida impactante con un eslogan y un llamado a la acción claro ("Explorar Menú").
    - **Sección de Menú:**
        - **Filtros de Categoría:** Botones visuales (con imagen y texto) para filtrar productos por categoría (Pan de Dulce, Pan de Sal, Pasteles, etc.).
        - **Grid de Productos:** Los productos de la categoría seleccionada se muestran en una cuadrícula responsiva. Cada producto tiene su imagen y nombre.
        - **Modal de Producto:** Al hacer clic en un producto, se abre una ventana modal con una imagen más grande y una descripción detallada.
    - **Galería de Fotos Inicial:** Un componente Web Component (`<photo-gallery>`) muestra un carrusel de imágenes atractivo antes de que el usuario seleccione una categoría.
    - **Sección "Sobre Nosotros":** Presenta la historia y filosofía de la panadería.
    - **Footer:** Incluye información de contacto, dirección y copyright.
- **Responsividad:** El diseño es completamente adaptable a diferentes tamaños de pantalla (móvil y escritorio).

### **Funcionalidad (Backend - Firebase)**

- **Base de Datos (Firestore):**
    - **Colección `products`:** Almacena todos los productos. Cada documento tiene los campos: `name`, `category`, `description`, y `image` (URL de la imagen en Storage).
    - **Reglas de Seguridad:** Permiten la lectura pública de los productos (`allow read: if true;`) pero solo permiten la escritura a usuarios autenticados (`allow write: if request.auth != null;`).
    - **Índices:** Se ha creado un índice compuesto en la colección `products` para permitir consultas complejas (filtrar por `category` y ordenar por `name`).
- **Autenticación (Firebase Auth):**
    - Se utiliza para proteger el panel de administración. Solo los usuarios registrados (el administrador) pueden iniciar sesión.
- **Almacenamiento (Firebase Storage):**
    - Las imágenes de los productos subidas desde el panel de administración se guardan en la carpeta `product-images/`.

### **Panel de Administración (`admin.html`)**

- **Login:** Una página de inicio de sesión simple y segura.
- **Gestión de Productos:**
    - **Visualización:** Muestra una lista de todos los productos existentes, agrupados por categoría.
    - **Crear:** Un formulario permite añadir nuevos productos, subiendo una imagen y rellenando sus detalles.
    - **Editar:** Permite modificar la información de un producto existente.
    - **Eliminar:** Permite quitar productos de la base de datos.

---

## Plan de Acción Actual

**Incidencia:** La página principal muestra "No hay productos disponibles en esta categoría" a pesar de haber migrado los datos y creado el índice en Firestore.

**Hipótesis:** Es muy probable que los documentos de los productos en Firestore no tengan el campo `category` establecido correctamente, por lo que la consulta `where('category', '==', categoryName)` no devuelve resultados.

**Pasos para la Solución:**

1.  **Inspeccionar Datos en Firestore:** Acceder a la consola de Firebase, navegar a la base de datos de Firestore y revisar varios documentos dentro de la colección `products` para verificar si el campo `category` existe y tiene el valor esperado (ej. "pan-dulce").
2.  **Corregir Datos (Si es necesario):**
    - **Opción A (Manual):** Si son pocos productos, editarlos manualmente en la consola de Firebase para añadir o corregir el campo `category`.
    - **Opción B (Script):** Si son muchos productos, ejecutar un nuevo script en la consola del navegador (desde `admin.html` tras iniciar sesión) para actualizar todos los documentos y asegurarse de que el campo `category` esté presente y correcto.
3.  **Verificación Final:** Una vez corregidos los datos, recargar la página principal. Los productos deberían aparecer ahora en sus respectivas categorías.
