for (const phone of document.querySelectorAll('.phone')) {
  const button = phone.querySelector('.video-play');
  const video = phone.querySelector('video');

  button.hidden = false;
  video.controls = false;

  button.addEventListener('click', () => {
    video.controls = true;
    button.hidden = true;
    video.focus();
    video.play().catch(() => {
      // De almindelige videokontroller giver brugeren mulighed for at prøve igen.
    });
  });
}

const contactForm = document.querySelector('.contact-card');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = new FormData(contactForm).get('email');
    const subject = encodeURIComponent('Kontakt via din portfolio');
    const body = encodeURIComponent('Min e-mail: ' + email + '\n\n');
    window.location.href = contactForm.getAttribute('action') + '?subject=' + subject + '&body=' + body;
  });
}
