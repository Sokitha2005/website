const startBtn = document.getElementById("startBtn");
const message = document.getElementById("message");

startBtn.addEventListener("click", () => {

  message.style.display = "block";

  message.animate([
    { opacity: 0, transform: "translateY(20px)" },
    { opacity: 1, transform: "translateY(0px)" }
  ], {
    duration: 600,
    easing: "ease-out"
  });

});