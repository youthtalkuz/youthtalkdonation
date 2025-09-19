// Animate donation progress
document.addEventListener("DOMContentLoaded", () => {
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");

  if (progressBar && progressText) {
    let targetAmount = 1000;
    let currentAmount = 650; // Example current raised money
    let percentage = (currentAmount / targetAmount) * 100;

    setTimeout(() => {
      progressBar.style.width = percentage + "%";
      progressText.textContent = `Raised: $${currentAmount.toLocaleString()} / $${targetAmount.toLocaleString()}`;
    }, 500);
  }
});

// Smooth scroll for donate buttons
document.querySelectorAll(".donate-btn").forEach(button => {
  button.addEventListener("click", () => {
    const donationSection = document.querySelector(".donation-section");
    if (donationSection) {
      window.scrollTo({
        top: donationSection.offsetTop,
        behavior: "smooth"
      });
    } else {
      window.location.href = "index.html#donation";
    }
  });
});

// Donation progress (example numbers)
/*let raised = 2500; 
let goal = 10000; 

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const percentage = (raised / goal) * 100;
progressBar.style.width = percentage + "%";
progressText.textContent = `Raised: $${raised.toLocaleString()} / $${goal.toLocaleString()}`; */

// Countdown Timer
const timerElement = document.getElementById("timer");
const targetDate = new Date("2025-9-27 23:59:59").getTime(); // <-- change date as needed

setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) {
    timerElement.textContent = "Campaign Ended";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  timerElement.textContent = `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
}, 1000);



// ===== Copy Share Link Functionality =====
const copyBtn = document.getElementById('copy-btn');
const shareLink = document.getElementById('share-link');
const copyMessage = document.getElementById('copy-message');

if(copyBtn && shareLink && copyMessage) {
  copyBtn.addEventListener('click', () => {
    shareLink.select();
    shareLink.setSelectionRange(0, 99999); // for mobile devices
    navigator.clipboard.writeText(shareLink.value)
      .then(() => {
        copyMessage.style.display = 'block';
        setTimeout(() => { copyMessage.style.display = 'none'; }, 2000);
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
      });
  });
}

