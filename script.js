const VERSION = "1.0.0";

const version = document.getElementById("version");
const button = document.getElementById("btnTest");
const message = document.getElementById("message");

version.textContent = `Versión ${VERSION}`;

button.addEventListener("click", () => {
    const hora = new Date().toLocaleTimeString("es-ES");

    message.textContent =
        `✓ JavaScript funcionando correctamente · ${hora}`;
});
