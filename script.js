const { ipcRenderer } = require("electron");

document.getElementById("minimize").addEventListener("click", () => {
  ipcRenderer.send("window:minimize");
});

document.getElementById("maximize").addEventListener("click", () => {
  ipcRenderer.send("window:maximize");
});

document.getElementById("close").addEventListener("click", () => {
  ipcRenderer.send("window:close");
});

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

let time = WORK_TIME;
let isWork = true;
let interval = null;

const timerEl = document.getElementById("timer");
const modeEl = document.getElementById("mode");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

function updateUI() {
  const min = Math.floor(time / 60);
  const sec = time % 60;

  timerEl.innerText =
    `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;

  modeEl.innerText = isWork ? "Work Time" : "Break Time";
}

function switchMode() {
  isWork = !isWork;
  time = isWork ? WORK_TIME : BREAK_TIME;
  updateUI();

  ipcRenderer.send(
    "notify",
    isWork ? "Work Time started." : "Break Time started."
  );
}

startBtn.addEventListener("click", () => {
  if (interval) return;

  interval = setInterval(() => {
    if (time > 0) {
      time--;
      updateUI();
    } else {
      clearInterval(interval);
      interval = null;
      switchMode();
    }
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  isWork = true;
  time = WORK_TIME;
  updateUI();
});

updateUI();
