// Astro Sandeep — Interactive Landing Page Behavior

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal elements on scroll
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('in-view'));
  }

  // Consultation booking form handler
  const form = document.getElementById('consultationForm');
  const statusBox = document.getElementById('formStatus');

  if (form && statusBox) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const service = document.getElementById('serviceType').value;
      const birthDetails = document.getElementById('birthDetails').value.trim();
      const message = document.getElementById('clientMessage').value.trim();

      if (!name || !phone) {
        return;
      }

      const subject = encodeURIComponent(`Consultation Request - ${service} (${name})`);
      const bodyLines = [
        `Namaste Astro Sandeep,`,
        ``,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service Requested: ${service}`,
        `Birth Date / Time / Place: ${birthDetails || 'Will share during consultation'}`,
        `Notes: ${message || 'Please guide me with an appointment slot.'}`,
      ];
      const mailtoHref = `mailto:sanjeevastro123@gmail.com?subject=${subject}&body=${encodeURIComponent(
        bodyLines.join('\n')
      )}`;

      statusBox.innerHTML = `
        <strong>Dhanyavaad, ${escapeHtml(name)}!</strong> Your consultation inquiry for
        <strong>${escapeHtml(service)}</strong> is ready. You can call directly on
        <a href="tel:+917357392100" style="color:#f0d57a;text-decoration:underline;">+91 7357392100</a>
        or <a href="${mailtoHref}" style="color:#f0d57a;text-decoration:underline;">send via Email (sanjeevastro123@gmail.com)</a>.
      `;
      statusBox.classList.add('visible');

      // Open the user's email client with pre-filled inquiry details
      window.location.href = mailtoHref;
    });
  }
});

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
