import { renderLogin } from '/src/services/views/login.js';
import { renderDashboard } from '/src/services/views/dashboard.js';
import { renderProjects } from '/src/services/views/projects.js';

export function router() {
  let session = null;
  const sessionRaw = localStorage.getItem('session');
  if (sessionRaw) {
    try {
      session = JSON.parse(sessionRaw);
    } catch {
      localStorage.removeItem('session');
      session = null;
    }
  }

  const path = window.location.hash || '#/login';
  const app = document.getElementById('app');

  // Si no hay sesión y quiere entrar a ruta privada
  if (!session && path !== '#/login') {
    window.location.hash = '#/login';
    return;
  }

  // Si ya tiene sesión y va al login, redirige al dashboard
  if (session && path === '#/login') {
    window.location.hash = '#/dashboard';
    return;
  }

  // Renderiza según la ruta
  switch (path) {
    case '#/login':
      renderLogin(app);
      break;
    case '#/dashboard':
      renderDashboard(app, session);
      break;
    case '#/projects':
      if (session.role !== 'manager') {
        window.location.hash = '#/dashboard';
        return;
      }
      renderProjects(app, session);
      break;
    default:
      window.location.hash = '#/login';
  }
}