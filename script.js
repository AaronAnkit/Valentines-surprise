const audio = document.getElementById("bgMusic");
/* ======================
   ROMANTIC AUDIO POLISH
====================== */

const TARGET_VOLUME = 0.35; // soft romantic background level

const fadeInAudio = (duration = 2000) => {
  if (!audio) return;

  audio.volume = 0;
  const step = TARGET_VOLUME / (duration / 50);

  const fade = setInterval(() => {
    if (audio.volume < TARGET_VOLUME) {
      audio.volume = Math.min(TARGET_VOLUME, audio.volume + step);
    } else {
      clearInterval(fade);
    }
  }, 50);
};

const playFlag = localStorage.getItem("playMusic");

const restoreAudio = () => {
  if (!audio) return;
  const savedTime = parseFloat(localStorage.getItem("audioTime"));
  if (!Number.isNaN(savedTime)) {
    audio.currentTime = savedTime;
  }
  audio
    .play()
    .then(() => {
      localStorage.setItem("isPlaying", "true");
    })
    .catch(() => {
      localStorage.setItem("isPlaying", "false");
    });
};

if (playFlag === "true") {
  restoreAudio();
}

if (audio) {
  window.addEventListener("beforeunload", () => {
    localStorage.setItem("audioTime", audio.currentTime.toString());
  });
}

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const teaseMessage = document.getElementById("teaseMessage");
const buttonRow = document.getElementById("buttonRow");
const proposalCard = document.getElementById("proposalCard");

if (yesButton && noButton && buttonRow && proposalCard) {
  let noMoves = 0;
  const teaseLines = [
    "please don’t say no :(",
    "the no button is getting tired…",
    "no is running out of places to hide 👀",
    "might as well click yes 😉",
    "why are you running from love 😭",
  ];

  let hasMoved = false;
  let teaseFadeTimeout;

  const setInitialNoPosition = () => {
    if (!hasMoved) {
      noButton.style.position = "relative";
      noButton.style.left = "";
      noButton.style.top = "";
      return;
    }
    const cardRect = proposalCard.getBoundingClientRect();
    const noRect = noButton.getBoundingClientRect();
    noButton.style.position = "absolute";
    noButton.style.left = `${noRect.left - cardRect.left}px`;
    noButton.style.top = `${noRect.top - cardRect.top}px`;
  };

  /* 🔒 FIXED BOUNDS — ONLY CHANGE */
  const moveNoButton = () => {
  const rowRect = buttonRow.getBoundingClientRect();

  // VERY small, VERY safe zone inside button-row
  const padding = 10;

  const minX = padding;
  const maxX =
    rowRect.width - noButton.offsetWidth - padding;

  const minY = padding;
  const maxY =
    rowRect.height - noButton.offsetHeight - padding;

  if (!hasMoved) {
    hasMoved = true;
    noButton.style.position = "absolute";
  }

  let randomX;
let randomY;
let attempts = 0;

const mouseX = window._mouseX || 0;
const mouseY = window._mouseY || 0;

do {
  randomX = Math.random() * (maxX - minX) + minX;
  randomY = Math.random() * (maxY - minY) + minY;

  const buttonLeft = buttonRow.getBoundingClientRect().left + randomX;
  const buttonTop = buttonRow.getBoundingClientRect().top + randomY;
  const buttonRight = buttonLeft + noButton.offsetWidth;
  const buttonBottom = buttonTop + noButton.offsetHeight;

  const cursorInside =
    mouseX >= buttonLeft &&
    mouseX <= buttonRight &&
    mouseY >= buttonTop &&
    mouseY <= buttonBottom;

  if (!cursorInside) break;

  attempts++;
} while (attempts < 12);


  noButton.style.left = `${randomX}px`;
  noButton.style.top = `${randomY}px`;

  // YES grows
  noMoves += 1;
  yesButton.style.transform = `scale(${1 + noMoves * 0.05})`;

  // tease text
  teaseMessage.textContent =
    teaseLines[Math.floor(Math.random() * teaseLines.length)];
  teaseMessage.classList.add("show");
  clearTimeout(teaseFadeTimeout);
  teaseFadeTimeout = setTimeout(() => {
    teaseMessage.classList.remove("show");
  }, 2000);
};


  setInitialNoPosition();
  window.addEventListener("resize", setInitialNoPosition);

  noButton.addEventListener("mouseenter", moveNoButton);
  /* Extra dodge detection (prevents cursor sticking) */
window.addEventListener("mousemove", (e) => {
  const rect = noButton.getBoundingClientRect();

  const padding = 10; // how close cursor must be to trigger dodge

  const nearX =
    e.clientX >= rect.left - padding &&
    e.clientX <= rect.right + padding;

  const nearY =
    e.clientY >= rect.top - padding &&
    e.clientY <= rect.bottom + padding;

  if (nearX && nearY) {
    moveNoButton();
  }
});


  yesButton.addEventListener("click", () => {
    if (audio) {
      audio
        .play()
        .then(() => {
          localStorage.setItem("playMusic", "true");
          localStorage.setItem("isPlaying", "true");
          localStorage.setItem("audioTime", audio.currentTime.toString());
          setTimeout(() => {
            window.location.href = "yay.html";
          }, 700);
        })
        .catch(() => {
          localStorage.setItem("playMusic", "true");
          setTimeout(() => {
            window.location.href = "yay.html";
          }, 700);
        });
    }
  });
}

