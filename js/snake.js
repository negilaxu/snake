class Snake {
  constructor() {
    this.points = [];
  }

  push(point) {
    this.points.push(point);
    this.points = this.points.slice(-50);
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
