class Snake {
  constructor() {
    this.points = [];
    this.maxLength = this.maxLength;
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
      vertex(point.x, point.y);
    });
    endShape();
  }
}
