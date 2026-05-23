let cols, rows;
let scl = 20;
let w = 600;
let h = 600;
let terrain = [];
let flying = 0

function setup() {
  createCanvas(500, 500, WEBGL);

  cols = 2 * w / scl;
  rows = 2 * h / scl;

  for (let y = 0; y < rows; y++) {
    terrain[y] = [];
    for (let x = 0; x < cols; x++) {
      terrain[y][x] = 0;
    }
  }
}

function draw() {
  flying -= 0.1;
  background(0);
  stroke(255);
  noFill();
  frameRate(60);
  rotateX(PI / 3);
  translate(-width * 2 / 2, -height * 3 / 2);


  let yoff = flying;
  for (let y = 0; y < rows; y++) {
    let xoff = 0;
    for (let x = 0; x < cols; x++) {
      terrain[y][x] = map(noise(xoff, yoff, frameCount * 0.04), 0, 1, -100, 100);
      xoff += 0.2;
    }
    yoff += 0.2;
  }

  for (let y = 0; y < rows - 1; y++) {
    beginShape(TRIANGLE_STRIP);
    for (let x = 0; x < cols; x++) {
      vertex(x * scl, y * scl, terrain[y][x]);
      vertex(x * scl, (y + 1) * scl, terrain[y + 1][x]);
    }
    endShape();
  }
}
