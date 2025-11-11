var x = 50;
var y = 50;
var diameter = 25;
function setup() {
  createCanvas(800, 600);
}
function draw() {
  background(0);
  fill(24, 200, 29);
  circle(x, y, diameter);
  // change the x, y and diameter
  x += 10;
  y += 3;
  diameter += 8;
}
var character_Y;
var character_X;
circle(character_X, character_Y, 100);
var w = 87; 
var s = 83;
var a = 65;
var d = 68;
character_speedX;
character_speedY;
function setup() {
  createCanvas(800, 600);
  character_X = width / 2;
  character_Y = height / 2;
  character_speedX = 0;
  character_speedY = 0;
}
function draw() {
  background(220);
  // Update character position
  character_X += character_speedX;
  character_Y += character_speedY;
  // Draw character
  fill(0, 0, 255);
  circle(character_X, character_Y, 100);
}
function keyPressed() {
  if (keyCode === w) {
    character_speedY = -5;
  } else if (keyCode === s) {
    character_speedY = 5;
  } else if (keyCode === a) {
    character_speedX = -5;
  } else if (keyCode === d) {
    character_speedX = 5;
  }
}
function keyReleased() {
  if (keyCode === w || keyCode === s) {
    character_speedY = 0;
  } else if (keyCode === a || keyCode === d) {
    character_speedX = 0;
  }
}
circle(obs1_X, obs1_Y, 50);
circle(obs2_X, obs2_Y, 50);
obs1_X +=  obs1_speedX;
obs1_Y += obs1_speedY;
