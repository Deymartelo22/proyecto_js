import { router } from '/src/router.js';

export async function renderDashboard(app, session) {
  try {
    const response = await fetch('http://localhost:3000/projects');
    const projects = await response.json();

    // Filtrar según el rol
    const myProjects = session.role === 'manager' 
      ? projects 
      : projects.filter(p => p.assignedTo === session.id);

    const activos = projects.filter(p => p.status === 'In Progress').length;
    const finalizados = projects.filter(p => p.status === 'Done').length;

    app.innerHTML = `
      <nav>
        <span>Bienvenido, ${session.name}</span>
        <div>
          ${session.role === 'manager' ? '<a href="#/projects">Proyectos</a>' : ''}
          <button id="logout">Cerrar sesión</button>
        </div>
      </nav>

      <div class="dashboard">
        <h2>Dashboard</h2>

        ${session.role === 'manager' ? `
          <div class="stats">
            <div class="card">Total: ${projects.length}</div>
            <div class="card">Activos: ${activos}</div>
            <div class="card">Finalizados: ${finalizados}</div>
          </div>
        ` : `
          <div class="stats">
            <div class="card">Mis proyectos: ${myProjects.length}</div>
          </div>
        `}

        <h3>Mis Proyectos</h3>
        <div class="projects-list">
          ${myProjects.map(p => `
            <div class="project-card">
              <h4>${p.name}</h4>
              <p>${p.description}</p>
              <span class="status">${p.status}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('logout').addEventListener('click', () => {
      localStorage.removeItem('session');
      window.location.hash = '#/login';
      router();
    });

  } catch (error) {
    app.innerHTML = '<p>Error cargando datos</p>';
  }
}