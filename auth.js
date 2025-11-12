
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const adminPanel = document.getElementById('admin-panel');
  const logoutButton = document.getElementById('logout-btn'); // Corregido de 'logout-button' a 'logout-btn'
  const loginError = document.getElementById('login-error');
  const userEmailDisplay = document.getElementById('user-email');

  // MONITOREAR CAMBIOS DE AUTENTICACIÓN
  auth.onAuthStateChanged(user => {
    if (user) {
      // Si el usuario está autenticado, mostrar el panel de admin
      if (adminPanel) adminPanel.style.display = 'block';
      if (loginForm) loginForm.style.display = 'none';
      if (userEmailDisplay) userEmailDisplay.textContent = user.email; // Mostrar email del usuario

    } else {
      // Si no, mostrar el formulario de inicio de sesión
      if (adminPanel) adminPanel.style.display = 'none';
      if (loginForm) loginForm.style.display = 'block';
    }
  });

  // INICIO DE SESIÓN
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      auth.signInWithEmailAndPassword(email, password)
        .catch(error => {
          if (loginError) loginError.textContent = 'Error: ' + error.message;
        });
    });
  }

  // CERRAR SESIÓN
  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      auth.signOut();
    });
  }
});
