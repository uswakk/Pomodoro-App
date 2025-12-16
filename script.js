let timeLeft = 25 * 60; // seconds
let timerId = null;
let isRunning = false;
let pomodoros = 0;
let bgIndex = 0;
const pastelColors = ['#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFBA', '#BAE1FF', '#E8BAFF'];

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const changeBgBtn = document.getElementById('change-bg');
const workBtn = document.getElementById('work');
const shortBreakBtn = document.getElementById('short-break');
const longBreakBtn = document.getElementById('long-break');
const pomodoroCount = document.getElementById('pomodoro-count');

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (!isRunning) {
        isRunning = true;
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();
            if (timeLeft === 0) {
                clearInterval(timerId);
                isRunning = false;
                alert('Time\'s up!');
                if (document.querySelector('.modes button.active').id === 'work') {
                    pomodoros++;
                    pomodoroCount.textContent = `Pomodoros: ${pomodoros}`;
                }
            }
        }, 1000);
    }
}

function pauseTimer() {
    clearInterval(timerId);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timerId);
    isRunning = false;
    const activeMode = document.querySelector('.modes button.active').id;
    if (activeMode === 'work') {
        timeLeft = 25 * 60;
    } else if (activeMode === 'short-break') {
        timeLeft = 5 * 60;
    } else if (activeMode === 'long-break') {
        timeLeft = 15 * 60;
    }
    updateDisplay();
}

function changeBackground() {
    bgIndex = (bgIndex + 1) % pastelColors.length;
    document.body.style.backgroundColor = pastelColors[bgIndex];
    document.querySelector('h1').style.color = darkenColor(pastelColors[bgIndex], 30);
}

function darkenColor(hex, percent) {
    hex = hex.replace(/^#/, '');
    let r = parseInt(hex.substr(0, 2), 16);
    let g = parseInt(hex.substr(2, 2), 16);
    let b = parseInt(hex.substr(4, 2), 16);
    r = Math.floor(r * (1 - percent / 100));
    g = Math.floor(g * (1 - percent / 100));
    b = Math.floor(b * (1 - percent / 100));
    return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

function setMode(mode) {
    document.querySelectorAll('.modes button').forEach(btn => btn.classList.remove('active'));
    mode.classList.add('active');
    resetTimer();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
changeBgBtn.addEventListener('click', changeBackground);
workBtn.addEventListener('click', () => setMode(workBtn));
shortBreakBtn.addEventListener('click', () => setMode(shortBreakBtn));
longBreakBtn.addEventListener('click', () => setMode(longBreakBtn));

// Initial setup
setMode(workBtn);
document.body.style.backgroundColor = pastelColors[bgIndex];
document.querySelector('h1').style.color = darkenColor(pastelColors[bgIndex], 30);