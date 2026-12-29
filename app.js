
/* =================================
   1. FINANCIAL CALCULATOR
================================= */

const amountInput = document.getElementById("amount");
const termInput = document.getElementById("term");

const amountValue = document.getElementById("amountValue");
const termValue = document.getElementById("termValue");
const monthlyPayment = document.getElementById("monthlyPayment");
const dailyPayment = document.getElementById("dailyPayment");
const principalText = document.getElementById("principal");
const interestText = document.getElementById("interest");
const totalPayment = document.getElementById("totalPayment");

function formatVND(value) {
  return Math.round(value).toLocaleString("en-US") + " VND";
}

function calculateAmount() {

  const amount = Number(amountInput.value);
  const months = Number(termInput.value);

  const monthlyPrincipal = amount / months;
  const monthlyInterest = amount * 0.005;
  const monthlyTotal = monthlyPrincipal + monthlyInterest;
  const total = monthlyTotal * months;

  amountValue.textContent = formatVND(amount);
  termValue.textContent = months + " months";

  monthlyPayment.textContent = formatVND(monthlyTotal);

  dailyPayment.textContent =
    "Approximately " + formatVND(monthlyTotal / 30) + "/day";

  principalText.textContent = formatVND(monthlyPrincipal);
  interestText.textContent = formatVND(monthlyInterest);
  totalPayment.textContent = formatVND(total);
}

amountInput.addEventListener("input", calculateAmount);
termInput.addEventListener("input", calculateAmount);

calculateAmount();


/* =================================
   2. HERO IMAGE SLIDER
================================= */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".slide-dots .dot");

const prevButton = document.querySelector(".slide-arrow.prev");
const nextButton = document.querySelector(".slide-arrow.next");

let currentSlide = 0;
let slideTimer = null;

function showSlide(index) {

  if (!slides.length) return;

  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function previousSlide() {
  showSlide(currentSlide - 1);
}

function startSlider() {

  clearInterval(slideTimer);

  slideTimer = setInterval(() => {
    nextSlide();
  }, 5000);

}

if (slides.length && dots.length) {

  nextButton.addEventListener("click", () => {
    nextSlide();
    startSlider();
  });

  prevButton.addEventListener("click", () => {
    previousSlide();
    startSlider();
  });

  dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
      showSlide(index);
      startSlider();
    });

  });

  startSlider();
}


/* =================================
   3. REGISTRATION FORM VALIDATION
================================= */

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
   const password = document.getElementById("password").value;

  const agree = document.getElementById("agree").checked;

  const message = document.getElementById("formMessage");

 if (!name || !phone || !password) {

    message.textContent = "Please complete all fields.";
    message.style.color = "#d93025";
    return;

  }

  if (!agree) {

    message.textContent = "Please accept the prototype terms.";
    message.style.color = "#d93025";
    return;

  }

  if (password.length < 6) {

    message.textContent =
      "Password must contain at least 6 characters.";

    message.style.color = "#d93025";
    return;

  }

  message.textContent =
    "Form validation successful. No account was created and no information was saved.";

  message.style.color = "#247d4b";

  registerForm.reset();
window.location.href = "dashboard.html";
});
