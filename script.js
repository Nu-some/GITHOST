const button = document.getElementById("helloBtn");
const greeting = document.getElementById("greeting");

button.addEventListener("click", () => {
  greeting.textContent = "Nice to meet you, Guy Claude!";
  greeting.hidden = false;
});
