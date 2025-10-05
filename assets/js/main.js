document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");

  // ✅  SlideShow
  const nextDiv = navbar?.nextElementSibling;
  const hasSlideShow = nextDiv && nextDiv.classList.contains("SlideShow");

  if (hasSlideShow) {
    //  
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        navbar.classList.add("show_nav");
      } else {
        navbar.classList.remove("show_nav");
      }
    });

    //
    const btn = document.querySelector(".video-wrapper .btn-player");
    const playerGallery = document.getElementById("plyer_gallery");

    if (btn && playerGallery) {
      btn.addEventListener("click", () => {
        playerGallery.style.display = "block";
      });

      playerGallery.addEventListener("click", () => {
        playerGallery.style.display = "none";
      });
    }
  }
});
