
/* =========================================
   SOLUSI KLINIK — MAIN JAVASCRIPT
   Responsive & Optimized Version
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     1. NAVBAR SCROLL EFFECT
  ===================================== */

  const header = document.querySelector(".header");

  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 30);
  }

  handleHeaderScroll();

  window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
  });


  /* =====================================
     2. MOBILE NAVIGATION
  ===================================== */

  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  function closeMobileMenu() {
    if (!menuToggle || !navMenu) return;

    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navMenu) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = !navMenu.classList.contains("active");

      navMenu.classList.toggle("active", isOpen);
      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", event => {
      if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) {
        closeMobileMenu();
      }
    });
  }


  /* =====================================
     3. FAQ ACCORDION
  ===================================== */

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    if (!question) return;

    question.setAttribute(
      "aria-expanded",
      String(item.classList.contains("active"))
    );

    question.addEventListener("click", () => {

      const wasActive = item.classList.contains("active");

      faqItems.forEach(otherItem => {

        otherItem.classList.remove("active");

        const otherQuestion =
          otherItem.querySelector(".faq-question");

        if (otherQuestion) {
          otherQuestion.setAttribute("aria-expanded", "false");
        }

      });

      if (!wasActive) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }

    });

  });


  /* =====================================
     4. FLOATING SOCIAL MENU
  ===================================== */

  const floatingSocial = document.querySelector(".floating-social");
  const socialToggle = document.querySelector(".floating-social-toggle");

  function closeSocialMenu() {
    if (!floatingSocial || !socialToggle) return;

    floatingSocial.classList.remove("open");
    socialToggle.setAttribute("aria-expanded", "false");
  }

  if (floatingSocial && socialToggle) {

    socialToggle.setAttribute("aria-expanded", "false");

    socialToggle.addEventListener("click", event => {

      event.stopPropagation();

      const isOpen = !floatingSocial.classList.contains("open");

      floatingSocial.classList.toggle("open", isOpen);
      socialToggle.setAttribute("aria-expanded", String(isOpen));

    });

    floatingSocial.querySelectorAll(".floating-social-item").forEach(link => {
      link.addEventListener("click", closeSocialMenu);
    });

    document.addEventListener("click", event => {
      if (!floatingSocial.contains(event.target)) {
        closeSocialMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeSocialMenu();
      }
    });

  }


  /* =====================================
     5. REVEAL ANIMATION
  ===================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  /* =====================================
     6. COMPLETE LANGUAGE TRANSLATIONS
  ===================================== */

  const translations = {

    id: {

      navHome: "Beranda",
      navAbout: "Tentang",
      navServices: "Layanan",
      navProcess: "Alur Kerja",
      navSocial: "Media Sosial",
      navFaq: "FAQ",
      navContact: "Hubungi Kami",

      heroLabel: "PARTNER PENDAMPINGAN PERIZINAN KLINIK",
      heroTitle: "Pendampingan Perizinan Klinik dan Legalitas Fasilitas Kesehatan di Bali",
      heroDescription: "Solusi Klinik membantu dokter dan pelaku usaha kesehatan dalam proses perizinan klinik, pengurusan SIP, serta kelengkapan legalitas fasilitas kesehatan melalui pendampingan yang terstruktur dan profesional.",
      heroButton: "Konsultasi Sekarang",
      heroSecondary: "Lihat Layanan",
      heroNote: "Pendampingan dari awal sampai selesai.",
      heroVisualCaption: "Your Partner in Clinic Licensing",
      floatingTitle: "Solusi Klinik",
      floatingDescription: "Professional Licensing Assistance",

      trustOne: "Pendampingan Terarah",
      trustTwo: "Dokumen Lebih Terstruktur",
      trustThree: "Komunikasi Profesional",

      aboutLabel: "TENTANG KAMI",
      aboutTitle: "Membantu Setiap Langkah Menuju Legalitas Klinik.",
      aboutDescriptionOne: "Solusi Klinik merupakan layanan pendampingan yang membantu dokter dan pelaku usaha kesehatan dalam memenuhi kebutuhan administrasi, perizinan, dan legalitas fasilitas kesehatan.",
      aboutDescriptionTwo: "Kami memahami bahwa proses perizinan membutuhkan ketelitian, pemahaman regulasi, serta kelengkapan dokumen. Karena itu, kami berupaya memberikan pendampingan yang rapi, komunikatif, dan sesuai kebutuhan setiap klien.",
      founderLabel: "PENDIRI SOLUSI KLINIK",

      expertiseMedicalTitle: "Pemahaman Kesehatan",
      expertiseMedicalDescription: "Memahami kebutuhan administrasi dan operasional fasilitas kesehatan.",
      expertiseLegalTitle: "Ketelitian Legalitas",
      expertiseLegalDescription: "Memperhatikan kelengkapan dokumen dan kesesuaian proses administrasi.",

      servicesLabel: "LAYANAN KAMI",
      servicesTitle: "Solusi untuk Kebutuhan Legalitas Klinik Anda",
      servicesDescription: "Pendampingan untuk membantu kebutuhan administrasi dan perizinan fasilitas kesehatan Anda.",

      serviceOneTitle: "Izin Operasional Klinik",
      serviceOneDescription: "Pendampingan dalam mempersiapkan kebutuhan dokumen dan proses administrasi izin operasional klinik.",
      serviceTwoTitle: "SIP Tenaga Kesehatan",
      serviceTwoDescription: "Bantuan dalam memahami dan mempersiapkan persyaratan administrasi Surat Izin Praktik tenaga kesehatan.",
      serviceThreeTitle: "Legalitas Fasilitas Kesehatan",
      serviceThreeDescription: "Pendampingan kebutuhan dokumen legalitas fasilitas pelayanan kesehatan.",
      serviceFourTitle: "Kelengkapan Dokumen",
      serviceFourDescription: "Membantu meninjau dan menyiapkan kelengkapan dokumen yang dibutuhkan dalam proses perizinan.",
      serviceFiveTitle: "Konsultasi dan Pendampingan",
      serviceFiveDescription: "Diskusi dan pendampingan untuk membantu memahami tahapan administrasi serta kebutuhan regulasi.",

      processLabel: "ALUR KERJA",
      processTitle: "Proses yang Lebih Terarah.",
      processDescription: "Setiap kebutuhan dimulai dengan komunikasi dan dilanjutkan melalui tahapan pendampingan yang jelas.",
      processOneTitle: "Konsultasi",
      processOneDescription: "Memahami kebutuhan dan kondisi fasilitas kesehatan Anda.",
      processTwoTitle: "Pemeriksaan Dokumen",
      processTwoDescription: "Mengidentifikasi dokumen dan persyaratan yang diperlukan.",
      processThreeTitle: "Pendampingan",
      processThreeDescription: "Mendampingi proses persiapan dan pengurusan administrasi.",
      processFourTitle: "Tindak Lanjut",
      processFourDescription: "Membantu memantau tindak lanjut sesuai tahapan dan ketentuan terkait.",

      commitmentLabel: "KOMITMEN KAMI",
      commitmentTitle: "Ketelitian dalam Proses, Kejelasan dalam Pendampingan.",
      commitmentDescription: "Kami mengutamakan komunikasi yang baik, persiapan dokumen yang terstruktur, dan pendampingan sesuai kebutuhan klien.",
      commitmentButton: "Diskusikan Kebutuhan Anda",

      socialLabel: "KENALI KAMI LEBIH DEKAT",
      socialTitle: "Ikuti Aktivitas Solusi Klinik.",
      socialDescription: "Temukan informasi, edukasi, dan aktivitas kami melalui media sosial.",

      socialCardOne: "Tahapan kerja Solusi Klinik gimana sih? Dari konsultasi sampai pendampingan proses perizinan, yuk kenali bagaimana kami membantu kebutuhan legalitas klinik Anda.",
      socialCardTwo: "Mau tahu Solusi Klinik itu gimana? Sini, nonton videonya! Kami siap membantu kebutuhan perizinan dan legalitas klinik Anda.",
      socialCardThree: "Mau lebih tahu tentang proses administrasi, ketelitian dokumen, dan pendampingan klien-klien kami? Yuk, kenali lebih dekat proses kerja Solusi Klinik.",

      socialVisitTikTok: "Kunjungi TikTok",
      socialVisitInstagram: "Kunjungi Instagram",

      faqTitle: "Pertanyaan yang Sering Diajukan.",
      faqDescription: "Beberapa informasi yang mungkin ingin Anda ketahui sebelum memulai konsultasi.",
      faqOneQuestion: "Apa itu Solusi Klinik?",
      faqOneAnswer: "Solusi Klinik adalah layanan pendampingan untuk kebutuhan administrasi, perizinan, dan legalitas fasilitas kesehatan di Bali.",
      faqTwoQuestion: "Layanan apa saja yang tersedia?",
      faqTwoAnswer: "Layanan mencakup pendampingan izin operasional klinik, SIP tenaga kesehatan, kelengkapan dokumen, serta konsultasi klinik.",
      faqThreeQuestion: "Apakah Solusi Klinik melayani seluruh Bali?",
      faqThreeAnswer: "Kami melayani kebutuhan pendampingan untuk wilayah Bali. Silakan hubungi kami untuk mendiskusikan lokasi dan kebutuhan Anda.",
      faqFourQuestion: "Bagaimana cara memulai konsultasi?",
      faqFourAnswer: "Anda dapat menghubungi kami melalui WhatsApp untuk menyampaikan kebutuhan dan mendapatkan informasi mengenai tahapan selanjutnya.",
      faqFiveQuestion: "Apakah perizinan pasti disetujui?",
      faqFiveAnswer: "Keputusan penerbitan izin berada pada instansi pemerintah yang berwenang. Solusi Klinik membantu proses persiapan dan pendampingan sesuai ketentuan yang berlaku.",

      contactLabel: "HUBUNGI KAMI",
      contactTitle: "Mari Diskusikan Kebutuhan Klinik Anda.",
      contactDescription: "Ceritakan kebutuhan perizinan dan legalitas fasilitas kesehatan Anda. Kami siap membantu memberikan informasi mengenai pendampingan yang tersedia.",
      contactButton: "Hubungi melalui WhatsApp",

      footerText: "Pendampingan perizinan dan legalitas fasilitas kesehatan.",
      backToTop: "Kembali ke atas ↑"

    },

    en: {

      navHome: "Home",
      navAbout: "About Us",
      navServices: "Services",
      navProcess: "Our Process",
      navSocial: "Social Media",
      navFaq: "FAQ",
      navContact: "Contact Us",

      heroLabel: "CLINIC LICENSING ASSISTANCE PARTNER",
      heroTitle: "Clinic Licensing and Healthcare Facility Legal Assistance in Bali",
      heroDescription: "Solusi Klinik assists doctors and healthcare business owners with clinic licensing, healthcare professional practice permits, and healthcare facility legal documentation through structured and professional guidance.",
      heroButton: "Consult Now",
      heroSecondary: "Explore Services",
      heroNote: "Assistance from beginning to completion.",
      heroVisualCaption: "Your Partner in Clinic Licensing",
      floatingTitle: "Solusi Klinik",
      floatingDescription: "Professional Licensing Assistance",

      trustOne: "Guided Assistance",
      trustTwo: "Well-Structured Documents",
      trustThree: "Professional Communication",

      aboutLabel: "ABOUT US",
      aboutTitle: "Supporting Every Step Towards Clinic Legal Compliance.",
      aboutDescriptionOne: "Solusi Klinik provides assistance to doctors and healthcare business owners in meeting the administrative, licensing, and legal requirements of healthcare facilities.",
      aboutDescriptionTwo: "We understand that licensing requires accuracy, regulatory knowledge, and complete documentation. That is why we strive to provide organized, communicative assistance tailored to each client's needs.",
      founderLabel: "FOUNDER OF SOLUSI KLINIK",

      expertiseMedicalTitle: "Healthcare Knowledge",
      expertiseMedicalDescription: "Understanding the administrative and operational needs of healthcare facilities.",
      expertiseLegalTitle: "Legal Accuracy",
      expertiseLegalDescription: "Paying attention to document completeness and proper administrative procedures.",

      servicesLabel: "OUR SERVICES",
      servicesTitle: "Solutions for Your Clinic's Legal Requirements",
      servicesDescription: "Assistance with the administrative and licensing needs of your healthcare facility.",

      serviceOneTitle: "Clinic Operational License",
      serviceOneDescription: "Assistance in preparing the required documents and administrative process for a clinic operational license.",
      serviceTwoTitle: "Healthcare Professional Practice License",
      serviceTwoDescription: "Assistance in understanding and preparing the administrative requirements for healthcare professionals' practice permits.",
      serviceThreeTitle: "Healthcare Facility Legal Compliance",
      serviceThreeDescription: "Assistance with legal documentation requirements for healthcare facilities.",
      serviceFourTitle: "Document Preparation",
      serviceFourDescription: "Helping review and prepare the documents required for the licensing process.",
      serviceFiveTitle: "Consultation and Assistance",
      serviceFiveDescription: "Discussion and guidance to help you understand administrative procedures and regulatory requirements.",

      processLabel: "OUR PROCESS",
      processTitle: "A More Structured Process.",
      processDescription: "Every engagement begins with communication and continues through clear assistance stages.",
      processOneTitle: "Consultation",
      processOneDescription: "Understanding your needs and the condition of your healthcare facility.",
      processTwoTitle: "Document Review",
      processTwoDescription: "Identifying the required documents and applicable requirements.",
      processThreeTitle: "Assistance",
      processThreeDescription: "Supporting the preparation and administrative process.",
      processFourTitle: "Follow-Up",
      processFourDescription: "Helping monitor follow-up steps in accordance with relevant procedures and requirements.",

      commitmentLabel: "OUR COMMITMENT",
      commitmentTitle: "Accuracy in Every Process, Clarity in Every Step.",
      commitmentDescription: "We prioritize good communication, organized document preparation, and assistance tailored to each client's needs.",
      commitmentButton: "Discuss Your Needs",

      socialLabel: "GET TO KNOW US",
      socialTitle: "Follow Solusi Klinik's Activities.",
      socialDescription: "Discover our information, educational content, and activities through social media.",

      socialCardOne: "Curious about how Solusi Klinik works? From consultation to licensing assistance, discover how we support your clinic's legal requirements.",
      socialCardTwo: "Want to know more about Solusi Klinik? Watch our video! We are ready to assist with your clinic licensing and legal requirements.",
      socialCardThree: "Want to learn more about our administrative process, document accuracy, and client assistance? Get to know the way Solusi Klinik works.",

      socialVisitTikTok: "Visit TikTok",
      socialVisitInstagram: "Visit Instagram",

      faqTitle: "Frequently Asked Questions.",
      faqDescription: "Here is some information you may want to know before starting a consultation.",
      faqOneQuestion: "What is Solusi Klinik?",
      faqOneAnswer: "Solusi Klinik provides assistance with administrative, licensing, and legal requirements for healthcare facilities in Bali.",
      faqTwoQuestion: "What services are available?",
      faqTwoAnswer: "Our services include clinic operational licensing assistance, healthcare professional practice permits, document preparation, and clinic consultations.",
      faqThreeQuestion: "Does Solusi Klinik serve all of Bali?",
      faqThreeAnswer: "We provide assistance throughout Bali. Please contact us to discuss your location and specific needs.",
      faqFourQuestion: "How can I start a consultation?",
      faqFourAnswer: "You can contact us through WhatsApp to explain your needs and receive information about the next steps.",
      faqFiveQuestion: "Is license approval guaranteed?",
      faqFiveAnswer: "Licensing decisions are made by the authorized government agencies. Solusi Klinik assists with preparation and guidance in accordance with applicable requirements.",

      contactLabel: "CONTACT US",
      contactTitle: "Let's Discuss Your Clinic's Needs.",
      contactDescription: "Tell us about your healthcare facility's licensing and legal requirements. We are ready to provide information about the assistance available.",
      contactButton: "Contact Us via WhatsApp",

      footerText: "Healthcare facility licensing and legal assistance.",
      backToTop: "Back to top ↑"

    }

  };


  /* =====================================
     7. LANGUAGE SWITCHER
  ===================================== */

  const languageButtons = document.querySelectorAll(".language-btn");

  function applyLanguage(language) {

    const dictionary = translations[language];

    if (!dictionary) return;

    document.documentElement.lang = language;

    // Translate all elements marked with data-i18n
    document.querySelectorAll("[data-i18n]").forEach(element => {

      const key = element.dataset.i18n;

      if (dictionary[key] !== undefined) {
        element.textContent = dictionary[key];
      }

    });

    // Translate social media descriptions
    const socialDescriptions = document.querySelectorAll(
      ".ranking-card-description"
    );

    const socialKeys = [
      "socialCardOne",
      "socialCardTwo",
      "socialCardThree"
    ];

    socialDescriptions.forEach((element, index) => {

      const key = socialKeys[index];

      if (key && dictionary[key]) {
        element.textContent = dictionary[key];
      }

    });

    // Translate social card links
    const socialLinks = document.querySelectorAll(".social-card-link");

    socialLinks.forEach((link, index) => {

      const label = index === 0
        ? dictionary.socialVisitTikTok
        : dictionary.socialVisitInstagram;

      const arrow = link.querySelector("span");

      link.childNodes.forEach(node => {

        if (
          node.nodeType === Node.TEXT_NODE &&
          node.textContent.trim()
        ) {
          node.textContent = label + " ";
        }

      });

      if (!Array.from(link.childNodes).some(
        node => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
      )) {
        link.insertBefore(document.createTextNode(label + " "), arrow);
      }

    });

    // Update language button appearance
    languageButtons.forEach(button => {

      const active = button.dataset.lang === language;

      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));

    });

    // Remember selected language
    try {

      localStorage.setItem("solusiKlinikLanguage", language);

    } catch (error) {

      console.warn("Language preference could not be saved.");

    }

  }


  // Language button events
  languageButtons.forEach(button => {

    button.addEventListener("click", () => {
      applyLanguage(button.dataset.lang);
    });

  });


  // Load saved language
  let currentLanguage = "id";

  try {

    const savedLanguage = localStorage.getItem("solusiKlinikLanguage");

    if (savedLanguage && translations[savedLanguage]) {
      currentLanguage = savedLanguage;
    }

  } catch (error) {

    currentLanguage = "id";

  }

  applyLanguage(currentLanguage);


  /* =====================================
     8. SMOOTH INTERNAL NAVIGATION
  ===================================== */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      let target;

      try {

        target = document.querySelector(targetId);

      } catch (error) {

        return;

      }

      if (!target) return;

      event.preventDefault();

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });

    });

  });


  /* =====================================
     9. ACCESSIBILITY
  ===================================== */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeMobileMenu();
      closeSocialMenu();
    }

  });


  /* =====================================
     10. INITIALIZATION
  ===================================== */

  console.log("Solusi Klinik website is ready.");

});
