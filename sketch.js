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
obs2_X +=  obs2_speedX;
obs2_Y += obs2_speedY;
var obs1_X;
var obs1_Y;
var obs1_speedX;
var obs1_speedY;
var obs2_X;
var obs2_Y;
var obs2_speedX;
var obs2_speedY;
function setup() {
  createCanvas(800, 600);
  // Initialize obstacle 1
  obs1_X = random(width);
  obs1_Y = random(height);
  obs1_speedX = random(-3, 3);
  obs1_speedY = random(-3, 3);
  // Initialize obstacle 2
  obs2_X = random(width);
  obs2_Y = random(height);
  obs2_speedX = random(-3, 3);
  obs2_speedY = random(-3, 3);
}
function draw() {
  background(220);
  // Update obstacle 1 position
  obs1_X += obs1_speedX;
  obs1_Y += obs1_speedY;
  // Update obstacle 2 position
  obs2_X += obs2_speedX;
  obs2_Y += obs2_speedY;
  // Draw obstacles
  fill(255, 0, 0);
  circle(obs1_X, obs1_Y, 50);
  circle(obs2_X, obs2_Y, 50);
}
obs2_X +=  obs2_speedX;
obs2_Y += obs2_speedY;
var obs1_X;
var obs1_Y;
var obs1_speedX;
var obs1_speedY;
var obs2_X;
var obs2_Y;
var obs2_speedX;
var obs2_speedY;
function setup() {
  createCanvas(800, 600);
  // Initialize obstacle 1
  obs1_X = random(width);
  obs1_Y = random(height);
  obs1_speedX = random(-3, 3);
  obs1_speedY = random(-3, 3);
  // Initialize obstacle 2
  obs2_X = random(width);
  obs2_Y = random(height);
  obs2_speedX = random(-3, 3);
  obs2_speedY = random(-3, 3);
}
function draw() {
  background(220);
  // Update obstacle 1 position
  obs1_X += obs1_speedX;
  obs1_Y += obs1_speedY;
  // Update obstacle 2 position
  obs2_X += obs2_speedX;
  obs2_Y += obs2_speedY;
  // Draw obstacles
  fill(255, 0, 0);
  circle(obs1_X, obs1_Y, 50);
  circle(obs2_X, obs2_Y, 50);
}
obs2_X +=  obs2_speedX;
obs2_Y += obs2_speedY;
var obs1_X;
var obs1_Y;
var obs1_speedX;
var obs1_speedY;
var obs2_X;
var obs2_Y;
var obs2_speedX;
var obs2_speedY;
function setup() {
  createCanvas(800, 600);
  // Initialize obstacle 1
  obs1_X = random(width);
  obs1_Y = random(height);
  obs1_speedX = random(-3, 3);
  obs1_speedY = random(-3, 3);
  // Initialize obstacle 2
  obs2_X = random(width);
  obs2_Y = random(height);
  obs2_speedX = random(-3, 3);
  obs2_speedY = random(-3, 3);
}
function draw() {
  background(220);
  // Update obstacle 1 position
  obs1_X += obs1_speedX;
  obs1_Y += obs1_speedY;
  // Update obstacle 2 position
  obs2_X += obs2_speedX;
  obs2_Y += obs2_speedY;
  // Draw obstacles
  fill(255, 0, 0);
  circle(obs1_X, obs1_Y, 50);
  circle(obs2_X, obs2_Y, 50);
}
obs2_X +=  obs2_speedX;
obs2_Y += obs2_speedY;
var obs1_X;
var obs1_Y;
var obs1_speedX;
var obs1_speedY;
var obs2_X;
var obs2_Y;
var obs2_speedX;
var obs2_speedY;
function setup() {
  createCanvas(800, 600);
  // Initialize obstacle 1
  obs1_X = random(width);
  obs1_Y = random(height);
  obs1_speedX = random(-3, 3);
  obs1_speedY = random(-3, 3);
  // Initialize obstacle 2
  obs2_X = random(width);
  obs2_Y = random(height);
  obs2_speedX = random(-3, 3);
  obs2_speedY = random(-3, 3);
}
function draw() {
  background(220);
  // Update obstacle 1 position
  obs1_X += obs1_speedX;
  obs1_Y += obs1_speedY;
  // Update obstacle 2 position
  obs2_X += obs2_speedX;
  obs2_Y += obs2_speedY;
  // Draw obstacles
  fill(255, 0, 0);
  circle(obs1_X, obs1_Y, 50);
  circle(obs2_X, obs2_Y, 50);
}
obs2_X +=  obs2_speedX;
obs2_Y += obs2_speedY;
var obs1_X;
var obs1_Y;
var obs1_speedX;
var obs1_speedY;
var obs2_X;
var obs2_Y;
var obs2_speedX;
var obs2_speedY;
function setup() {
  createCanvas(800, 600);
  // Initialize obstacle 1
  obs1_X = random(width);
  obs1_Y = random(height);
  obs1_speedX = random(-3, 3);
  obs1_speedY = random(-3, 3);
  // Initialize obstacle 2
  obs2_X = random(width);
  obs2_Y = random(height);
  obs2_speedX = random(-3, 3);
  obs2_speedY = random(-3, 3);
}
function draw() {
  background(220);
  // Update obstacle 1 position
  obs1_X += obs1_speedX;
  obs1_Y += obs1_speedY;
  // Update obstacle 2 position
  obs2_X += obs2_speedX;
  obs2_Y += obs2_speedY;
  // Draw obstacles
  fill(255, 0, 0);
  circle(obs1_X, obs1_Y, 50);
  circle(obs2_X, obs2_Y, 50);
}
var x = 50;
var y = 50;
var diameter = 25;
var mousex = 0;
var mousey = 0;

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(0);
  fill(24, 200, 29);
  circle(x, y, diameter);

  if (x >= 300) {
    x = 50;
  }

  if (keyIsDown(83)) {
    y += 10;
  } else if (keyIsDown(87)) {
    y -= 10;
  }

  if (y >= 300) {
    y = 50;
  }

  if (diameter < 200) {
    diameter += 2;
  } else if (diameter >= 200) {
    diameter = 25;
  }
  ellipse(mousex, mousey, 15, 50);
}

function keyPressed() {
  if (key == "d") {
    x += 10;
  } else if (key == "a") {
    x -= 10;
  }
}

// change it so that you use mouseClicked and mousePressed
function mouseMoved() {
  mousex = mouseX;
  mousey = mouseY;
}
var redColor = 123;
var greenColor = 39;
var blueColor = 21;

var x = 100;
var y = 200;
var diameter = 50;
// how can you slow the movement down?
var movement = 13;
// this function is called only once
function setup() {
  createCanvas(800, 600);
}
/* this function is called continuously
    while the sketch is open in the browser
*/
function draw() {
  background(redColor, greenColor, blueColor);
  fill(255);
  circle(x, y, diameter);
  fill(redColor, greenColor, blueColor);
  circle(x, y, 25);
  // what happens if you change these values?
  if (x >= 800 || x <= 0) {
    movement *= -1;
  }
  // print out the x in the console so you see what is happening
  x += movement;
}
