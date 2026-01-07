function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(240);
  circle(mouseX, mouseY, 80);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
