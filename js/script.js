// ===== Study Stress =====
// Built from the CCT 360 class code examples (Classes 2 to 11).


// ---------- Switching scenes ----------
// Class 3: getElementById. Class 2: class names.
let currentScene = 1;

function showScene(number) {
  document.getElementById("scene" + currentScene).className = "scene";
  document.getElementById("scene" + number).className = "scene show";
  currentScene = number;

  if (number === 2) {
    startDistractions();
  }
  if (number === 3) {
    startBreathing();
  }
  if (number === 4) {
    makeTasks();
  }
}


// ---------- Scene 1: turn on the lamp ----------
// Class 3: styling HTML elements with JavaScript
let lampOn = false;   // Class 5: boolean

function turnOnLamp() {
  if (lampOn === false) {
    lampOn = true;
    document.getElementById("lamp").style.backgroundColor = "#ffd966";
    document.getElementById("lamp").style.boxShadow = "0 0 80px #ffd966";
    document.getElementById("scene1").style.backgroundColor = "#3a3326";
    document.getElementById("lampText").innerHTML = "Okay. Time to work.";
    document.getElementById("startBtn").style.display = "inline-block";
  }
}


// ---------- Scene 2: distractions ----------
// Class 6: array. Class 9: setInterval, createElement, Math.random, event listeners.
let distractions = ["New message!", "Group chat (12)", "Notification", "Loud music", "Watch one video?", "Snack break?", "Someone texted you", "Phone buzzing"];
let stress = 0;          // how many distractions are on screen
let cleared = 0;         // how many you closed
let popTimer;

function startDistractions() {
  popTimer = setInterval(addDistraction, 1000);
}

function addDistraction() {
  // Class 9: Math.random() and parseInt()
  let pick = parseInt(Math.random() * distractions.length);

  // Class 9: adding elements in JavaScript
  let popup = document.createElement("button");
  popup.innerHTML = distractions[pick];
  popup.className = "popup";
  popup.style.left = parseInt(Math.random() * 60) + "%";
  popup.style.top = parseInt(Math.random() * 70 + 10) + "%";
  popup.addEventListener("click", closeDistraction);
  document.getElementById("scene2").appendChild(popup);

  stress += 1;
  updateStress();

  // Class 7: play the sound from the start. More stress = louder.
  let ding = document.getElementById("ding");
  let volume = stress / 8;
  if (volume > 1) {
    volume = 1;
  }
  ding.volume = volume;
  ding.currentTime = 0;
  ding.play();
}

function closeDistraction(e) {
  // Class 9: e.target is the element that was clicked
  e.target.style.display = "none";
  stress -= 1;
  cleared += 1;
  updateStress();

  // After closing 10, stop the popups and show the button
  if (cleared === 10) {
    clearInterval(popTimer);
    let popups = document.getElementsByClassName("popup");
    for (let i = 0; i < popups.length; i++) {
      popups[i].style.display = "none";
    }
    document.getElementById("stressText").innerHTML = "Quiet, finally.";
    document.getElementById("stressBar").style.width = "0%";
    document.getElementById("focusBtn").style.display = "inline-block";
  }
}

function updateStress() {
  // Class 8, Example 2: turn a number into a bar
  let width = stress * 12;
  if (width > 100) {
    width = 100;
  }
  document.getElementById("stressBar").style.width = width + "%";
  document.getElementById("stressText").innerHTML = "Stress: " + stress;

  // Class 5: if / else if / else
  // The whole screen gets redder as stress goes up
  if (stress >= 6) {
    document.getElementById("stressBar").style.backgroundColor = "#e04f3a";
    document.getElementById("scene2").style.backgroundColor = "#4a1a1a";
  } else if (stress >= 3) {
    document.getElementById("stressBar").style.backgroundColor = "#f2a03d";
    document.getElementById("scene2").style.backgroundColor = "#3a1f22";
  } else {
    document.getElementById("stressBar").style.backgroundColor = "#6cc28a";
    document.getElementById("scene2").style.backgroundColor = "#2a1f24";
  }
}


// ---------- Scene 3: breathing circle ----------
// Class 10: canvas, arc(). Class 11: clearRect(), requestAnimationFrame(), Math.sin().
let canvas = document.getElementById("breathCanvas");
let ctx = canvas.getContext("2d");

function startBreathing() {
  requestAnimationFrame(animate);
  // Class 9: setTimeout shows the button once, after 8 seconds
  setTimeout(showCalmButton, 8000);
}

function animate(timestamp) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Math.sin() goes smoothly between -1 and 1, so the circle grows and shrinks
  let wave = Math.sin(timestamp * 0.0015);
  let radius = 90 + wave * 50;

  ctx.fillStyle = "#8ec5e8";
  ctx.beginPath();
  ctx.arc(150, 150, radius, 0, Math.PI * 2);
  ctx.fill();

  if (wave > 0) {
    document.getElementById("breathText").innerHTML = "Breathe in";
  } else {
    document.getElementById("breathText").innerHTML = "Breathe out";
  }

  requestAnimationFrame(animate);
}

function showCalmButton() {
  document.getElementById("calmBtn").style.display = "inline-block";
}


// ---------- Scene 4: task list ----------
// Class 6: array and for loop. Class 9: createElement and e.target.
let tasks = ["Read the slides", "Write the code", "Test it", "Submit it"];
let tasksDone = 0;

function makeTasks() {
  for (let i = 0; i < tasks.length; i++) {
    let task = document.createElement("div");
    task.innerHTML = tasks[i];
    task.className = "task";
    task.addEventListener("click", finishTask);
    document.getElementById("taskList").appendChild(task);
  }
}

function finishTask(e) {
  // Only count each task once
  if (e.target.className === "task") {
    e.target.className = "task done";
    tasksDone += 1;
    document.getElementById("taskText").innerHTML = tasksDone + " of 4 done";
  }

  if (tasksDone === tasks.length) {
    document.getElementById("endText").innerHTML = "You closed " + cleared + " distractions and finished " + tasksDone + " tasks.";
    setTimeout(goToEnd, 1000);
  }
}

function goToEnd() {
  showScene(5);
}
