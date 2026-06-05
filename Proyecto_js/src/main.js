import { router } from '/src/router.js';

//Cuando carga la pagina, inicia el router
document.addEventListener('DOMContentLoaded', () => {
    router();
});

// Cuando el usuario cambia el hash en la URL
window.addEventListener('hashchange', () => {
    router();
});

//Cuando el usuario navega (boton atras/adelante)
window.addEventListener('popstate', () => {
    router();
});
