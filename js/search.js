
document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.getElementById("menu-toggle");
    const nav = document.querySelector(".main-nav");
    const header = document.querySelector(".header-inner");

    if (!toggle || !nav) return;

    const DESKTOP_WIDTH = 768; // change to match your CSS breakpoint

    /* ---------- Helpers ---------- */
    const isOpen = () => toggle.checked;

    const setOpen = open => {
        toggle.checked = open;
        toggle.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("menu-open", open);
    };

    // Initial state
    setOpen(false);
    toggle.setAttribute("aria-controls", "main-nav");
    nav.id = nav.id || "main-nav";

    /* ---------- Keep aria-expanded in sync with the checkbox ---------- */
    toggle.addEventListener("change", () => setOpen(toggle.checked));

    /* ---------- Close the menu after clicking a link ---------- */
    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            if (isOpen()) setOpen(false);
        });
    });

    /* ---------- Close when clicking outside the header ---------- */
    document.addEventListener("click", event => {
        if (isOpen() && header && !header.contains(event.target)) {
            setOpen(false);
        }
    });

    /* ---------- Close with the Escape key ---------- */
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && isOpen()) {
            setOpen(false);
            toggle.focus();
        }
    });

    /* ---------- Reset when the window grows to desktop size ---------- */
    window.addEventListener("resize", () => {
        if (window.innerWidth > DESKTOP_WIDTH && isOpen()) {
            setOpen(false);
        }
    });

    /* ---------- Highlight the current page (case-insensitive) ---------- */
    const currentPage = (location.pathname.split("/").pop() || "index.html")
        .toLowerCase();

    nav.querySelectorAll(".nav-links a").forEach(link => {
        const href = (link.getAttribute("href") || "").toLowerCase();
        const isCurrent = href === currentPage;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    /* ---------- Search: block empty searches ---------- */
    const searchForm = nav.querySelector(".search-bar");
    const searchInput = document.getElementById("search");

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", event => {
            const query = searchInput.value.trim();
            if (query === "") {
                event.preventDefault();
                searchInput.focus();
                searchInput.placeholder = "Please type something to search";
            } else {
                searchInput.value = query;
            }
        });
    }

});