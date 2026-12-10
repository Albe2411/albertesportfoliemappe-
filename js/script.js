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
