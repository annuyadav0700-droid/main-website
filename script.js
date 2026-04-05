document.addEventListener("DOMContentLoaded", () => {
  // Reveal elements on scroll
  const reveals = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    reveals.forEach((reveal) => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Trigger initially

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      // Close other items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          const icon = otherItem.querySelector("i");
          if (icon) {
            icon.classList.remove("fa-chevron-up");
            icon.classList.add("fa-chevron-down");
          }
        }
      });

      // Toggle current item
      item.classList.toggle("active");
      const icon = item.querySelector("i");
      if (icon) {
        if (item.classList.contains("active")) {
          icon.classList.remove("fa-chevron-down");
          icon.classList.add("fa-chevron-up");
        } else {
          icon.classList.remove("fa-chevron-up");
          icon.classList.add("fa-chevron-down");
        }
      }
    });
  });

  // Simple navbar blur effect
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
    } else {
      navbar.style.boxShadow = "none";
    }
  });

  // Pricing Toggle Logic
  const pricingToggle = document.getElementById('pricing-toggle');
  const bwPrice = document.getElementById('price-bw');
  const colorPrice = document.getElementById('price-color');
  const labelA4 = document.getElementById('label-a4');
  const labelA3 = document.getElementById('label-a3');

  if (pricingToggle && bwPrice && colorPrice) {
    pricingToggle.addEventListener('change', (e) => {
      if (e.target.checked) {
        // A3 Pricing
        bwPrice.innerHTML = '₹4<span>/page</span>';
        colorPrice.innerHTML = '₹20<span>/page</span>';
        if(labelA3 && labelA4) {
             labelA3.style.color = 'var(--text-main)';
             labelA4.style.color = 'var(--text-muted)';
        }
      } else {
        // A4 Pricing
        bwPrice.innerHTML = '₹2<span>/page</span>';
        colorPrice.innerHTML = '₹10<span>/page</span>';
        if(labelA3 && labelA4) {
             labelA4.style.color = 'var(--text-main)';
             labelA3.style.color = 'var(--text-muted)';
        }
      }
    });
  }
});
