let clockSim;
let alarmText = "";
let bellSound;

function preload() 
{
  //  use for ring.mp3 
  //bellSound = loadSound("assets/ring.mp3");
  bellSound =null;
}

function setup() {
  createCanvas(400, 400);
  clockSim = new ClockSimulation(10, bellSound);
}

function draw() {
  background(30);

  drawAnalogClock(width / 2, height / 2, 100);

  clockSim.tick();
  clockSim.display(20, 30);

  if (clockSim.isRinging) {
    fill("red");
    textSize(24);
    text("🚨 Alarm Triggered", 100, height - 40);
  }

  if (alarmText) {
    fill("lime");
    textSize(16);
    text(alarmText, 100, height - 20);
  }
}

function keyPressed() {
  if (key === 'S' || key === 's') {
    clockSim.stopAlarm();
    alarmText = "Alarm Snoozed";
  }
}

function drawAnalogClock(cx, cy, r) {
  let hr = hour() % 12;
  let mn = minute();
  let sc = second();

  let angleS = map(sc, 0, 60, 0, TWO_PI);
  let angleM = map(mn, 0, 60, 0, TWO_PI);
  let angleH = map(hr, 0, 12, 0, TWO_PI);

  push();
  translate(cx, cy);
  stroke(255);
  strokeWeight(4);
  line(0, 0, cos(angleH - HALF_PI) * r * 0.5, sin(angleH - HALF_PI) * r * 0.5);
  strokeWeight(3);
  line(0, 0, cos(angleM - HALF_PI) * r * 0.7, sin(angleM - HALF_PI) * r * 0.7);
  strokeWeight(1);
  line(0, 0, cos(angleS - HALF_PI) * r * 0.9, sin(angleS - HALF_PI) * r * 0.9);

  // Tick marks
  for (let i = 0; i < 12; i++) {
    let angle = radians(i * 30);
    let x1 = cos(angle - HALF_PI) * (r - 10);
    let y1 = sin(angle - HALF_PI) * (r - 10);
    let x2 = cos(angle - HALF_PI) * r;
    let y2 = sin(angle - HALF_PI) * r;
    stroke(255);
    line(x1, y1, x2, y2);
  }

  pop();
}
