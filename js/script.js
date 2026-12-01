
document.addEventListener("DOMContentLoaded", () => {
    if (typeof PORTFOLIO === "undefined") {
        console.error("PORTFOLIO introuvable. Vérifiez js/data.js.");
        return;
    }

    const d = PORTFOLIO;

    const $ = (selector) => document.querySelector(selector);

    const esc = (value) =>
        String(value ?? "").replace(/[&<>"']/g, (char) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char]));

    const brandIcons = {
        linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M5.2 8.6H2.1V22h3.1V8.6zM3.65 2A1.82 1.82 0 1 0 3.7 5.64 1.82 1.82 0 0 0 3.65 2zM22 13.5c0-3.6-1.92-5.28-4.48-5.28a3.87 3.87 0 0 0-3.49 1.92V8.6h-3.1V22h3.1v-6.64c0-1.75.33-3.45 2.5-3.45 2.14 0 2.17 2.01 2.17 3.56V22H22v-8.5z"/></svg>`,
        github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 .297a12 12 0 0 0-3.79 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.334-5.467-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.292-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.628-5.48 5.921.43.372.814 1.102.814 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297z"/></svg>`
    };

    const icon = (name) =>
        brandIcons[name] || `<i data-lucide="${esc(name || "circle")}" aria-hidden="true"></i>`;

    const safe = (url) => {
        if (!url) return "";

        try {
            const parsed = new URL(url, window.location.href);

            return ["https:", "http:", "mailto:"].includes(parsed.protocol)
                ? parsed.href
                : "";
        } catch {
            return "";
        }
    };

    const html = (selector, content) => {
        const element = $(selector);

        if (element) {
            element.innerHTML = content;
        }
    };

    const txt = (selector, value) => {
        const element = $(selector);

        if (element && value != null) {
            element.textContent = value;
        }
    };

    const profile = d.profile || {};
    const links = d.links || {};

    /* ==============================
       PROFIL
    ============================== */

    txt("#name", profile.name);
    txt("#title", profile.title);
    txt("#intro", profile.intro);
    txt("#availability-text", profile.availability);
    txt("#contact-text", profile.contactText);
    txt("#footer-name", profile.name);
    txt("#year", new Date().getFullYear());

    const photo = $("#photo");

    if (photo && profile.photo) {
        photo.src = profile.photo;

        photo.onerror = () => {
            photo.style.display = "none";
        };
    }

    /* ==============================
       LOGO
    ============================== */

    document.querySelectorAll(".logo-image img").forEach((img) => {
        if (profile.logo) {
            img.src = profile.logo;
        }

        img.onerror = () => {
            img.style.display = "none";
        };
    });

    /* ==============================
       CV
    ============================== */

    const cv = links.cv || "documents/CV_Sonieva_Oliviera_Alphonse.pdf";

    ["#nav-cv", "#mobile-cv", "#contact-cv"].forEach((selector) => {
        const element = $(selector);

        if (element) {
            element.href = cv;
        }
    });

    /* ==============================
       LIENS SOCIAUX
    ============================== */

    const socials = [
        {
            name: "LinkedIn",
            url: links.linkedin,
            icon: "linkedin"
        },
        {
            name: "GitHub",
            url: links.github,
            icon: "github"
        },
        {
            name: "Email",
            url: links.email ? `mailto:${links.email}` : "",
            icon: "mail"
        }
    ].filter((item) => safe(item.url));

    const socialHTML = socials.map((item) => `
        <a
            class="social-link"
            href="${esc(safe(item.url))}"
            ${item.name === "Email"
                ? ""
                : 'target="_blank" rel="noopener noreferrer"'}
            aria-label="${esc(item.name)}"
        >
            ${icon(item.icon)}
            <span>${esc(item.name)}</span>
        </a>
    `).join("");

    html("#socials", socialHTML);
    html("#footer-socials", socialHTML);

    /* ==============================
       À PROPOS
    ============================== */

    html("#about", (profile.about || []).map((item) => `
        <article class="about-card reveal">
            <div class="about-icon">
                ${icon(item.icon || "sparkles")}
            </div>

            <div>
                ${item.title
                    ? `<h3>${esc(item.title)}</h3>`
                    : ""
                }

                <p>${esc(item.text || item.description || item)}</p>
            </div>
        </article>
    `).join(""));

    /* ==============================
       COMPÉTENCES
    ============================== */

    html("#skills", (d.skills || []).map((skill, index) => {
        const items = skill.items || skill.skills || [];

        return `
            <article
                class="skill-card reveal"
                style="--skill-index:${index}"
            >
                <div class="skill-card-header">

                    <div class="skill-icon">
                        ${icon(skill.icon || "code-2")}
                    </div>

                    <div class="skill-heading">
                        <h3>
                            ${esc(skill.category || skill.title || "Compétence")}
                        </h3>

                        <span class="skill-count">
                            ${items.length} outils
                        </span>
                    </div>

                </div>

                ${skill.description
                    ? `
                        <p class="skill-description">
                            ${esc(skill.description)}
                        </p>
                    `
                    : ""
                }

                <div class="skill-tags">
                    ${items.map((item) => `
                        <span class="skill-tag">
                            ${esc(typeof item === "string"
                                ? item
                                : item.name || item.title)}
                        </span>
                    `).join("")}
                </div>

                <div class="skill-card-footer">
                    <span class="skill-footer-line"></span>
                    <span class="skill-footer-label">
                        Domaine technique
                    </span>
                </div>
            </article>
        `;
    }).join(""));

    /* ==============================
       PROJETS
    ============================== */

    html("#projects", (d.projects || []).map((project, index) => {

        const title = project.name || project.title || "Projet";
        const images = project.images || [];
        const description = project.summary || project.description || "";
        const technologies = project.tech || project.technologies || [];
        const firstImage = images[0];

        const demoURL = safe(project.demo || project.url);
        const githubURL = safe(project.github || project.repository);

        return `
            <article class="project-card reveal">

                <div class="project-visual">

                    ${firstImage
                        ? `
                            <img
                                class="project-image"
                                src="${esc(firstImage)}"
                                alt="Illustration de ${esc(title)}"
                                loading="lazy"
                            >
                        `
                        : ""
                    }

                    <div class="project-placeholder">
                        ${icon(project.icon || "folder-code")}
                        <span>${esc(project.badge || "Projet")}</span>
                    </div>

                    <div class="project-number">
                        ${String(index + 1).padStart(2, "0")}
                    </div>

                </div>

                <div class="project-content">

                    <span class="project-badge">
                        ${esc(project.badge || "Réalisation")}
                    </span>

                    <h3>${esc(title)}</h3>

                    <p class="project-description">
                        ${esc(description)}
                    </p>

                    ${project.problem
                        ? `
                            <div class="project-detail">
                                <strong>Contexte</strong>
                                <p>${esc(project.problem)}</p>
                            </div>
                        `
                        : ""
                    }

                    ${project.role
                        ? `
                            <div class="project-detail">
                                <strong>Contribution</strong>
                                <p>${esc(project.role)}</p>
                            </div>
                        `
                        : ""
                    }

                    ${project.features?.length
                        ? `
                            <div class="project-detail">
                                <strong>Fonctionnalités</strong>

                                <ul>
                                    ${project.features.map((feature) => `
                                        <li>${esc(feature)}</li>
                                    `).join("")}
                                </ul>
                            </div>
                        `
                        : ""
                    }

                    ${project.security
                        ? `
                            <div class="project-detail">
                                <strong>Aspect sécurité</strong>
                                <p>${esc(project.security)}</p>
                            </div>
                        `
                        : ""
                    }

                    ${project.challenges
                        ? `
                            <div class="project-detail">
                                <strong>Défis techniques</strong>
                                <p>${esc(project.challenges)}</p>
                            </div>
                        `
                        : ""
                    }

                    ${technologies.length
                        ? `
                            <div class="project-technologies">
                                ${technologies.map((tech) => `
                                    <span class="technology-tag">
                                        ${esc(typeof tech === "string"
                                            ? tech
                                            : tech.name || tech.title)}
                                    </span>
                                `).join("")}
                            </div>
                        `
                        : ""
                    }

                    ${images.length > 1
                        ? `
                            <div class="project-gallery">

                                ${images.slice(1).map((image) => `
                                    <a
                                        href="${esc(image)}"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Voir la capture"
                                    >
                                        <img
                                            src="${esc(image)}"
                                            alt="Capture de ${esc(title)}"
                                            loading="lazy"
                                        >
                                    </a>
                                `).join("")}

                            </div>
                        `
                        : ""
                    }

                    <div class="project-links">

                        ${demoURL
                            ? `
                                <a
                                    class="project-link"
                                    href="${esc(demoURL)}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    ${icon("external-link")}
                                    Voir le projet
                                </a>
                            `
                            : ""
                        }

                        ${githubURL
                            ? `
                                <a
                                    class="project-link"
                                    href="${esc(githubURL)}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    ${icon("github")}
                                    Code source
                                </a>
                            `
                            : ""
                        }

                    </div>

                </div>

            </article>
        `;
    }).join(""));

    /* ==============================
       CERTIFICATIONS
    ============================== */

    html("#certs", (d.certifications || []).map((cert) => `
        <article class="certification-card reveal">

            <div class="certification-icon">
                ${icon(cert.icon || "award")}
            </div>

            <div class="certification-content">

                <span class="cert-category">
                    ${esc(cert.category || "Formation")}
                </span>

                <h3>
                    ${esc(cert.title || cert.name || "Certification")}
                </h3>

                ${cert.org || cert.organization || cert.organisme || cert.provider
                    ? `
                        <p class="certification-organization">
                            ${esc(cert.org || cert.organization || cert.organisme || cert.provider)}
                        </p>
                    `
                    : ""
                }

                ${cert.date
                    ? `
                        <span class="certification-date">
                            ${esc(cert.date)}
                        </span>
                    `
                    : ""
                }

                ${cert.description
                    ? `
                        <p>${esc(cert.description)}</p>
                    `
                    : ""
                }

            </div>

        </article>
    `).join(""));

    /* ==============================
       FORMATION
    ============================== */

    html("#education", (d.education || []).map((education) => `
        <article class="education-card reveal">

            <div class="timeline-marker"></div>

            <div class="education-content">

                <span class="education-period">
                    ${esc(education.period || education.date || education.year || "")}
                </span>

                <h3>
                    ${esc(education.title || education.degree || education.name || "")}
                </h3>

                <p class="education-institution">
                    ${esc(education.org || education.institution || education.school || "")}
                </p>

                ${education.description
                    ? `
                        <p class="education-description">
                            ${esc(education.description)}
                        </p>
                    `
                    : ""
                }

                ${education.tags?.length
                    ? `
                        <div class="skill-tags">
                            ${education.tags.map((tag) => `
                                <span class="skill-tag">
                                    ${esc(tag)}
                                </span>
                            `).join("")}
                        </div>
                    `
                    : ""
                }

            </div>

        </article>
    `).join(""));

    /* ==============================
       CONTACT
    ============================== */

    const contacts = [
        {
            title: "Email",
            value: links.email,
            url: links.email ? `mailto:${links.email}` : "",
            icon: "mail"
        },
        {
            title: "LinkedIn",
            value: "Profil professionnel",
            url: links.linkedin,
            icon: "linkedin"
        },
        {
            title: "GitHub",
            value: "Repositories et projets",
            url: links.github,
            icon: "github"
        }
    ].filter((contact) => safe(contact.url));

    html("#contact-list", contacts.map((contact) => `
        <a
            class="contact-item reveal"
            href="${esc(safe(contact.url))}"
            ${contact.title === "Email"
                ? ""
                : 'target="_blank" rel="noopener noreferrer'}
        >

            <div class="contact-item-icon">
                ${icon(contact.icon)}
            </div>

            <div class="contact-item-content">
                <h3>${esc(contact.title)}</h3>
                <p>${esc(contact.value)}</p>
            </div>

            ${icon("arrow-up-right")}

        </a>
    `).join(""));

    const emailButton = $("#contact-email-button");

    if (emailButton && links.email) {
        emailButton.href = `mailto:${links.email}`;
    }

    /* ==============================
       STATISTIQUES
    ============================== */

    const stats = [
        {
            number: (d.projects || []).length,
            label: "Projets"
        },
        {
            number: (d.skills || []).length,
            label: "Domaines techniques"
        },
        {
            number: (d.certifications || []).length,
            label: "Certifications"
        }
    ];

    html("#stats", stats.map((stat) => `
        <div class="stat-item">
            <strong>
                ${String(stat.number).padStart(2, "0")}
                <span>+</span>
            </strong>

            <span>${esc(stat.label)}</span>
        </div>
    `).join(""));

    /* ==============================
       MENU MOBILE
    ============================== */

    const menu = $("#mobile-menu");
    const openMenu = $("#menu-open");
    const closeMenu = $("#menu-close");

    const hideMenu = () => {
        menu?.classList.remove("active");
        document.body.classList.remove("menu-open");
    };

    openMenu?.addEventListener("click", () => {
        menu?.classList.add("active");
        document.body.classList.add("menu-open");
    });

    closeMenu?.addEventListener("click", hideMenu);

    menu?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", hideMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            hideMenu();
        }
    });

    /* ==============================
       HEADER
    ============================== */

    const header = $("#header");

    const updateHeader = () => {
        header?.classList.toggle("scrolled", window.scrollY > 20);
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    /* ==============================
       NAVIGATION ACTIVE
    ============================== */

    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );
                    });
                }

            });
        }, {
            rootMargin: "-35% 0px -55% 0px"
        });

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });

        /* ==============================
           ANIMATIONS
        ============================== */

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });
        }, {
            threshold: 0.08
        });

        document.querySelectorAll(".reveal").forEach((element) => {
            revealObserver.observe(element);
        });

    } else {
        document.querySelectorAll(".reveal").forEach((element) => {
            element.classList.add("visible");
        });
    }

    /* ==============================
       ICONS
    ============================== */

    if (window.lucide) {
        window.lucide.createIcons();
    }

});
