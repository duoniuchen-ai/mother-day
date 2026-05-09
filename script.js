const body = document.body;
const card = document.querySelector("[data-card]");
const envelope = document.querySelector("[data-envelope]");
const openButtons = document.querySelectorAll("[data-open-card]");
const petalField = document.querySelector(".petal-field");
const coupons = document.querySelectorAll(".coupon");

function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.setProperty("--fall-drift", `${Math.random() * 120 - 60}px`);
  petal.style.setProperty("--fall-duration", `${4 + Math.random() * 3}s`);
  petal.style.transform = `rotate(${Math.random() * 180}deg)`;
  petalField.append(petal);
  petal.addEventListener("animationend", () => petal.remove(), { once: true });
}

function releasePetals(count = 26) {
  for (let i = 0; i < count; i += 1) {
    window.setTimeout(createPetal, i * 70);
  }
}

function openCard() {
  if (body.classList.contains("is-open")) {
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  body.classList.add("is-open");
  card.hidden = false;
  releasePetals();

  window.setTimeout(() => {
    envelope.hidden = true;
    card.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 460);
}

openButtons.forEach((button) => {
  button.addEventListener("click", openCard);
});

coupons.forEach((coupon) => {
  coupon.addEventListener("click", () => {
    coupon.classList.toggle("is-loved");
    coupon.animate(
      [
        { transform: "translateY(-2px) scale(1)" },
        { transform: "translateY(-6px) scale(1.025)" },
        { transform: "translateY(-2px) scale(1)" },
      ],
      {
        duration: 280,
        easing: "ease-out",
      },
    );
  });
});
