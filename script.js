// script.js - JavaScript untuk Portofolio Profesional (Versi Mobile-Friendly)

// Fungsi untuk mendeteksi perangkat mobile
function isMobileDevice() {
  return (
    typeof window.orientation !== "undefined" ||
    navigator.userAgent.indexOf("IEMobile") !== -1
  );
}

// Fungsi untuk mencegah perilaku default pada event touch
function preventDefaultTouch(e) {
  if (e.touches.length > 1) return;
  e.preventDefault();
}

document.addEventListener("DOMContentLoaded", function () {
  // Set tahun copyright
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Inisialisasi variabel
  const themeToggle = document.getElementById("themeToggle");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const navOverlay = document.getElementById("navOverlay");
  const backToTop = document.getElementById("backToTop");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const skillBars = document.querySelectorAll(".skill-progress");
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");
  const fadeElements = document.querySelectorAll(".fade-in");
  const navLinkItems = document.querySelectorAll(".nav-link");

  // Mode Gelap/Terang dengan event yang kompatibel untuk mobile
  function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const icon = themeToggle.querySelector("i");
    if (document.body.classList.contains("dark-mode")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
      localStorage.setItem("theme", "dark");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
      localStorage.setItem("theme", "light");
    }
  }

  // Event listener untuk tema - kompatibel mobile
  themeToggle.addEventListener("click", toggleTheme);

  // Untuk mobile, tambahkan event listener untuk touch
  if (isMobileDevice()) {
    themeToggle.addEventListener(
      "touchstart",
      function (e) {
        e.preventDefault();
        toggleTheme();
      },
      { passive: false },
    );
  }

  // Cek preferensi tema dari localStorage
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    const icon = themeToggle.querySelector("i");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  }

  // Fungsi untuk toggle menu hamburger
  function toggleMenu() {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
    navOverlay.classList.toggle("active");
    // Mencegah scroll saat menu terbuka
    document.body.style.overflow = navLinks.classList.contains("active")
      ? "hidden"
      : "";
  }

  // Fungsi untuk menutup menu
  function closeMenu() {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
    navOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  // Hamburger Menu Toggle dengan event yang kompatibel
  hamburger.addEventListener("click", toggleMenu);

  // Untuk mobile, tambahkan event listener untuk touch
  if (isMobileDevice()) {
    hamburger.addEventListener(
      "touchstart",
      function (e) {
        e.preventDefault();
        toggleMenu();
      },
      { passive: false },
    );
  }

  // Tutup menu saat overlay diklik
  navOverlay.addEventListener("click", closeMenu);

  // Tutup menu mobile saat link diklik
  navLinkItems.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Tutup menu mobile
        closeMenu();

        // Smooth scroll ke target
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });

        // Update active nav link
        navLinkItems.forEach((item) => item.classList.remove("active"));
        this.classList.add("active");
      }
    });
  });

  // Smooth scrolling untuk link footer
  document.querySelectorAll(".footer-link").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // Back to Top Button
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Filter Proyek dengan event yang kompatibel untuk mobile
  filterButtons.forEach((button) => {
    // Fungsi untuk filter proyek
    function filterProjects() {
      // Hapus kelas active dari semua button
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // Tambah kelas active ke button yang diklik
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      projectCards.forEach((card) => {
        if (
          filterValue === "all" ||
          card.getAttribute("data-category") === filterValue
        ) {
          card.style.display = "block";
          // Gunakan timeout untuk animasi
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 10);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(20px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    }

    // Event listener untuk desktop
    button.addEventListener("click", filterProjects);

    // Event listener untuk mobile (touch)
    if (isMobileDevice()) {
      button.addEventListener(
        "touchstart",
        function (e) {
          e.preventDefault();
          filterProjects();
        },
        { passive: false },
      );
    }
  });

  // Animasi Skill Bars saat scroll
  const animateSkillBars = () => {
    skillBars.forEach((bar) => {
      const width = bar.getAttribute("data-width");
      bar.style.width = width + "%";
    });
  };

  // Animasi saat scroll
  const handleScrollAnimation = () => {
    fadeElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        element.classList.add("visible");
      }
    });

    // Animasikan skill bars ketika section skills terlihat
    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      const skillsSectionTop = skillsSection.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (skillsSectionTop < windowHeight - 100) {
        animateSkillBars();
      }
    }
  };

  // Validasi Form Kontak
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Ambil nilai form
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validasi sederhana
    if (name === "" || email === "" || message === "") {
      showFormMessage("Silakan isi semua field yang diperlukan.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showFormMessage("Masukkan alamat email yang valid.", "error");
      return;
    }

    // Simulasi pengiriman form
    showFormMessage(
      "Pesan Anda telah berhasil dikirim! Saya akan menghubungi Anda segera.",
      "success",
    );
    contactForm.reset();

    // Reset pesan setelah 5 detik
    setTimeout(() => {
      formMessage.style.display = "none";
      formMessage.className = "form-message";
    }, 5000);
  });

  // Fungsi untuk menampilkan pesan form
  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = "form-message " + type;
    formMessage.style.display = "block";
  }

  // Fungsi validasi email
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Aktifkan navigasi aktif berdasarkan scroll
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (scrollY >= sectionTop - 150) {
        current = section.getAttribute("id");
      }
    });

    navLinkItems.forEach((item) => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${current}`) {
        item.classList.add("active");
      }
    });

    // Handle scroll animation
    handleScrollAnimation();
  });

  // Panggil fungsi untuk inisialisasi
  handleScrollAnimation();

  // Inisialisasi skill bars setelah halaman dimuat
  setTimeout(() => {
    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      const rect = skillsSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom >= 0) {
        animateSkillBars();
      }
    }
  }, 500);

  // Mencegah zoom pada input di iOS
  document.querySelectorAll("input, textarea, select").forEach((element) => {
    element.addEventListener(
      "touchstart",
      function (e) {
        // Tidak melakukan apa-apa, biarkan event default
      },
      { passive: true },
    );
  });

  // Menambahkan class untuk mendeteksi touch device
  if (isMobileDevice()) {
    document.body.classList.add("touch-device");
  }
});

// Menambahkan polyfill untuk smooth scroll di Safari iOS
if ("scrollBehavior" in document.documentElement.style === false) {
  // await import("https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js");
}
