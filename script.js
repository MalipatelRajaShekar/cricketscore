let runs = 0;
let wickets = 0;
let balls = 0;
let overs = 0;

let currentOver = [];
let overHistory = [];

// Undo stack
let undoStack = [];

/* ---------------- SAVE STATE (FOR UNDO) ---------------- */
function saveState() {
    undoStack.push({
        runs,
        wickets,
        balls,
        overs,
        currentOver: [...currentOver],
        overHistory: [...overHistory]
    });
}

/* ---------------- ADD NORMAL BALL ---------------- */
function addBall(value) {
    if (wickets >= 10) return;

    saveState();

    if (value === 'W') {
        wickets++;
        currentOver.push('W');
    } else {
        runs += value;
        currentOver.push(value);
    }

    balls++;

    if (balls === 6) {
        saveOver();
    }

    updateDisplay();
}

/* ---------------- ADD EXTRA (WD / NB) ---------------- */
function addExtra(type) {
    saveState();

    runs += 1;          // extra run
    currentOver.push(type); // WD or NB
    updateDisplay();
}

/* ---------------- RUN OUT FROM TEXT FIELD ---------------- */
function runOutFromInput() {
    const input = document.getElementById("runoutRuns");
    let run = parseInt(input.value);

    if (isNaN(run) || run < 0) {
        alert("Please enter valid runs for run out");
        return;
    }

    if (wickets >= 10) return;

    saveState();

    runs += run;
    wickets++;
    balls++;

    if (run > 0) {
        currentOver.push(run + "+RO");
    } else {
        currentOver.push("RO");
    }

    if (balls === 6) {
        saveOver();
    }

    input.value = "";
    updateDisplay();
}

/* ---------------- SAVE OVER ---------------- */
function saveOver() {
    overHistory.unshift(`Over ${overs + 1}: ${currentOver.join(' ')}`);
    overs++;
    balls = 0;
    currentOver = [];
    renderHistory();
}

/* ---------------- RENDER OVER HISTORY ---------------- */
function renderHistory() {
    const historyDiv = document.getElementById("history");
    historyDiv.innerHTML = "";

    overHistory.forEach(over => {
        const div = document.createElement("div");
        div.textContent = over;
        historyDiv.appendChild(div);
    });
}

/* ---------------- UPDATE SCORE DISPLAY ---------------- */
function updateDisplay() {
    document.getElementById("runs").innerText = runs;
    document.getElementById("wickets").innerText = wickets;
    document.getElementById("overs").innerText = `${overs}.${balls}`;
}

/* ---------------- UNDO LAST ACTION ---------------- */
function undoLast() {
    if (undoStack.length === 0) {
        alert("Nothing to undo!");
        return;
    }

    const last = undoStack.pop();

    runs = last.runs;
    wickets = last.wickets;
    balls = last.balls;
    overs = last.overs;
    currentOver = last.currentOver;
    overHistory = last.overHistory;

    renderHistory();
    updateDisplay();
}

/* ---------------- RESET MATCH ---------------- */
function resetMatch() {
    if (!confirm("Are you sure you want to reset the match?")) return;

    runs = 0;
    wickets = 0;
    balls = 0;
    overs = 0;
    currentOver = [];
    overHistory = [];
    undoStack = [];

    document.getElementById("history").innerHTML = "";
    updateDisplay();
}

// Initial display
updateDisplay();