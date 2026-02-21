const box = document.getElementById("box");

let startTime;
let timeout;
let waiting = false;

box.addEventListener("click", () => {

  if (!waiting) {
    box.style.background = "red";
    box.innerText = "Wait for GREEN...";
    
    const delay = Math.random() * 3000 + 1000;

    waiting = true;

    timeout = setTimeout(() => {
      box.style.background = "green";
      box.innerText = "CLICK NOW!";
      startTime = Date.now();
    }, delay);

  } else {

    if (box.style.background === "green") {
      const reactionTime = Date.now() - startTime;

      box.style.background = "#222";
      box.innerText = `⚡ ${reactionTime} ms\nClick to try again`;

      waiting = false;

    } else {
      clearTimeout(timeout);

      box.style.background = "#222";
      box.innerText = "❌ Too Soon!\nClick to retry";

      waiting = false;
    }
  }
});