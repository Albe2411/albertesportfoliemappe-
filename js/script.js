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

const mobileLayout = window.matchMedia('(max-width: 700px)');
const projectList = document.querySelector('.project-list');

if (projectList) {
  const firstDesktopProject = projectList.firstElementChild;

  function arrangeProjects() {
    if (mobileLayout.matches) {
      projectList.append(firstDesktopProject);
    } else {
      projectList.prepend(firstDesktopProject);
    }
  }

  if (mobileLayout.matches) arrangeProjects();
  mobileLayout.addEventListener('change', arrangeProjects);
}

// Vis hvert element én gang, når det kommer ind på skærmen.
if (projectList && 'IntersectionObserver' in window &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 24px' });

  const elements = document.querySelectorAll(
    '.project-folder, .project-list li, .about-text, .about-portrait, .contact-card'
  );
  for (const element of elements) {
    observer.observe(element);

    // Vis straks indholdet, hvis man tabber direkte til et link.
    element.addEventListener('focusin', () => {
      observer.unobserve(element);
      element.classList.remove('reveal');
    }, { once: true });
  }
}

const veelaBrand = document.querySelector('.case-veelabody .veela-brand');

if (veelaBrand) {
  const lead = document.querySelector('.case-media-lead');
  const collage = lead.querySelector('.veela-collage');
  const gallery = veelaBrand.parentElement;
  const webMockup = veelaBrand.nextElementSibling;

  function arrangeVeelaImages() {
    if (mobileLayout.matches) {
      lead.append(veelaBrand);
      gallery.prepend(collage);
    } else {
      lead.append(collage);
      gallery.insertBefore(veelaBrand, webMockup);
    }
  }

  if (mobileLayout.matches) arrangeVeelaImages();
  mobileLayout.addEventListener('change', arrangeVeelaImages);
}
