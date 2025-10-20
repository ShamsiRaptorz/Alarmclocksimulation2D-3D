class ClockSimulation {
  constructor(timeLeft = 10, sound = null) {
    this.timeLeft = timeLeft;
    this.isRinging = false;
    this.lastTick = 0;
    this.sound = sound;
  }

  tick() {
    if (!this.isRinging && millis() - this.lastTick >= 1000) {
      this.timeLeft--;
      this.lastTick = millis();
      if (this.timeLeft <= 0) {
        this.isRinging = true;
        if (this.sound && !this.sound.isPlaying()) {
          this.sound.play();
        }
      }
    }
  }

  stopAlarm() {
    this.isRinging = false;
    if (this.sound && this.sound.isPlaying()) {
      this.sound.stop();
    }
  }

  display(x, y) {
    fill(255);
    textSize(20);
    text("Countdown: " + this.timeLeft + " sec", x, y);
  }
}
