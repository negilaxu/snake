class Letter {
  constructor(text, position, rotation) {
    this.text = text;
    this.position = position;
    this.rotation = rotation;
  }
  draw() {
    textSize(64);
    textFont('Inconsolata');
    textAlign(CENTER, CENTER);
    noStroke();
    fill('#111118');
    push();
    translate(this.position.x, this.position.y);
    rotate(this.rotation);
    text(this.text, 0, 0);
    pop();
  }
}
