// Timer elements + Duration inputs

let pomodoro = document.getElementById("pomodoro-timer");
let short = document.getElementById("short-timer");
let long = document.getElementById("long-timer");

let timers = document.querySelectorAll(".timer-display");

let session = document.getElementById("pomodoro-session");
let shortBreak = document.getElementById("short-break");
let longBreak = document.getElementById("long-break");

let startBtn = document.getElementById("start");
let pauseBtn = document.getElementById("pause");

let timerMsg = document.getElementById("timer-message");

let pomodoroInput = document.getElementById("pomodoro-duration");
let shortInput = document.getElementById("short-duration");
let longInput = document.getElementById("long-duration");

// Timer Variables

let currentTimer = null;
let myInterval = null;
let remainingSeconds = 0;
let completedPomodoros = 0;

// Timer Functions

function showDefaultTimer() {
  pomodoro.style.display = "block";
  short.style.display = "none";
  long.style.display = "none";
}

showDefaultTimer();

function getDuration(timer) {
  if (timer === pomodoro) {
    return Number(pomodoroInput.value);
  }
  if (timer === short) {
    return Number(shortInput.value);
  }
  if (timer === long) {
    return Number(longInput.value);
  }
}

function formatTime(seconds) {
  let minutes = Math.floor(seconds / 60);
  let remaining = seconds % 60;

  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
}

function updateDisplay() {
  let timeDisplay = currentTimer.querySelector(".time");

  timeDisplay.textContent = formatTime(remainingSeconds);
}

function selectTimer(timer) {
  clearInterval(myInterval);
  myInterval = null;

  currentTimer = timer;

  remainingSeconds = getDuration(timer) * 60;

  timers.forEach((t) => {
    t.style.display = "none";
  });

  timer.style.display = "block";

  session.classList.toggle("active", timer === pomodoro);
  shortBreak.classList.toggle("active", timer === short);
  longBreak.classList.toggle("active", timer === long);

  timerMsg.style.display = "none";

  updateDisplay();
}

function startTimer() {
  if (!currentTimer) {
    timerMsg.style.display = "block";
    return;
  }
  if (myInterval) {
    return;
  }

  if (!Number.isFinite(remainingSeconds) || remainingSeconds <= 0) {
    remainingSeconds = getDuration(currentTimer) * 60;
  }

  myInterval = setInterval(() => {
    remainingSeconds--;
    updateDisplay();

    if (remainingSeconds <= 0) {
      clearInterval(myInterval);
      myInterval = null;
      remainingSeconds = 0;
      updateDisplay();

      const alarm = new Audio(
        "https://www.freespecialeffects.co.uk/soundfx/scifi/electronic.wav",
      );
      alarm.play();

      if (currentTimer === pomodoro) {
        completedPomodoros++;
        if (completedPomodoros % 4 === 0) {
          selectTimer(long);
        } else {
          selectTimer(short);
        }
      } else {
        selectTimer(pomodoro);
      }
      startTimer();
    }
  }, 1000);
}

function pauseTimer() {
  if (myInterval) {
    clearInterval(myInterval);
    myInterval = null;
  }
}

session.addEventListener("click", () => selectTimer(pomodoro));
shortBreak.addEventListener("click", () => selectTimer(short));
longBreak.addEventListener("click", () => selectTimer(long));

startBtn.addEventListener("click", () => {
  if (!currentTimer) {
    timerMsg.style.display = "block";
    return;
  }

  timerMsg.style.display = "none";
  startTimer();
});

pauseBtn.addEventListener("click", () => pauseTimer());

[pomodoroInput, shortInput, longInput].forEach((input) => {
  input.addEventListener("change", () => {
    let value = Number(input.value);

    if (!Number.isFinite(value) || value < 1) {
      input.value = 1;
    }

    if (currentTimer && !myInterval) {
      remainingSeconds = getDuration(currentTimer) * 60;
      updateDisplay();
    }
  });
});

function updateClock() {
  document.getElementById("clock-display").textContent =
    new Date().toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);
