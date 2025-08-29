let countdown;
let totalSeconds = 0;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const alarmSound = document.getElementById('alarmSound');

startBtn.addEventListener('click', () => {
    const hours = parseInt(document.getElementById('hours').value) || 0;
    const minutes = parseInt(document.getElementById('minutes').value) || 0;
    const seconds = parseInt(document.getElementById('seconds').value) || 0;

    totalSeconds = (hours * 3600) + (minutes * 60) + seconds;

    if (totalSeconds <= 0) {
        alert('Please enter a valid time!');
        return;
    }

    clearInterval(countdown);
    countdown = setInterval(updateCountdown, 1000);
});

resetBtn.addEventListener('click', () => {
    clearInterval(countdown);
    totalSeconds = 0;
    display.textContent = '00:00:00';
    alarmSound.pause();
    alarmSound.currentTime = 0;
});

function updateCountdown() {
    if (totalSeconds <= 0) {
        clearInterval(countdown);
        alarmSound.play();
        return;
    }

    totalSeconds--;

    let hrs = Math.floor(totalSeconds / 3600);
    let mins = Math.floor((totalSeconds % 3600) / 60);
    let secs = totalSeconds % 60;

    display.textContent = 
        `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
