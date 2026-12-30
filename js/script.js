
/* =====================================================
   1. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });

    document.addEventListener("click", function (event) {

        const clickedInsideNav = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideNav && !clickedToggle) {

            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        }

    });

}


/* =====================================================
   2. EMAILJS CONFIGURATION
===================================================== */

// Masukkan EmailJS credentials awak di sini.

const EMAILJS_PUBLIC_KEY = "YNbZrmjNpWkefy2we";
const EMAILJS_SERVICE_ID = "service_p5akkkp";
const EMAILJS_TEMPLATE_ID = "template_6w28o68";

const emailJSConfigured =
    EMAILJS_PUBLIC_KEY !== "" &&
    EMAILJS_SERVICE_ID !== "" &&
    EMAILJS_TEMPLATE_ID !== "";

if (window.emailjs && emailJSConfigured) {

    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });

}


/* =====================================================
   3. CONTACT FORM
===================================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const submitButton = document.getElementById("submitButton");
    const buttonText = document.getElementById("buttonText");
    const formStatus = document.getElementById("formStatus");

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        function showFormStatus(message, color) {

            if (formStatus) {
                formStatus.textContent = message;
                formStatus.style.color = color;
            }

        }

        if (!window.emailjs) {

            showFormStatus(
                "Unable to connect to the email service. Please try again later.",
                "#C45B68"
            );

            return;

        }

        if (!emailJSConfigured) {

            showFormStatus(
                "Email service is not configured yet. Please check your EmailJS credentials.",
                "#C45B68"
            );

            return;

        }

        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const subject = document.getElementById("subject")?.value.trim();
        const message = document.getElementById("message")?.value.trim();

        if (!name || !email || !subject || !message) {

            showFormStatus(
                "Please complete all fields before sending.",
                "#C45B68"
            );

            return;

        }

        if (submitButton) {
            submitButton.disabled = true;
        }

        if (buttonText) {
            buttonText.textContent = "Sending...";
        }

        showFormStatus(
            "Please wait. Sending your message...",
            "#526F9D"
        );

        try {

            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                contactForm
            );

            showFormStatus(
                "Your message has been sent successfully! Thank you for reaching out.",
                "#3A9470"
            );

            contactForm.reset();

        } catch (error) {

            console.error("EmailJS Error:", error);

            showFormStatus(
                "Sorry, your message could not be sent. Please try again.",
                "#C45B68"
            );

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
            }

            if (buttonText) {
                buttonText.textContent = "Send Message ↗";
            }

        }

    });

}


/* =====================================================
   4. PROJECT DETAILS DATA
===================================================== */

