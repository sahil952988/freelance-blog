// Blog Posts Data
const blogPosts = [
  {
    image:
      "https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Eco Link Score (ELS) | Your Business' Most Important New Metric",
    author: "Dipak",
    date: "Dec 15, 2023",
    readTime: "3 Min Read",
  },
  {
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Sustainable Technology Solutions for Modern Businesses",
    author: "Sarah",
    date: "Dec 12, 2023",
    readTime: "4 Min Read",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1682431244950-f773baa67585?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Green Energy Transition: A Complete Guide for Companies",
    author: "Mike",
    date: "Dec 10, 2023",
    readTime: "5 Min Read",
  },
  {
    image:
      "https://images.unsplash.com/photo-1480944657103-7fed22359e1d?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Carbon Footprint Reduction Strategies That Actually Work",
    author: "Emma",
    date: "Dec 8, 2023",
    readTime: "3 Min Read",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1663020003976-1ab067c8edb9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Renewable Energy Investment Opportunities in 2024",
    author: "John",
    date: "Dec 5, 2023",
    readTime: "6 Min Read",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1661662850226-83c981ed4eba?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    author: "Lisa",
    date: "Dec 3, 2023",
    readTime: "4 Min Read",
  },
  {
    image:
      "https://images.pexels.com/photos/590018/pexels-photo-590018.jpeg?auto=compress&cs=tinysrgb&w=312&h=213&fit=crop",
    title: "Environmental Impact Assessment Tools and Methods",
    author: "David",
    date: "Dec 1, 2023",
    readTime: "5 Min Read",
  },
  {
    image:
      "https://images.pexels.com/photos/590019/pexels-photo-590019.jpeg?auto=compress&cs=tinysrgb&w=312&h=213&fit=crop",
    title: "Green Building Certification: Complete Process Guide",
    author: "Anna",
    date: "Nov 28, 2023",
    readTime: "7 Min Read",
  },
];

// Additional posts for load more functionality
const additionalPosts = [
  {
    image:
      "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=312&h=213&fit=crop",
    title: "Climate Change Adaptation Strategies for Businesses",
    author: "Robert",
    date: "Nov 25, 2023",
    readTime: "4 Min Read",
  },
  {
    image:
      "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=312&h=213&fit=crop",
    title: "Circular Economy Principles in Practice",
    author: "Maria",
    date: "Nov 22, 2023",
    readTime: "5 Min Read",
  },
  {
    image:
      "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=312&h=213&fit=crop",
    title: "Water Conservation Technologies for Industries",
    author: "James",
    date: "Nov 20, 2023",
    readTime: "3 Min Read",
  },
  {
    image:
      "https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&cs=tinysrgb&w=312&h=213&fit=crop",
    title: "Sustainable Packaging Solutions and Innovations",
    author: "Sophie",
    date: "Nov 18, 2023",
    readTime: "4 Min Read",
  },
];

let currentPostsDisplayed = 0;
let isLoading = false;

// Generate Blog Posts
function generateBlogPosts(posts, startIndex = 0) {
  const blogContainer = document.getElementById("blogPosts");

  posts.forEach((post, index) => {
    const blogCard = document.createElement("div");
    blogCard.className = "col-md-6 mb-4";

    blogCard.innerHTML = `
            <div class="blog-card h-100">
                <img src="${post.image}" alt="${post.title}" class="blog-image">
                <div class="blog-content">
                    <div class="blog-meta">By <strong style="color: var(--primary-green);">${post.author}</strong></div>
                    <h3 class="blog-title">${post.title}</h3>
                    <div class="blog-info">
                        <span>${post.date}</span>
                        <span class="separator"></span>
                        <span>${post.readTime}</span>
                    </div>
                </div>
            </div>
        `;

    // Add click handler
    const card = blogCard.querySelector(".blog-card");
    card.addEventListener("click", function () {
      console.log(`Clicked on: ${post.title}`);
      // Add click animation
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);
    });

    // Add to container with animation delay
    setTimeout(() => {
      blogContainer.appendChild(blogCard);
    }, (startIndex + index) * 100);
  });

  currentPostsDisplayed += posts.length;
}

// Load More Functionality
function setupLoadMore() {
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  loadMoreBtn.addEventListener("click", function () {
    if (isLoading) return;

    isLoading = true;

    // Show loading state
    const originalText = this.innerHTML;
    this.innerHTML =
      '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Loading...';
    this.disabled = true;

    // Simulate loading delay
    setTimeout(() => {
      // Add more posts
      generateBlogPosts(additionalPosts, currentPostsDisplayed);

      // Reset button
      this.innerHTML = originalText;
      this.disabled = false;
      isLoading = false;

      // Hide button if no more posts
      if (currentPostsDisplayed >= blogPosts.length + additionalPosts.length) {
        this.style.display = "none";
      }

      // Add success animation
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);
    }, 1500);
  });
}

