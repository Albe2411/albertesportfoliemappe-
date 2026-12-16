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