const projectData = {

    /* -------------------------------------------------
       DESIGNIQUE
    ------------------------------------------------- */

    designique: {

        title: "Designique",

        category: "FINAL YEAR PROJECT",

        subtitle: "Fashion Design Management and Clothing Ordering System",

        overview:
            "Designique is a web-based system developed for Fashion Design students at Kolej Vokasional Sepang. The system provides a platform for students to create, organise and manage their fashion design portfolios. It also includes clothing ordering and purchasing features for customers, bringing portfolio management and customer order processes together in one platform.",

        objectives: [
            "To provide a digital platform for Fashion Design students to create and manage their portfolios.",
            "To organise fashion design portfolios and related information systematically.",
            "To provide customers with a platform to browse and order clothing.",
            "To streamline portfolio management and clothing ordering processes."
        ],

        features: [
            "Fashion design portfolio creation and management.",
            "Digital presentation of students' fashion designs.",
            "Clothing browsing and ordering.",
            "Customer purchasing functionality."
        ],

        contribution:
            "Contributed to the development of Designique, a web-based platform that supports fashion portfolio management and customer clothing orders. My involvement focused on developing the system as a digital solution for Fashion Design students and their customers.",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Web Development"
        ],

        images: [
            {
                src: "images/projects/designique/cover.png",
                caption: "Designique Homepage"
            },
            {
                src: "images/projects/designique/dashboard.png",
                caption: "Designique Dashboard"
            },
            {
                src: "images/projects/designique/portfolio.png",
                caption: "Portfolio Management"
            }
        ]

    },


    /* -------------------------------------------------
       JOMEXPLORE MALAYSIA
    ------------------------------------------------- */

    jomexplore: {

        title: "JomExplore Malaysia",

        category: "INTERACTIVE WEB APPLICATION · PWA",

        subtitle: "Malaysian Destination Discovery Quiz Application",

        overview:
            "JomExplore Malaysia is an interactive quiz application designed to introduce users to destinations across Malaysia. Users can explore Malaysian places by guessing destinations based on pictures through an engaging quiz experience. The application is developed using HTML, CSS and JavaScript, with Progressive Web App (PWA) capabilities.",

        objectives: [
            "To introduce users to interesting destinations across Malaysia.",
            "To create an interactive learning experience through picture-based destination quizzes.",
            "To encourage users to discover Malaysian tourism locations in an engaging way.",
            "To provide a web application with Progressive Web App capabilities."
        ],

        features: [
            "User login and registration.",
            "Interactive destination guessing quiz using pictures.",
            "How to Play guide for users.",
            "Quiz result and score display.",
            "Progressive Web App (PWA) support."
        ],

        contribution:
            "Developed JomExplore Malaysia as an interactive destination quiz application. My involvement included developing the user interface, implementing the quiz experience and creating the login, registration, home, How to Play, quiz and result pages using HTML, CSS and JavaScript. PWA capabilities were also incorporated into the application.",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Progressive Web App (PWA)"
        ],

        images: [
            {
                src: "images/projects/jomexploremalaysia/login.png",
                caption: "Login Page"
            },
            {
                src: "images/projects/jomexploremalaysia/register.png",
                caption: "Registration Page"
            },
            {
                src: "images/projects/jomexploremalaysia/home.png",
                caption: "Home Page"
            },
            {
                src: "images/projects/jomexploremalaysia/howtoplay.png",
                caption: "How to Play Guide"
            },
            {
                src: "images/projects/jomexploremalaysia/quiz.png",
                caption: "Destination Guessing Quiz"
            },
            {
                src: "images/projects/jomexploremalaysia/result.png",
                caption: "Quiz Result"
            }
        ]

    },


    /* -------------------------------------------------
       HERS
    ------------------------------------------------- */

    hers: {

        title: "HERS",

        category: "INNOVATION PROJECT",

        subtitle: "Menstrual Record and Prayer Attendance Management System",

        overview:
            "HERS is a digital system developed to manage female students' menstrual records and congregational prayer attendance at Kolej Vokasional Kuala Selangor. The project focuses on introducing a more organised digital approach to record management.",

        objectives: [
            "To digitise the management of female students' menstrual records.",
            "To support the management of congregational prayer attendance.",
            "To improve the organisation of student records.",
            "To introduce a digital solution for the intended school management processes."
        ],

        features: [
            "Digital menstrual record management.",
            "Prayer attendance management.",
            "Administrative record management."
        ],

        contribution:
            "Led the HERS innovation project, focusing on the development of a digital system for managing female students' menstrual records and congregational prayer attendance at Kolej Vokasional Kuala Selangor.",

        technologies: [
            "System Development",
            "Digital Record Management"
        ],

        images: [
            {
                src: "images/projects/hers/dashboard.png",
                caption: "HERS Dashboard"
            },
            {
                src: "images/projects/hers/qr.png",
                caption: "HERS QR Interface"
            }
        ]

    },


    /* -------------------------------------------------
       DURIAN RADAR
    ------------------------------------------------- */

    durian: {

        title: "Durian Radar",

        category: "INNOVATION PROJECT",

        subtitle: "Durian Stall Locator and Freshness Monitoring System",

        overview:
            "Durian Radar is an innovation project that aims to help users locate durian stalls through community reports while providing information about durian freshness status. The concept focuses on connecting users with useful location and freshness information.",

        objectives: [
            "To help users discover durian stalls through a digital platform.",
            "To provide a way for users to share community reports.",
            "To present information about durian freshness status.",
            "To make durian stall discovery more convenient for users."
        ],

        features: [
            "Durian stall location information.",
            "Community reporting.",
            "Durian freshness status information."
        ],

        contribution:
            "Participated in the Durian Radar innovation project, which focused on developing a digital solution to help users locate durian stalls and access community-reported durian freshness information.",

        technologies: [
            "Web Application",
            "Digital Information System"
        ],

        images: [
            {
                src: "images/projects/durian-radar/admin.png",
                caption: "Admin Interface"
            },
            {
                src: "images/projects/durian-radar/homepage.png",
                caption: "Homepage"
            },
            {
                src: "images/projects/durian-radar/laporkan.png",
                caption: "Report Interface"
            }
        ]

    },


    /* -------------------------------------------------
       CO-ART
    ------------------------------------------------- */

    coart: {

        title: "Co-Art",

        category: "E-COMMERCE PROJECT",

        subtitle: "Student Artwork E-Commerce Website",

        overview:
            "Co-Art is an e-commerce website developed to showcase and sell artwork created by Animation students at Kolej Vokasional Kuala Selangor. The platform provides an online marketplace where students can display their creative works and customers can browse and purchase artwork.",

        objectives: [
            "To provide an online platform to showcase students' artwork.",
            "To create a digital marketplace for Animation students.",
            "To allow customers to browse available artwork.",
            "To support the online purchasing of student-created artwork."
        ],

        features: [
            "Online artwork showcase.",
            "Artwork browsing.",
            "Student creative work presentation.",
            "Online purchasing concept."
        ],

        contribution:
            "Developed an e-commerce website to showcase and sell artwork created by Animation students at Kolej Vokasional Kuala Selangor. The project focused on creating an online marketplace for student artwork.",

        technologies: [
            "Web Development",
            "E-Commerce"
        ],

        images: []

    },


    /* -------------------------------------------------
       TECHDKA
    ------------------------------------------------- */

    techdka: {

        title: "TechDKA",

        category: "WORDPRESS WEBSITE MANAGEMENT",

        subtitle: "Website Audit & Optimization",

        overview:
            "TechDKA is the official digital portal for the Diploma in Computer Technology programme at Kolej Vokasional Kuala Selangor. The project involved conducting a basic WordPress website audit, reviewing website security and performance, and implementing minor maintenance improvements.",

        objectives: [
            "To evaluate the website's basic security and accessibility.",
            "To identify outdated WordPress plugins and themes.",
            "To analyse website performance on mobile and desktop devices.",
            "To improve website maintenance through plugin updates and caching."
        ],

        features: [
            "WordPress dashboard management.",
            "Active theme and plugin review.",
            "HTTPS status checking.",
            "WordPress endpoint accessibility checking.",
            "Website performance analysis using PageSpeed Insights.",
            "Plugin updating and caching configuration."
        ],

        contribution:
            "Conducted a basic WordPress website audit for TechDKA. Reviewed the active Astra theme and installed plugins, identified outdated components, updated the Elementor plugin, installed LiteSpeed Cache, checked HTTPS and WordPress endpoint accessibility, and evaluated mobile and desktop performance using PageSpeed Insights.",

        technologies: [
            "WordPress",
            "Elementor",
            "Astra Theme",
            "LiteSpeed Cache",
            "PageSpeed Insights"
        ],

        images: [
            {
                src: "images/projects/techdka/cover.png",
                caption: "TechDKA Official Website Homepage"
            }
        ]

    }

};


