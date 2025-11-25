const workouts = [
  {
    name: "Interval Run",
    status: "Completed",
    duration: "42 min",
    energy: "510 kcal",
    focus: "Cardio",
  },
  {
    name: "Upper Body Strength",
    status: "Draft",
    duration: "55 min",
    energy: "610 kcal",
    focus: "Push / Pull",
  },
  {
    name: "Mobility Reset",
    status: "Completed",
    duration: "25 min",
    energy: "190 kcal",
    focus: "Recovery",
  },
  {
    name: "Cycle Endurance",
    status: "Cancelled",
    duration: "60 min",
    energy: "720 kcal",
    focus: "Cardio",
  },
];

const overview = {
  workouts: 3,
  minutes: 182,
  calories: 2030,
  focus: "Cardio + Strength",
};

const flipCard = document.getElementById("flipCard");
const flipButton = document.getElementById("flipButton");
const flipCardContainer = document.querySelector(".flip-card");
const workoutList = document.getElementById("workoutList");

function renderOverview() {
  document.getElementById("overviewWorkouts").textContent = overview.workouts;
  document.getElementById("overviewMinutes").textContent = overview.minutes;
  document.getElementById("overviewCalories").textContent = overview.calories;
  document.getElementById("overviewFocus").textContent = overview.focus;
}

function statusBadgeClass(status) {
  const key = status.toLowerCase();
  if (key === "draft") return "badge draft";
  if (key === "cancelled") return "badge cancelled";
  return "badge";
}

function renderWorkouts() {
  workoutList.innerHTML = workouts
    .map(
      (item) => `
        <li class="workout-card" tabindex="0">
          <div class="workout-top">
            <span class="workout-name">${item.name}</span>
            <div class="badges">
              <span class="${statusBadgeClass(item.status)}">${item.status}</span>
              <span class="badge">${item.duration}</span>
            </div>
          </div>
          <p class="workout-meta">${item.energy} • ${item.focus}</p>
        </li>
      `
    )
    .join("");
}

function toggleFlip() {
  flipCard.classList.toggle("is-flipped");
  const flipped = flipCard.classList.contains("is-flipped");
  flipButton.setAttribute(
    "aria-label",
    flipped ? "Flip card to view overview" : "Flip card to view workouts"
  );
  flipButton.textContent = flipped ? "Overview" : "Workouts";
  flipCardContainer.setAttribute("aria-pressed", String(flipped));
}

flipButton.addEventListener("click", toggleFlip);
flipButton.addEventListener("keyup", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    toggleFlip();
  }
});

flipCardContainer.setAttribute("role", "button");
flipCardContainer.setAttribute("tabindex", "0");
flipCardContainer.setAttribute("aria-pressed", "false");

flipCardContainer.addEventListener("click", (event) => {
  const clickedButton = event.target.closest("button");
  const clickedWorkout = event.target.closest(".workout-card");
  if (clickedButton || clickedWorkout) return;
  toggleFlip();
});

flipCardContainer.addEventListener("keyup", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    const focusInsideWorkout = event.target.closest(".workout-card");
    if (focusInsideWorkout) return;
    event.preventDefault();
    toggleFlip();
  }
});

renderOverview();
renderWorkouts();
