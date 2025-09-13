function format(ms) {
  if (ms < 0) ms = 0;
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  const mmm = String(ms % 1000).padStart(3, "0");
  return `${mm}:${ss}.${mmm}`;
}

function parseMMSS(str) {
  const parts = (str || "").trim().split(":");
  if (parts.length !== 2) return NaN;
  const mm = Number(parts[0]);
  const ss = Number(parts[1]);
  if (!Number.isFinite(mm) || !Number.isFinite(ss) || ss < 0 || ss >= 60 || mm < 0) return NaN;
  return (mm * 60 + ss) * 1000;
}

const swContainer = document.getElementById("stopwatchList");
const tmContainer = document.getElementById("timerList");

document.getElementById("addStopwatch").addEventListener("click", () => {
  swContainer.appendChild(createStopwatchCard());
});

document.getElementById("addTimer").addEventListener("click", () => {
  tmContainer.appendChild(createTimerCard());
});

function createStopwatchCard() {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="title">Stopwatch</div>
    <div class="display">00:00.000</div>
    <div class="row">
      <button class="btn start">Start</button>
      <button class="btn lap">Lap</button>
      <button class="btn reset">Reset</button>
    </div>
    <ul class="laps"></ul>
  `;

  const display = card.querySelector(".display");
  const btnStart = card.querySelector(".start");
  const btnLap = card.querySelector(".lap");
  const btnReset = card.querySelector(".reset");
  const lapsEl = card.querySelector(".laps");

  let timerId = null;
  let startTs = null;   
  let elapsed = 0;      

  function tick() {
    elapsed = Date.now() - startTs;
    display.textContent = format(elapsed);
  }
  function start() {
    startTs = Date.now() - elapsed;
    timerId = setInterval(tick, 16); 
    btnStart.textContent = "Pause";
    btnStart.classList.remove("start");
    btnStart.classList.add("pause");
  }
  function pause() {
    clearInterval(timerId);
    timerId = null;
    btnStart.textContent = "Start";
    btnStart.classList.remove("pause");
    btnStart.classList.add("start");
  }

  btnStart.addEventListener("click", () => {
    if (timerId) pause(); else start();
  });

  btnLap.addEventListener("click", () => {
    if (!timerId) return;
    const li = document.createElement("li");
    li.innerHTML = `<b>${lapsEl.children.length + 1})</b> ${format(elapsed)}`;
    lapsEl.appendChild(li);
    li.scrollIntoView({ block: "nearest" });
  });

  btnReset.addEventListener("click", () => {
    pause();
    elapsed = 0;
    display.textContent = "00:00.000";
    lapsEl.innerHTML = "";
  });

  return card;
}

function createTimerCard() {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="title">Timer</div>
    <div class="display">00:00.000</div>

    <div class="row">
      <button class="btn start">Start</button>
      <button class="btn reset reset">Reset</button>
      <button class="btn set">Set</button>
    </div>

    <div class="input-row">
      <input type="text" class="mmss" placeholder="MM:SS" />
    </div>
    <div class="end-text" style="display:none;">Time’s up!</div>
  `;

  const display = card.querySelector(".display");
  const btnStart = card.querySelector(".start");
  const btnReset = card.querySelector(".reset");
  const btnSet = card.querySelector(".set");
  const input = card.querySelector(".mmss");
  const endText = card.querySelector(".end-text");

  let timerId = null;
  let startTs = null;      
  let duration = 0;        
  let remaining = 0;      

  function render(ms) {
    display.textContent = format(ms);
  }

  function tick() {
    remaining = duration - (Date.now() - startTs);
    if (remaining <= 0) {
      stopTimer();
      render(0);
      card.classList.add("time-up");
      endText.style.display = "block";
      return;
    }
    render(remaining);
  }

  function startTimer() {
    if (duration <= 0) return;
    startTs = Date.now() - (duration - remaining);
    timerId = setInterval(tick, 16);
    btnStart.textContent = "Pause";
    btnStart.classList.remove("start");
    btnStart.classList.add("pause");
  }

  function pauseTimer() {
    clearInterval(timerId);
    timerId = null;
    btnStart.textContent = "Start";
    btnStart.classList.remove("pause");
    btnStart.classList.add("start");
  }

  function stopTimer() {
    clearInterval(timerId);
    timerId = null;
    btnStart.textContent = "Start";
    btnStart.classList.remove("pause");
    btnStart.classList.add("start");
  }

  btnSet.addEventListener("click", () => {
    const ms = parseMMSS(input.value);
    if (Number.isNaN(ms)) {
      input.focus();
      input.select();
      return;
    }
    duration = ms;
    remaining = ms;
    render(duration);
    card.classList.remove("time-up");
    endText.style.display = "none";
  });

  btnStart.addEventListener("click", () => {
    if (!timerId) {
      if (duration <= 0) {
        const ms = parseMMSS(input.value);
        if (Number.isNaN(ms)) return;
        duration = ms;
        remaining = ms;
        render(duration);
      }
      card.classList.remove("time-up");
      endText.style.display = "none";
      startTimer();
    } else {
      pauseTimer();
    }
  });

  btnReset.addEventListener("click", () => {
    stopTimer();
    remaining = 0;
    duration = 0;
    render(0);
    input.value = "";
    card.classList.remove("time-up");
    endText.style.display = "none";
  });

  return card;
}
