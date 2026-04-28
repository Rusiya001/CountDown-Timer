function onWindowClose() {
    Neutralino.app.exit();
}

Neutralino.init();

Neutralino.window.setSize({
    width: 500,
    height: 300,
    minWidth: 500,
    minHeight: 300,
    maxWidth: 500,
    maxHeight: 300,
    resizable: false
});

Neutralino.events.on("windowClose", onWindowClose);

document.body.addEventListener('mousedown', async (e) => {
    if(e.target.tagName === 'BUTTON' || 
       e.target.tagName === 'INPUT') return;
    await Neutralino.window.beginDrag(e.screenX, e.screenY);
});

// ─── GRAB ALL ELEMENTS ───────────────────────────────
const inputSection   = document.getElementById('input_section');
const eventNameInput = document.getElementById('eventName');
const eventDateInput = document.getElementById('eventDate');
const eventTimeInput = document.getElementById('eventTime');
const startButton    = document.getElementById('startButton');

const countdownView  = document.getElementById('CountDown_view');
const eventTitle     = document.getElementById('event_title');

const daysTens       = document.getElementById('days_tens');
const daysUnits      = document.getElementById('days_units');
const hrsTens        = document.getElementById('hrs_tens');
const hrsUnits       = document.getElementById('hrs_units');
const minsTens       = document.getElementById('mins_tens');
const minsUnits      = document.getElementById('mins_units');
const secsTens       = document.getElementById('secs_tens');
const secsUnits      = document.getElementById('secs_units');
const resetButton    = document.getElementById('resetButton');

let countdownTimer = null;

// ─── UPDATE DISPLAY ──────────────────────────────────
function updateDisplay(days, hours, minutes, seconds) {
    const d = String(days).padStart(2, '0');
    const h = String(hours).padStart(2, '0');
    const m = String(minutes).padStart(2, '0');
    const s = String(seconds).padStart(2, '0');

    daysTens.textContent  = d[0];
    daysUnits.textContent = d[1];
    hrsTens.textContent   = h[0];
    hrsUnits.textContent  = h[1];
    minsTens.textContent  = m[0];
    minsUnits.textContent = m[1];
    secsTens.textContent  = s[0];
    secsUnits.textContent = s[1];
}

// ─── START COUNTDOWN ─────────────────────────────────
function startCountdown(eventName, eventDate, eventTime) {
    inputSection.style.display  = 'none';
    countdownView.style.display = 'flex';
    eventTitle.textContent = eventName;

    const timeStr    = eventTime || '00:00';
    const targetDate = new Date(`${eventDate}T${timeStr}`);

    function tick() {
        const now        = new Date();
        const difference = targetDate - now;

        if(difference <= 0) {
            clearInterval(countdownTimer);
            updateDisplay(0, 0, 0, 0);
            onCountdownComplete();
            return;
        }

        const totalSeconds = Math.floor(difference / 1000);
        const days         = Math.floor(totalSeconds / 86400);
        const hours        = Math.floor((totalSeconds % 86400) / 3600);
        const minutes      = Math.floor((totalSeconds % 3600) / 60);
        const seconds      = totalSeconds % 60;

        updateDisplay(days, hours, minutes, seconds);
    }

    tick();
    countdownTimer = setInterval(tick, 1000);
}

// ─── COUNTDOWN COMPLETE ───────────────────────────────
function onCountdownComplete() {
    const audio = new Audio('/icons/alert.mp3');
    
    // play sound first
    audio.play();
    
    // wait for sound to finish then show message
    audio.onended = function() {
        Neutralino.os.showMessageBox(
            'Event Notofication!',
            `${eventTitle.textContent} Reached!`,
            'OK'
        );
    };
}

// ─── START BUTTON ─────────────────────────────────────
startButton.addEventListener('click', async function() {
    const eventName = eventNameInput.value.trim();
    const eventDate = eventDateInput.value;
    const eventTime = eventTimeInput.value;

    if(eventName === '') {
        Neutralino.os.showMessageBox('Missing Info', 'Please enter an event name!', 'OK');
        return;
    }

    if(eventDate === '') {
        Neutralino.os.showMessageBox('Missing Info', 'Please enter a date!', 'OK');
        return;
    }

    const timeStr    = eventTime || '00:00';
    const targetDate = new Date(`${eventDate}T${timeStr}`);
    const now        = new Date();

    if(targetDate <= now) {
        Neutralino.os.showMessageBox('Invalid Date', 'Please enter a future date!', 'OK');
        return;
    }

    await Neutralino.storage.setData('eventData', JSON.stringify({
        name: eventName,
        date: eventDate,
        time: eventTime
    }));

    startCountdown(eventName, eventDate, eventTime);
});

// ─── RESET BUTTON ─────────────────────────────────────
resetButton.addEventListener('click', async function() {
    clearInterval(countdownTimer);
    await Neutralino.storage.setData('eventData', '');
    updateDisplay(0, 0, 0, 0);
    countdownView.style.display = 'none';
    inputSection.style.display  = 'flex';
    eventNameInput.value = '';
    eventDateInput.value = '';
    eventTimeInput.value = '';
});

// ─── LOAD SAVED EVENT ON START ────────────────────────
async function loadSavedEvent() {
    try {
        const saved = await Neutralino.storage.getData('eventData');
        if(!saved || saved === '') return;

        const event = JSON.parse(saved);
        if(!event.name || !event.date) return;

        const timeStr    = event.time || '00:00';
        const targetDate = new Date(`${event.date}T${timeStr}`);
        const now        = new Date();

        if(targetDate <= now) {
            await Neutralino.storage.setData('eventData', '');
            return;
        }

        startCountdown(event.name, event.date, event.time);
    } catch(e) {
        console.log('No saved event found');
    }
}

loadSavedEvent();