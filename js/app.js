let line;

function setup() {
  createCanvas(windowWidth, windowHeight);
  line = new Snake();
}

function draw() {
  background('#ffda00');
  line.draw();
}

function mouseMoved() {
  let currentPoint = createVector(mouseX, mouseY);
  line.push(currentPoint);
}