/* =====================================================
   5. PROJECT MODAL ELEMENTS
===================================================== */

const projectModal = document.getElementById("projectModal");

const closeProjectModal = document.getElementById("closeProjectModal");

const modalOverlay = document.getElementById("modalOverlay");

const modalProjectTitle = document.getElementById("modalProjectTitle");

const modalProjectCategory = document.getElementById("modalProjectCategory");

const modalProjectSubtitle = document.getElementById("modalProjectSubtitle");

const modalOverview = document.getElementById("modalOverview");

const modalObjectives = document.getElementById("modalObjectives");

const modalFeatures = document.getElementById("modalFeatures");

const modalContribution = document.getElementById("modalContribution");

const modalTechnologies = document.getElementById("modalTechnologies");

const projectGallerySection = document.getElementById("projectGallerySection");

const galleryImage = document.getElementById("galleryImage");

const galleryCounter = document.getElementById("galleryCounter");

const galleryThumbnails = document.getElementById("galleryThumbnails");

const galleryPrev = document.getElementById("galleryPrev");

const galleryNext = document.getElementById("galleryNext");

const openLightbox = document.getElementById("openLightbox");

const imageLightbox = document.getElementById("imageLightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const closeLightbox = document.getElementById("closeLightbox");

const lightboxPrev = document.getElementById("lightboxPrev");

const lightboxNext = document.getElementById("lightboxNext");


let currentProject = null;

let currentImageIndex = 0;


/* =====================================================
   6. PROJECT GALLERY FUNCTIONS
===================================================== */

function updateProjectGallery() {

    if (
        !currentProject ||
        !currentProject.images ||
        currentProject.images.length === 0
    ) {
        return;
    }

    if (!galleryImage || !galleryThumbnails || !galleryCounter) {
        return;
    }

    const images = currentProject.images;

    currentImageIndex =
        (currentImageIndex + images.length) % images.length;

    const currentImage = images[currentImageIndex];

    // Main image
    galleryImage.src = currentImage.src;
    galleryImage.alt = currentImage.caption;

    // Image counter
    galleryCounter.textContent =
        `${String(currentImageIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

    // Rebuild thumbnails
    galleryThumbnails.innerHTML = "";

    images.forEach((image, index) => {

        const thumbnail = document.createElement("button");

        thumbnail.className = "gallery-thumbnail";
        thumbnail.type = "button";

        thumbnail.setAttribute(
            "aria-label",
            `Show ${image.caption}`
        );

        if (index === currentImageIndex) {
            thumbnail.classList.add("active");
        }

        const thumbnailImage = document.createElement("img");

        thumbnailImage.src = image.src;
        thumbnailImage.alt = image.caption;

        thumbnail.appendChild(thumbnailImage);

        thumbnail.addEventListener("click", function () {

            currentImageIndex = index;

            updateProjectGallery();

        });

        galleryThumbnails.appendChild(thumbnail);

    });

}


/* =====================================================
   7. CHANGE GALLERY IMAGE
===================================================== */

function changeGalleryImage(direction) {

    if (!currentProject || currentProject.images.length === 0) {
        return;
    }

    currentImageIndex += direction;

    updateProjectGallery();

}


/* =====================================================
   8. OPEN PROJECT DETAILS
===================================================== */

document.querySelectorAll(".view-project-btn").forEach(button => {

    button.addEventListener("click", function () {

        if (!projectModal) {
            console.error("Project modal was not found in the HTML.");
            return;
        }

        const projectId = this.dataset.project;

        const project = projectData[projectId];

        if (!project) {

            console.error("Project not found:", projectId);

            return;

        }

        currentProject = project;

        currentImageIndex = 0;


        // Project heading
        if (modalProjectTitle) {
            modalProjectTitle.textContent = project.title;
        }

        if (modalProjectCategory) {
            modalProjectCategory.textContent = project.category;
        }

        if (modalProjectSubtitle) {
            modalProjectSubtitle.textContent = project.subtitle;
        }


        // Overview
        if (modalOverview) {
            modalOverview.textContent = project.overview;
        }


        // Objectives
        if (modalObjectives) {

            modalObjectives.innerHTML = "";

            project.objectives.forEach(objective => {

                const li = document.createElement("li");

                li.textContent = objective;

                modalObjectives.appendChild(li);

            });

        }


        // Features
        if (modalFeatures) {

            modalFeatures.innerHTML = "";

            project.features.forEach(feature => {

                const li = document.createElement("li");

                li.textContent = feature;

                modalFeatures.appendChild(li);

            });

        }


        // Contribution
        if (modalContribution) {
            modalContribution.textContent = project.contribution;
        }


        // Technologies
        if (modalTechnologies) {

            modalTechnologies.innerHTML = "";

            project.technologies.forEach(technology => {

                const tag = document.createElement("span");

                tag.textContent = technology;

                modalTechnologies.appendChild(tag);

            });

        }


        // Project gallery
        if (projectGallerySection) {

            if (project.images.length > 0) {

                projectGallerySection.style.display = "block";

                updateProjectGallery();

            } else {

                projectGallerySection.style.display = "none";

            }

        }


        // Show modal
        projectModal.classList.add("active");

        projectModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";


        // Reset modal scroll position
        const modalContent = projectModal.querySelector(
            ".project-modal-content"
        );

        if (modalContent) {
            modalContent.scrollTop = 0;
        }

    });

});


/* =====================================================
   9. CLOSE PROJECT DETAILS
===================================================== */

function closeProjectDetails() {

    if (!projectModal) {
        return;
    }

    projectModal.classList.remove("active");

    projectModal.setAttribute("aria-hidden", "true");

    closeImageLightbox();

    document.body.style.overflow = "";

}


if (closeProjectModal) {

    closeProjectModal.addEventListener(
        "click",
        closeProjectDetails
    );

}


if (modalOverlay) {

    modalOverlay.addEventListener(
        "click",
        closeProjectDetails
    );

}


/* =====================================================
   10. GALLERY NAVIGATION
===================================================== */

if (galleryPrev) {

    galleryPrev.addEventListener("click", function () {

        changeGalleryImage(-1);

    });

}


if (galleryNext) {

    galleryNext.addEventListener("click", function () {

        changeGalleryImage(1);

    });

}


/* =====================================================
   11. IMAGE LIGHTBOX / ZOOM
===================================================== */

function openImageLightbox() {

    if (
        !currentProject ||
        currentProject.images.length === 0 ||
        !imageLightbox ||
        !lightboxImage
    ) {
        return;
    }

    const currentImage = currentProject.images[currentImageIndex];

    lightboxImage.src = currentImage.src;

    lightboxImage.alt = currentImage.caption;

    if (lightboxCaption) {
        lightboxCaption.textContent = currentImage.caption;
    }

    imageLightbox.classList.add("active");

    imageLightbox.setAttribute("aria-hidden", "false");

}


function closeImageLightbox() {

    if (!imageLightbox) {
        return;
    }

    imageLightbox.classList.remove("active");

    imageLightbox.setAttribute("aria-hidden", "true");

}


if (openLightbox) {

    openLightbox.addEventListener(
        "click",
        openImageLightbox
    );

}


if (closeLightbox) {

    closeLightbox.addEventListener(
        "click",
        closeImageLightbox
    );

}


if (imageLightbox) {

    imageLightbox.addEventListener("click", function (event) {

        if (event.target === imageLightbox) {

            closeImageLightbox();

        }

    });

}


/* =====================================================
   12. LIGHTBOX IMAGE NAVIGATION
===================================================== */

function changeLightboxImage(direction) {

    if (
        !currentProject ||
        currentProject.images.length === 0 ||
        !lightboxImage
    ) {
        return;
    }

    currentImageIndex += direction;

    updateProjectGallery();

    const currentImage = currentProject.images[currentImageIndex];

    lightboxImage.src = currentImage.src;

    lightboxImage.alt = currentImage.caption;

    if (lightboxCaption) {
        lightboxCaption.textContent = currentImage.caption;
    }

}


if (lightboxPrev) {

    lightboxPrev.addEventListener("click", function () {

        changeLightboxImage(-1);

    });

}


if (lightboxNext) {

    lightboxNext.addEventListener("click", function () {

        changeLightboxImage(1);

    });

}


/* =====================================================
   13. KEYBOARD CONTROLS
===================================================== */

document.addEventListener("keydown", function (event) {

    // Lightbox controls
    if (imageLightbox && imageLightbox.classList.contains("active")) {

        if (event.key === "Escape") {

            closeImageLightbox();

        }

        if (event.key === "ArrowLeft") {

            changeLightboxImage(-1);

        }

        if (event.key === "ArrowRight") {

            changeLightboxImage(1);

        }

        return;

    }


    // Project modal controls
    if (projectModal && projectModal.classList.contains("active")) {

        if (event.key === "Escape") {

            closeProjectDetails();

        }

    }

});


/* =====================================================
   14. PWA SERVICE WORKER
===================================================== */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function () {

        navigator.serviceWorker.register("./service-worker.js")

            .then(function (registration) {

                console.log(
                    "PWA Service Worker registered:",
                    registration.scope
                );

            })

            .catch(function (error) {

                console.error(
                    "PWA registration failed:",
                    error
                );

            });

    });

}


/* =====================================================
   END OF SCRIPT
===================================================== */
