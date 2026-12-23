document.addEventListener("DOMContentLoaded", () => {
  const secElement = document.getElementById("sec");

  if (secElement) {
    const message = document.createElement("p");
    message.textContent = "THIS IS MR. ALLEN";
    secElement.insertAdjacentElement("afterend", message);
  }
});
