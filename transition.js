// Ai helped me a bit with the java script//
const flood = document.getElementById("page-transition");
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let navigating = false;

// Reveal the incoming page
if (sessionStorage.getItem("pageTransition")) {
    sessionStorage.removeItem("pageTransition");

    if (!reducedMotion.matches && flood) {
        flood.style.transition = "none";
        flood.classList.add("cover");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                flood.style.transition = "";
                document.documentElement.classList.remove(
                    "transition-arriving"
                );
                flood.classList.remove("cover");
                flood.classList.add("reveal");
            });
        });
    }
}

document.documentElement.classList.remove(
    "transition-arriving"
);

// Animate internal navigation
document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");

    if (
        !link ||
        !flood ||
        reducedMotion.matches ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
    ) return;

    const destination = new URL(link.href);

    if (destination.origin !== location.origin) return;
    if (destination.href === location.href) return;

    if (
        destination.pathname === location.pathname &&
        destination.search === location.search &&
        destination.hash
    ) return;

    event.preventDefault();

    if (navigating) return;
    navigating = true;

    flood.style.transition = "none";
    flood.classList.remove("reveal", "cover");

    // Reset the panel below the screen
    void flood.offsetWidth;

    flood.style.transition = "";
    flood.classList.add("cover");

    sessionStorage.setItem("pageTransition", "true");

    setTimeout(() => {
        window.location.href = destination.href;
    }, 450);
});

// Reset when returning through browser history
window.addEventListener("pageshow", (event) => {
    if (event.persisted && flood) {
        navigating = false;
        flood.classList.remove("cover", "reveal");
        sessionStorage.removeItem("pageTransition");
    }
});
