
const currentPage = window.location.pathname.split("/").pop();
const links = document.querySelectorAll("nav a");
links.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});


function goToWiki() {
  window.open("https://en.wikipedia.org/wiki/Nineteen_Eighty-Four", "_blank");
}


function addReview() {
  const input = document.getElementById("reviewInput");
  const list = document.getElementById("reviewList");

  if (input.value.trim() === "") {
    alert("Please write something!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = input.value;
  list.appendChild(li);

  input.value = "";
}


const stars = document.querySelectorAll('#starRating span');
const ratingResult = document.getElementById('ratingResult');
const averageRatingText = document.getElementById('averageRating');
let currentRating = 0;

let allRatings = JSON.parse(localStorage.getItem('allRatings')) || [];
let userRating = localStorage.getItem('userRating');

if (userRating) {
  currentRating = parseInt(userRating);
  if (ratingResult) ratingResult.textContent = `Your rating: ${currentRating} ⭐`;
  highlightStarsUpTo(currentRating);
}
updateAverageRating();

stars.forEach(star => {
  star.addEventListener('mouseover', () => {
    resetStars();
    highlightStarsUpTo(star.dataset.value);
  });

  star.addEventListener('mouseout', () => {
    resetStars();
    highlightStarsUpTo(currentRating);
  });

  star.addEventListener('click', () => {
    currentRating = parseInt(star.dataset.value);
    ratingResult.textContent = `Your rating: ${currentRating} ⭐`;

    localStorage.setItem('userRating', currentRating);
    allRatings.push(currentRating);
    localStorage.setItem('allRatings', JSON.stringify(allRatings));

    resetStars();
    highlightStarsUpTo(currentRating);
    updateAverageRating();
  });
});

function resetStars() {
  stars.forEach(s => s.classList.remove('hovered', 'selected'));
}

function highlightStarsUpTo(value) {
  stars.forEach(s => {
    if (s.dataset.value <= value) s.classList.add('selected');
  });
}

function updateAverageRating() {
  if (!averageRatingText) return;
  if (allRatings.length === 0) {
    averageRatingText.textContent = "Average rating: —";
    return;
  }
  const sum = allRatings.reduce((a, b) => a + b, 0);
  const average = (sum / allRatings.length).toFixed(1);
  averageRatingText.textContent = `Average rating: ${average} ⭐ (from ${allRatings.length} votes)`;
}

function clearRating() {
  localStorage.removeItem('userRating');
  ratingResult.textContent = "No rating yet.";
  currentRating = 0;
  resetStars();
  highlightStarsUpTo(0);
}
