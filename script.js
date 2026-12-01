document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".current-year").forEach(el => el.textContent = new Date().getFullYear());

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const toggle = () => backToTop.classList.toggle("show", window.scrollY > 350);
    window.addEventListener("scroll", toggle, {passive:true});
    toggle();
    backToTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
  }

  const navCollapse = document.getElementById("mainNav");
  if (navCollapse && window.bootstrap) {
    navCollapse.querySelectorAll("a.nav-link").forEach(link => link.addEventListener("click", () => {
      if (window.innerWidth < 992 && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    }));
  }

  const form = document.getElementById("contactForm");
  if (form) {
    const success = document.getElementById("formSuccess");
    const phone = document.getElementById("phone");
    form.addEventListener("submit", event => {
      event.preventDefault();
      event.stopPropagation();
      if (phone) {
        const digits = phone.value.replace(/\\D/g, "");
        phone.setCustomValidity(digits.length >= 10 && digits.length <= 15 ? "" : "Enter a phone number containing 10 to 15 digits.");
      }
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        success?.classList.add("d-none");
        form.querySelector(":invalid")?.focus();
        return;
      }
      form.classList.add("was-validated");
      success?.classList.remove("d-none");
      success?.scrollIntoView({behavior:"smooth",block:"nearest"});
      form.reset();
      form.classList.remove("was-validated");
      if (phone) phone.setCustomValidity("");
    });
    phone?.addEventListener("input", () => phone.setCustomValidity(""));
  }

  const buttons = document.querySelectorAll("[data-gallery-image]");
  const preview = document.getElementById("galleryPreview");
  const modalElement = document.getElementById("galleryModal");
  if (buttons.length && preview && modalElement && window.bootstrap) {
    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
    buttons.forEach(button => button.addEventListener("click", () => {
      preview.src = button.dataset.galleryImage;
      preview.alt = button.dataset.galleryAlt || "Gallery image";
      modal.show();
    }));
  }
});
