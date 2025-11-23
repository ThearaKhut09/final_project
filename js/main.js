// ==========================================
// CuisineKH Main JavaScript
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  // ==========================================
  // Header Scroll Effect
  // ==========================================
  const header = document.querySelector("header");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // ==========================================
  // Dropdown Menu
  // ==========================================
  const dropdownWrappers = document.querySelectorAll(".dropdown-wrapper");

  dropdownWrappers.forEach((wrapper) => {
    const button = wrapper.querySelector("button");
    const menu = wrapper.querySelector(".dropdown-menu");

    if (button && menu) {
      button.addEventListener("click", function (e) {
        e.stopPropagation();
        menu.classList.toggle("hidden");
      });

      // Close dropdown when clicking outside
      document.addEventListener("click", function () {
        menu.classList.add("hidden");
      });

      menu.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    }
  });

  // ==========================================
  // Smooth Scroll for Navigation Links
  // ==========================================
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const headerHeight = header.offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // ==========================================
  // Search Functionality
  // ==========================================
  const searchInput = document.querySelector('input[type="text"]');
  const searchButton = document.querySelector(".bg-primary-green");

  if (searchInput && searchButton) {
    searchButton.addEventListener("click", function () {
      const searchTerm = searchInput.value.trim();

      if (searchTerm) {
        performSearch(searchTerm);
      } else {
        showNotification("សូមបញ្ចូលឈ្មោះមុខម្ហូប", "warning");
      }
    });

    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        searchButton.click();
      }
    });
  }

  // ==========================================
  // Heart/Favorite Button
  // ==========================================
  const heartButtons = document.querySelectorAll(
    '.heart-icon, button[class*="heart"]'
  );

  heartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      this.classList.toggle("active");

      if (this.classList.contains("active")) {
        showNotification("បានបន្ថែមទៅចំណូលចិត្ត", "success");
        // Save to localStorage
        saveFavorite(this.dataset.id || Math.random().toString());
      } else {
        showNotification("បានដកចេញពីចំណូលចិត្ត", "info");
        // Remove from localStorage
        removeFavorite(this.dataset.id || Math.random().toString());
      }
    });
  });

  // ==========================================
  // Newsletter Subscription
  // ==========================================
  const newsletterInput = document.querySelector('input[type="email"]');
  const subscribeButton = document.querySelector(
    'button:has-text("Subscribe")'
  );

  if (subscribeButton) {
    subscribeButton.addEventListener("click", function (e) {
      e.preventDefault();

      if (newsletterInput && newsletterInput.value) {
        const email = newsletterInput.value;

        if (validateEmail(email)) {
          subscribeNewsletter(email);
          newsletterInput.value = "";
          showNotification("សូមអរគុណសម្រាប់ការជាវ!", "success");
        } else {
          showNotification("សូមបញ្ចូលអ៊ីម៉ែលត្រឹមត្រូវ", "error");
        }
      }
    });
  }

  // ==========================================
  // Lazy Loading Images
  // ==========================================
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        observer.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));

  // ==========================================
  // Animation on Scroll
  // ==========================================
  const animatedElements = document.querySelectorAll(
    ".dish-card, .review-card, .restaurant-card"
  );

  const elementObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in");
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  animatedElements.forEach((element) => elementObserver.observe(element));

  // ==========================================
  // Mobile Menu Toggle (if needed)
  // ==========================================
  const mobileMenuButton = document.querySelector(".mobile-menu-button");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", function () {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // ==========================================
  // Helper Functions
  // ==========================================

  function performSearch(searchTerm) {
    console.log("Searching for:", searchTerm);
    // Implement search logic here
    showNotification(`កំពុងស្វែងរក "${searchTerm}"...`, "info");

    // In a real application, you would:
    // 1. Send request to backend
    // 2. Filter results
    // 3. Display results
  }

  function showNotification(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    // Style based on type
    const colors = {
      success: "#10B981",
      error: "#EF4444",
      warning: "#F59E0B",
      info: "#3B82F6",
    };

    toast.style.borderLeft = `4px solid ${colors[type] || colors.info}`;

    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
      toast.style.animation = "slideOutRight 0.3s ease";
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3000);
  }

  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function subscribeNewsletter(email) {
    console.log("Subscribing email:", email);
    // In a real application, send to backend

    // Save to localStorage for demo
    const subscribers = JSON.parse(localStorage.getItem("subscribers") || "[]");
    subscribers.push({
      email: email,
      date: new Date().toISOString(),
    });
    localStorage.setItem("subscribers", JSON.stringify(subscribers));
  }

  function saveFavorite(id) {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    if (!favorites.includes(id)) {
      favorites.push(id);
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  }

  function removeFavorite(id) {
    let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    favorites = favorites.filter((fav) => fav !== id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }

  function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

    favorites.forEach((id) => {
      const button = document.querySelector(`[data-id="${id}"]`);
      if (button) {
        button.classList.add("active");
      }
    });
  }

  // ==========================================
  // View More Buttons
  // ==========================================
  const viewMoreButtons = document.querySelectorAll(
    'button:has-text("មេីលបន្ថែម")'
  );

  viewMoreButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      showNotification("កំពុងផ្ទុកព័ត៌មានបន្ថែម...", "info");

      // In a real application, navigate to detail page
      // window.location.href = '/detail/...';
    });
  });

  // ==========================================
  // Initialize
  // ==========================================
  loadFavorites();

  console.log("CuisineKH initialized successfully!");
});

