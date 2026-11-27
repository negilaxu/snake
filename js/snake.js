class Snake {
  constructor(maxLength) {
    this.points = [];
    this.maxLength = maxLength;
    this.time = 0;
  }

  push(point) {
    this.points.push(point);
    this.points = this.points.slice(-1 * this.maxLength);
  }

  draw() {
    noFill();
    strokeWeight(4);
    stroke('#fff');
    beginShape();
    this.points.forEach(point => {
      let n = noise(point.x, point.y, this.time) * 50 - 25;
      vertex(point.x + n, point.y + n);
    });
    endShape();

    this.time = this.time + 0.01;
  }
}
