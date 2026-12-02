/* ═══════════════════════════════════════════
   SAVORY BISTRO — Interactions
   ═══════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {

    // ── Pre-select table when clicking a table card ──
    const tableCtas = document.querySelectorAll(".table-cta[data-table]");
    const tableSelect = document.getElementById("table-select");
    const bookSection = document.getElementById("book");

    tableCtas.forEach(cta => {
        cta.addEventListener("click", (e) => {
            e.preventDefault();
            const tid = cta.dataset.table;
            if (tableSelect) {
                tableSelect.value = tid;
                // Highlight the select briefly
                tableSelect.style.borderColor = "var(--gold)";
                tableSelect.style.boxShadow = "0 0 0 4px rgba(201,169,97,0.25)";
                setTimeout(() => {
                    tableSelect.style.borderColor = "";
                    tableSelect.style.boxShadow = "";
                }, 1500);
            }
            // Smooth-scroll to the booking form
            bookSection?.scrollIntoView({ behavior: "smooth", block: "start" });
            // Focus the name field after scroll
            setTimeout(() => {
                const nameField = document.querySelector('input[name="name"]');
                nameField?.focus();
            }, 700);
        });
    });

    // ── Set minimum date to today ──
    const dateField = document.getElementById("date");
    if (dateField) {
        const today = new Date().toISOString().split("T")[0];
        dateField.min = today;
        if (!dateField.value) dateField.value = today;
    }

    // ── Auto-dismiss flash messages after 5s ──
    document.querySelectorAll(".flash").forEach(el => {
        setTimeout(() => {
            el.style.transition = "opacity 0.5s, transform 0.5s";
            el.style.opacity = "0";
            el.style.transform = "translateY(-10px)";
            setTimeout(() => el.remove(), 500);
        }, 5000);
    });

    // ── Reveal-on-scroll animation ──
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".table-card, .section-head, .quote-card, .experience-img, .experience-text")
        .forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(24px)";
            el.style.transition = "opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)";
            observer.observe(el);
        });

    // ── Duplicate gallery items for seamless infinite scroll ──
    const galleryTrack = document.querySelector(".gallery-track");
    if (galleryTrack && galleryTrack.children.length) {
        // Only duplicate once (prevents infinite loop if user reloads)
        if (galleryTrack.dataset.cloned !== "true") {
            const originals = Array.from(galleryTrack.children);
            originals.forEach(item => {
                const clone = item.cloneNode(true);
                clone.setAttribute("aria-hidden", "true");
                galleryTrack.appendChild(clone);
            });
            galleryTrack.dataset.cloned = "true";
        }
    }

    // ── Smooth scroll for all in-page anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", (e) => {
            const target = document.querySelector(link.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

});