const countdown = document.getElementById("countdown");
const reveal = document.getElementById("reveal");
const qrCode = document.getElementById("qrCode");
const confetti = document.getElementById("confetti");

const launchConfetti = () => {
  if (!confetti) return;
  confetti.innerHTML = "";
  const colors = ["#ffffff", "#ffd1dc", "#f7d36b", "#f04f5f", "#ff8ab4"];
  for (let i = 0; i < 60; i += 1) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    piece.style.animationDuration = `${2.5 + Math.random() * 1.2}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confetti.appendChild(piece);
  }
};

if (countdown) {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const unlockText = document.getElementById("unlockText");

  const updateCountdown = () => {
    const now = new Date();
    const targetYear =
      now.getMonth() > 1 ||
      (now.getMonth() === 1 && now.getDate() > 14)
        ? now.getFullYear() + 1
        : now.getFullYear();
    const target = new Date(targetYear, 1, 14, 0, 0, 0);
    const diff = target.getTime() - now.getTime();

    if (diff <= 0) {
      countdown.style.display = "none";
      if (unlockText) unlockText.style.display = "none";
      if (reveal) reveal.classList.add("show");
      if (qrCode) {
        const targetUrl = new URL("feb14.html", window.location.href).href;
        qrCode.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
          targetUrl
        )}`;
      }
      launchConfetti();
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}
/* ======================
   STACKED PHOTO NAVIGATION
====================== */

window.addEventListener('DOMContentLoaded', () => {
  const panels = Array.from(document.querySelectorAll('.photo-panel'));
  if (!panels.length) return;

  let index = panels.findIndex(p => p.classList.contains('active'));
  if (index < 0) index = 0;

  const showPanel = (newIndex) => {
    if (newIndex < 0 || newIndex >= panels.length) return;

    panels[index].classList.remove('active');
    panels[newIndex].classList.add('active');
    index = newIndex;
  };

  window.addEventListener('keydown', (e) => {
    if (e.key === "ArrowDown") {
      showPanel(index + 1);
    }

    if (e.key === "ArrowUp") {
      showPanel(index - 1);
    }
  });
});
/* Track cursor position globally */
window._mouseX = 0;
window._mouseY = 0;

window.addEventListener('mousemove', (e) => {
  window._mouseX = e.clientX;
  window._mouseY = e.clientY;
});
/* ======================
   GENERATE FLOATING HEARTS
====================== */

const heartContainer = document.querySelector(".floating-hearts");

if (heartContainer && !heartContainer.children.length) {
  for (let i = 0; i < 60; i++) { // 🔥 increase count here
    const heart = document.createElement("span");
    heart.textContent = "❤";

    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${32 + Math.random() * 24}px`;
    heart.style.animationDuration = `${12 + Math.random() * 8}s`;
    heart.style.animationDelay = `-${Math.random() * 20}s`;

    heartContainer.appendChild(heart);
  }
}
/* ======================
   PREVENT PAGE SCROLL DURING PHOTO MODE
====================== */

if (document.querySelector(".photo-scroll")) {
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); // 🔥 stops browser from scrolling page
    }
  }, { passive: false });
}
/* ======================
   PREVENT PAGE SCROLL DURING PHOTO MODE
====================== */

if (document.querySelector(".photo-scroll")) {
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); // 🔥 stops browser from scrolling page
    }
  }, { passive: false });
}
/* ======================
   VINYL MINI GAME
====================== */

window.addEventListener("DOMContentLoaded", () => {

  const vinyls = document.querySelectorAll(".vinyl");
  const message = document.getElementById("vinylMessage");
  const playlistReveal = document.getElementById("playlistReveal");

  if (!vinyls.length) return;

  vinyls.forEach(vinyl => {

    vinyl.addEventListener("click", () => {

      const isCorrect = vinyl.dataset.correct === "true";

      if (isCorrect) {

        vinyl.classList.add("correct");

        if (message) {
          message.innerHTML = "You found it 🥹💿</p>Here are a few songs that remind me of us my love<3";
        }

        if (playlistReveal) {
          playlistReveal.style.display = "block";
          playlistReveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }

      } else {

        if (message) {
          message.innerHTML = `
            <div style="margin-top:16px;">
              <img src="assets/wrong.png"
                   style="width:160px;border-radius:18px;box-shadow:0 10px 20px rgba(0,0,0,0.2);">
              <p>Wrong choice hun, try again 😌</p>
            </div>
          `;
        }

        vinyl.style.transform = "scale(0.85)";
        setTimeout(() => {
          vinyl.style.transform = "";
        }, 200);
      }

    });

  });

});
