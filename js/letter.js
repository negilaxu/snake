class Letter {
  constructor(text, position) {
    this.text = text;
    this.position = position;
  }
  draw() {
    textSize(64);
    textFont('Inconsolata');
    textAlign(CENTER, CENTER)
    noStroke();
    fill('#111118');
    text(this.text, this.position.x, this.position.y);
  }
}
