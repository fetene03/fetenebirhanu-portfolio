
// =====================================
// PORTFOLIO WEBSITE - JAVASCRIPT
// =====================================

// 1. Mobile Navigation
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// 3. Console Confirmation
console.log("Portfolio JavaScript loaded successfully.");

// 4. Interactive Gallery

const gallery = document.querySelector(".gallery-section");

if (gallery) {
    const filterButtons = gallery.querySelectorAll(".gallery-filter");
    const galleryItems = Array.from(
        gallery.querySelectorAll(".gallery-item")
    );

    const lightbox = gallery.querySelector(".gallery-lightbox");
    const lightboxImage = gallery.querySelector(".lightbox-image");
    const lightboxCaption = gallery.querySelector(".lightbox-caption");

    const closeButton = gallery.querySelector(".lightbox-close");
    const prevButton = gallery.querySelector(".lightbox-prev");
    const nextButton = gallery.querySelector(".lightbox-next");

    let visibleItems = galleryItems;
    let currentIndex = 0;

    // Filter Gallery Photos
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach((btn) => {
                const isActive = btn === button;

                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-pressed", String(isActive));
            });

            galleryItems.forEach((item) => {
                const matches =
                    selectedFilter === "all" ||
                    item.dataset.category === selectedFilter;

                item.hidden = !matches;
            });

            visibleItems = galleryItems.filter(
                (item) => !item.hidden
            );
        });
    });

    // Open Lightbox
    function openLightbox(index) {
        if (!visibleItems.length) return;

        currentIndex =
            (index + visibleItems.length) % visibleItems.length;

        const selectedItem = visibleItems[currentIndex];
        const image = selectedItem.querySelector("img");

        lightboxImage.src = selectedItem.dataset.full;
        lightboxImage.alt = image.alt;

        lightboxCaption.textContent =
            selectedItem.querySelector(".gallery-caption").textContent;

        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    // Close Lightbox
    function closeLightbox() {
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImage.removeAttribute("src");
        document.body.style.overflow = "";
    }

    // Previous Photo
    function showPrevious() {
        openLightbox(currentIndex - 1);
    }

    // Next Photo
    function showNext() {
        openLightbox(currentIndex + 1);
    }

    // Gallery Photo Click
    galleryItems.forEach((item) => {
        item.addEventListener("click", () => {
            const index = visibleItems.indexOf(item);
            if (index !== -1) {
                openLightbox(index);
            }
        });
    });

    // Lightbox Controls
    closeButton.addEventListener("click", closeLightbox);
    prevButton.addEventListener("click", showPrevious);
    nextButton.addEventListener("click", showNext);

    // Close when clicking the background
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard Controls
    document.addEventListener("keydown", (event) => {
        if (lightbox.getAttribute("aria-hidden") === "true") {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            showPrevious();
        }

        if (event.key === "ArrowRight") {
            showNext();
        }
    });
}

// 5. Gallery Auto Scroll

const galleryTrack = document.querySelector(".gallery-grid");

if (galleryTrack) {
    let autoScrollTimer;
    let isPaused = false;

    function startGalleryAutoScroll() {
        clearInterval(autoScrollTimer);

        autoScrollTimer = setInterval(() => {
            if (isPaused) return;

            const maxScroll =
                galleryTrack.scrollWidth - galleryTrack.clientWidth;

            if (maxScroll <= 0) return;

            const nextPosition = galleryTrack.scrollLeft + 1;

            if (nextPosition >= maxScroll) {
                galleryTrack.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });
            } else {
                galleryTrack.scrollLeft = nextPosition;
            }

        }, 50);
    }

    galleryTrack.addEventListener("touchstart", () => {
        isPaused = true;
    });

    galleryTrack.addEventListener("touchend", () => {
        isPaused = false;
    });

    galleryTrack.addEventListener("mouseenter", () => {
        isPaused = true;
    });

    galleryTrack.addEventListener("mouseleave", () => {
        isPaused = false;
    });

    startGalleryAutoScroll();
}


/* 6. WhatsApp Contact Form */

const whatsappButton =
    document.querySelector("#whatsapp-submit");

const contactForm =
    document.querySelector(".contact-form");

if (whatsappButton && contactForm) {

    whatsappButton.addEventListener("click", () => {

        if (!contactForm.reportValidity()) {
            return;
        }

        const formData = new FormData(contactForm);

        const name = formData.get("name");
        const email = formData.get("email");
        const phone = formData.get("phone") || "Not provided";
        const inquiry = formData.get("inquiry_type");
        const subject = formData.get("subject") || "Not provided";
        const message = formData.get("message");

        const whatsappMessage =
`Hello Fetene,

I would like to contact you through your portfolio website.

Full Name: ${name}
Email: ${email}
Phone: ${phone}
Inquiry Type: ${inquiry}
Subject: ${subject}

Message:
${message}`;

        const whatsappURL =
            "https://wa.me/251912820967?text=" +
            encodeURIComponent(whatsappMessage);

        window.location.assign(whatsappURL);
    });
}