// Navbar Scroll Effect
function setupNavbarScroll() {
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

// Smooth Scrolling for Navigation
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// Social Share Functionality
function setupSocialShare() {
  document.querySelectorAll(".share-icon").forEach((icon) => {
    icon.addEventListener("click", function () {
      const platform = this.classList.contains("facebook")
        ? "Facebook"
        : "Twitter";
      const url = window.location.href;
      const title = document.querySelector(".featured-title").textContent;

      let shareUrl = "";
      if (platform === "Facebook") {
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          url
        )}`;
      } else {
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
          url
        )}&text=${encodeURIComponent(title)}`;
      }

      // Open share window
      window.open(shareUrl, "share", "width=600,height=400");

      // Add click animation
      this.style.transform = "scale(0.9)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);
    });
  });
}

// Popular Posts Click Handlers
function setupPopularPosts() {
  document.querySelectorAll(".popular-post-item").forEach((item) => {
    item.addEventListener("click", function () {
      const title = this.querySelector(".popular-title").textContent;
      console.log(`Navigating to popular post: ${title}`);

      // Add click animation
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);
    });
  });
}

// Footer Social Icons
function setupFooterSocial() {
  document.querySelectorAll(".footer-section .social-icon").forEach((icon) => {
    icon.addEventListener("click", function () {
      let platform = "Social Media";
      if (this.classList.contains("facebook-icon")) platform = "Facebook";
      else if (this.classList.contains("twitter-icon")) platform = "Twitter";
      else if (this.classList.contains("linkedin-icon")) platform = "LinkedIn";

      console.log(`Opening ${platform}`);

      // Add click animation
      this.style.transform = "scale(0.9)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);
    });
  });
}

// Intersection Observer for Scroll Animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const elementsToAnimate = [
    ".section-title",
    ".featured-post",
    ".sidebar-card",
  ];

  elementsToAnimate.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(30px)";
      element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(element);
    });
  });
}

// Page Loading Animation
function setupPageLoading() {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  window.addEventListener("load", function () {
    setTimeout(() => {
      document.body.style.opacity = "1";
    }, 100);
  });
}

// Search Functionality (if needed)
function setupSearch() {
  // This can be expanded for search functionality
  const searchInput = document.querySelector("#searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const searchTerm = this.value.toLowerCase();
      const blogCards = document.querySelectorAll(".blog-card");

      blogCards.forEach((card) => {
        const title = card
          .querySelector(".blog-title")
          .textContent.toLowerCase();
        const author = card
          .querySelector(".blog-meta")
          .textContent.toLowerCase();

        if (title.includes(searchTerm) || author.includes(searchTerm)) {
          card.parentElement.style.display = "block";
        } else {
          card.parentElement.style.display = "none";
        }
      });
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Setup page loading animation
  setupPageLoading();

  // Generate initial blog posts
  generateBlogPosts(blogPosts.slice(0, 6));

  // Setup all functionality
  setupLoadMore();
  setupNavbarScroll();
  setupSmoothScrolling();
  setupSocialShare();
  setupPopularPosts();
  setupFooterSocial();
  setupSearch();

  // Delay scroll animations to ensure content is loaded
  setTimeout(setupScrollAnimations, 500);

  // Add some interactive enhancements
  addInteractiveEnhancements();
});

// Additional Interactive Enhancements
function addInteractiveEnhancements() {
  // Add hover effect to navigation links
  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)";
    });

    link.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // Add parallax effect to hero background
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector(".hero-background");
    if (heroBackground) {
      heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });

  // Add typing effect to hero title (optional)
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = "";
    let i = 0;

    function typeWriter() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    }

    // Start typing effect after a delay
    setTimeout(typeWriter, 1000);
  }

  // Add random animation delays to blog cards
  document.querySelectorAll(".blog-card").forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
}

// Utility Functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Performance optimization for scroll events
const debouncedScroll = debounce(function () {
  // Any scroll-based functionality can be added here
}, 10);

window.addEventListener("scroll", debouncedScroll);

// Error handling for images
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      this.src =
        "https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=312&h=213&fit=crop";
      this.alt = "Placeholder image";
    });
  });
});

// Console welcome message
console.log(
  "%c🌱 EverythingGreen Blog",
  "color: #0abd8b; font-size: 20px; font-weight: bold;"
);
console.log(
  "%cWelcome to our sustainable future!",
  "color: #1c9876; font-size: 14px;"
);