// ==========================================
// Form Validation
// ==========================================
function validateForm(formElement) {
  const inputs = formElement.querySelectorAll("input[required]");
  let isValid = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.classList.add("error");
      isValid = false;
    } else {
      input.classList.remove("error");
    }
  });

  return isValid;
}

// ==========================================
// Star Rating System
// ==========================================
function initStarRating() {
  const starContainers = document.querySelectorAll(".star-rating");

  starContainers.forEach((container) => {
    const stars = container.querySelectorAll("span");

    stars.forEach((star, index) => {
      star.addEventListener("click", function () {
        // Clear all stars
        stars.forEach((s) => s.classList.remove("filled"));

        // Fill up to clicked star
        for (let i = 0; i <= index; i++) {
          stars[i].classList.add("filled");
        }

        // Save rating
        const rating = index + 1;
        console.log("Rating:", rating);
      });
    });
  });
}

// ==========================================
// Image Gallery/Lightbox
// ==========================================
function initImageGallery() {
  const images = document.querySelectorAll("img[data-gallery]");

  images.forEach((img) => {
    img.addEventListener("click", function () {
      openLightbox(this.src);
    });
  });
}

function openLightbox(imageSrc) {
  const lightbox = document.createElement("div");
  lightbox.className = "modal-overlay";
  lightbox.innerHTML = `
        <div class="modal-content max-w-4xl">
            <button class="close-btn absolute top-4 right-4 text-white text-2xl" onclick="this.closest('.modal-overlay').remove()">
                ×
            </button>
            <img src="${imageSrc}" alt="Gallery Image" class="w-full h-auto">
        </div>
    `;

  document.body.appendChild(lightbox);

  // Close on background click
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      lightbox.remove();
    }
  });
}

// ==========================================
// Back to Top Button
// ==========================================
function initBackToTop() {
  const backToTopBtn = document.createElement("button");
  backToTopBtn.innerHTML = "↑";
  backToTopBtn.className =
    "fixed bottom-8 right-8 bg-primary-green text-white w-12 h-12 rounded-full shadow-lg hidden hover:bg-opacity-90 transition z-50";
  backToTopBtn.id = "backToTop";

  document.body.appendChild(backToTopBtn);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTopBtn.classList.remove("hidden");
    } else {
      backToTopBtn.classList.add("hidden");
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Initialize additional features
initBackToTop();
initStarRating();

// ==========================================
// Analytics (placeholder)
// ==========================================
function trackEvent(category, action, label) {
  console.log("Event:", category, action, label);
  // In production, send to analytics service
}

// ==========================================
// Error Handling
// ==========================================
window.addEventListener("error", function (e) {
  console.error("Error occurred:", e.error);
  // In production, send to error tracking service
});

// ==========================================
// Service Worker Registration (for PWA)
// ==========================================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    // Uncomment when service worker is implemented
    // navigator.serviceWorker.register('/sw.js')
    //     .then(reg => console.log('Service Worker registered'))
    //     .catch(err => console.log('Service Worker registration failed'));
  });
}
