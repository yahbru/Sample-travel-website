const videoLink = document.querySelector(".header__btns a");
const modal = document.getElementById("videoModal");
const closeBtn = document.querySelector(".close");
const player = document.getElementById("youtubePlayer");

videoLink.addEventListener("click", function (e) {
  e.preventDefault(); // Prevent navigation
  const videoURL = this.getAttribute("href");
  const embedURL = videoURL.replace("watch?v=", "embed/");
  player.src = embedURL + "?autoplay=1";
  modal.style.display = "block";
});

closeBtn.addEventListener("click", function () {
  modal.style.display = "none";
  player.src = ""; // Stop video
});

window.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.style.display = "none";
    player.src = "";
  }
});
