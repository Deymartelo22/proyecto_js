import { router } from '/src/router.js';

export async function renderProjects(app, session) {
  try {
    const response = await fetch('http://localhost:3000/projects');
    const projects = await response.json();

    app.innerHTML = `
      <nav>
        <span>Bienvenido, ${session.name}</span>
        <div>
          <a href="#/dashboard">Dashboard</a>
          <button id="logout">Cerrar sesión</button>
        </div>
      </nav>

      <div class="container">
        <h2>Proyectos</h2>
        <button id="btn-nuevo">+ Nuevo Proyecto</button>

        <div id="form-container"></div>

        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Estado</th>
              <th>Responsable</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="tabla-proyectos">
            ${projects.map(p => `
              <tr>
                <td>${p.name}</td>
                <td>${p.description}</td>
                <td>${p.status}</td>
                <td>${p.assignedTo}</td>
                <td>
                  <button class="btn-editar" data-id="${p.id}">Editar</button>
                  <button class="btn-eliminar" data-id="${p.id}">Eliminar</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    // Logout
    document.getElementById('logout').addEventListener('click', () => {
      localStorage.removeItem('session');
      window.location.hash = '#/login';
      router();
    });

    // Mostrar formulario para crear
    document.getElementById('btn-nuevo').addEventListener('click', () => {
      mostrarFormulario(null, session);
    });

    // Editar
    document.querySelectorAll('.btn-editar').forEach(btn => {
      btn.addEventListener('click', () => {
        const proyecto = projects.find(p => p.id === parseInt(btn.dataset.id));
        mostrarFormulario(proyecto, session);
      });
    });

    // Eliminar
    document.querySelectorAll('.btn-eliminar').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (confirm('¿Eliminar este proyecto?')) {
          await fetch(`http://localhost:3000/projects/${btn.dataset.id}`, {
            method: 'DELETE'
          });
          renderProjects(app, session);
        }
      });
    });

  } catch (error) {
    app.innerHTML = '<p>Error cargando proyectos</p>';
  }
}

function mostrarFormulario(proyecto, session) {
  const container = document.getElementById('form-container');
  const esEdicion = proyecto !== null;

  container.innerHTML = `
    <div class="form-proyecto">
      <h3>${esEdicion ? 'Editar' : 'Nuevo'} Proyecto</h3>
      <input id="f-nombre" type="text" placeholder="Nombre" value="${esEdicion ? proyecto.name : ''}" required />
      <input id="f-descripcion" type="text" placeholder="Descripción" value="${esEdicion ? proyecto.description : ''}" />
      <select id="f-estado">
        <option ${esEdicion && proyecto.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
        <option ${esEdicion && proyecto.status === 'Done' ? 'selected' : ''}>Done</option>
        <option ${esEdicion && proyecto.status === 'Pending' ? 'selected' : ''}>Pending</option>
      </select>
      <input id="f-responsable" type="number" placeholder="ID Responsable" value="${esEdicion ? proyecto.assignedTo : ''}" />
      <button id="btn-guardar">Guardar</button>
      <button id="btn-cancelar">Cancelar</button>
    </div>
  `;

  document.getElementById('btn-cancelar').addEventListener('click', () => {
    container.innerHTML = '';
  });

  document.getElementById('btn-guardar').addEventListener('click', async () => {
    const datos = {
      name: document.getElementById('f-nombre').value,
      description: document.getElementById('f-descripcion').value,
      status: document.getElementById('f-estado').value,
      assignedTo: parseInt(document.getElementById('f-responsable').value)
    };

    if (esEdicion) {
      await fetch(`http://localhost:3000/projects/${proyecto.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });
    } else {
      await fetch('http://localhost:3000/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });
    }

    container.innerHTML = '';
    renderProjects(document.getElementById('app'), session);
  });
}
