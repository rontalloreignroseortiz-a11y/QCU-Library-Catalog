/* About Us page */
document.addEventListener("DOMContentLoaded", () => {

    
    const style = document.createElement("style");
    style.textContent = `
        .reveal { opacity: 0; transform: translateY(24px);
                  transition: opacity .6s ease, transform .6s ease; }
        .reveal.visible { opacity: 1; transform: none; }

        .back-to-top { position: fixed; right: 20px; bottom: 20px;
                       width: 44px; height: 44px; border: none;
                       border-radius: 50%; background: #1a4d8f; color: #fff;
                       font-size: 20px; cursor: pointer; opacity: 0;
                       pointer-events: none; transition: opacity .3s ease;
                       z-index: 1000; }
        .back-to-top.show { opacity: 1; pointer-events: auto; }

        .img-fallback { display: flex; align-items: center;
                        justify-content: center; background: #1a4d8f;
                        color: #fff; font-weight: bold; font-size: 2rem; }
    `;
    document.head.appendChild(style);


   
    const currentPage = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(link => {
        const isCurrent = link.getAttribute("href") === currentPage;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });


    
    const searchForm = document.querySelector(".search-bar");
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


    
    const revealTargets = document.querySelectorAll(
        ".about-intro p, .campus-card, .catalog-card"
    );
    revealTargets.forEach(el => el.classList.add("reveal"));

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealTargets.forEach(el => observer.observe(el));
    } else {
        // Older browsers: just show everything
        revealTargets.forEach(el => el.classList.add("visible"));
    }


   
    document.querySelectorAll(".catalog-card img").forEach(img => {
        img.addEventListener("error", () => {
            const initials = img.alt
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map(word => word[0].toUpperCase())
                .join("");

            const placeholder = document.createElement("div");
            placeholder.className = "img-fallback";
            placeholder.textContent = initials;
            placeholder.style.width = (img.clientWidth || 120) + "px";
            placeholder.style.height = (img.clientHeight || 120) + "px";
            placeholder.setAttribute("role", "img");
            placeholder.setAttribute("aria-label", img.alt);

            img.replaceWith(placeholder);
        }, { once: true });
    });


    
    const topButton = document.createElement("button");
    topButton.className = "back-to-top";
    topButton.type = "button";
    topButton.setAttribute("aria-label", "Back to top");
    topButton.textContent = "\u2191";
    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {
        topButton.classList.toggle("show", window.scrollY > 300);
    }, { passive: true });

    topButton.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

});