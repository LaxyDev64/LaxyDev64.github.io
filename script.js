const boton = document.getElementById("btn-saludo");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {
  mensaje.textContent = "¡Funciona! Ya tienes interactividad con JavaScript.";
});
