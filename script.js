let musicStarted = false;

function showMessage() {
  const message = document.getElementById("message");
  message.style.display = "block";
  message.classList.add("fade-in");

  // Play music once
  if (!musicStarted) {
    document.getElementById("bgMusic").play();
    musicStarted = true;
  }

  // Change button text
  document.querySelector("button").innerText = "I Love You ❤️";

  // Start typing effect
  typeMessage();

  // Soft confetti burst
  launchConfetti();

  // Gentle hearts
  createHearts();
}

// ✨ Typing effect (smooth)
function typeMessage() {
  const text = "Every moment with you feels like a dream ❤️";
  let i = 0;
  const speed = 40;
  const target = document.querySelector("#message p");
  target.innerHTML = "";

  function typing() {
    if (i < text.length) {
      target.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

// 🎉 Soft confetti (limited)
function launchConfetti() {
  for (let i = 0; i < 40; i++) {
    const el = document.createElement("div");
    el.className = "confetti";
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = 2 + Math.random() * 2 + "s";
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 4000);
  }
}

// 💖 Floating hearts (controlled)
function createHearts() {
  let count = 0;
  const interval = setInterval(() => {
    if (count > 20) {
      clearInterval(interval);
      return;
    }

    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 20 + Math.random() * 15 + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
    count++;
  }, 200);
}