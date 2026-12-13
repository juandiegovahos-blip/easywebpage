
const formulario = document.getElementById("contact-form");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const negocio = document.getElementById("negocio").value;
  const email = document.getElementById("email").value;
  const servicio = document.getElementById("servicio").value;
  const mensaje = document.getElementById("mensaje").value;

  const asunto = encodeURIComponent("Nueva solicitud de presupuesto");
  const cuerpo = encodeURIComponent(
    "Nombre: " + nombre +
    "\nNegocio: " + negocio +
    "\nCorreo: " + email +
    "\nServicio: " + servicio +
    "\nMensaje: " + mensaje
  );

  window.location.href =
    "mailto:easywebpage1@gmail.com?subject=" +
    asunto + "&body=" + cuerpo;
});
// Seleccionar automáticamente el servicio desde los botones
document.querySelectorAll('.price-card .button, .maintenance .button').forEach(boton => {
  boton.addEventListener('click', function () {
    const tarjeta = this.closest('article, .maintenance');
    const nombre = tarjeta.querySelector('h3').textContent.trim();

    const selector = document.getElementById('servicio');

    if (nombre.includes('Web básica')) {
      selector.value = 'Web básica';
    } else if (nombre.includes('Web profesional')) {
      selector.value = 'Web profesional';
    } else if (nombre.includes('Renovación web')) {
      selector.value = 'Renovación web';
    } else if (nombre.includes('Mantenimiento')) {
      selector.value = 'Mantenimiento mensual';
    }
  });
});
