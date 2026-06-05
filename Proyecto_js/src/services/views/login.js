import { router } from '/src/router.js';

export function renderLogin(app) {
  app.innerHTML = `
    <div class="login-container">
      <h1>Gestión de Proyectos</h1>
      <form id="login-form">
        <input type="email" id="email" placeholder="Correo electrónico" required />
        <input type="password" id="password" placeholder="Contraseña" required />
        <button type="submit">Iniciar sesión</button>
        <p id="error-msg"></p>
      </form>
    </div>
    `;

  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('error-msg');

    try {
      const response = await fetch(`http://localhost:3000/users?email=${email}`);
      const users = await response.json();

      if (users.length === 0 || users[0].password !== password) {
        errorMsg.textContent = 'Correo o contraseña incorrectos';
        return;
      }

      localStorage.setItem('session', JSON.stringify(users[0]));
      window.location.hash = '#/dashboard';
      router();

    } catch (error) {
      errorMsg.textContent = 'Error conectando al servidor';
    }
  });
}
