
// Menú de navegación.
// El menú móvil es un <details> nativo: se abre y se cierra sin JavaScript y
// los enlaces siguen disponibles si este script falla o no se carga.
// Este script solo añade mejoras: cerrar con Escape, al pulsar fuera del menú
// y al cambiar entre móvil y escritorio.

function iniciarMenu() {
    const menu = document.querySelector(".nav-menu");
    const boton = menu && menu.querySelector(".menu-toggle");

    if (!menu || !boton) {
        return;
    }

    document.addEventListener("click", (event) => {
        if (menu.open && !menu.contains(event.target)) {
            menu.open = false;
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.open) {
            menu.open = false;
            boton.focus();
        }
    });

    // Al pasar a móvil, el navegador descarta el foco de un enlace que queda
    // oculto y lo notifica con focusout sin relatedTarget, antes de que cambie
    // la media query. Si el foco quedó en el documento, vuelve al botón en el
    // siguiente fotograma, cuando ya es visible. Si el enlace seguía visible
    // (el usuario salió del menú por su cuenta), no se toca el foco.
    menu.addEventListener("focusout", (event) => {
        const oculto = event.target.checkVisibility
            && !event.target.checkVisibility();

        if (event.relatedTarget || !oculto) {
            return;
        }

        requestAnimationFrame(() => {
            if (document.activeElement === document.body
                && boton.checkVisibility()) {
                boton.focus({ preventScroll: true });
            }
        });
    });

    if (!window.matchMedia) {
        return;
    }

    // Misma condición que la media query del menú móvil en style.css
    const vistaMovil = window.matchMedia("(max-width: 900px)");

    // Al cruzar el breakpoint, el menú vuelve a estar cerrado. Si un enlace
    // tenía el foco, el foco pasa al botón cuando este es visible.
    vistaMovil.addEventListener("change", () => {
        const enlaceConFoco = menu.contains(document.activeElement)
            && document.activeElement !== boton;

        menu.open = false;

        if (enlaceConFoco) {
            boton.focus();
        }
    });
}

iniciarMenu();
