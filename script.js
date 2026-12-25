const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function() {
    mensaje.style.display = "block";

    boton.textContent = "¡Te Amo mucho! ❤️";

    boton.disabled = true;
});