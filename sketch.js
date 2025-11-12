let speed, angle, aSpeed, r,g,b,d;
let waveBall1, waveBall2;
let posX, posY;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  angle = 0;
  aSpeed = 5;
 
  posX = random(width);
  posY = random(height);

  // Create our objects -- needs to be the name of our class 

  waveBall1 = new doubleBall(posX, posY); 
  waveBall2 = new doubleBall(width/2, height/2);

}

function draw() {
  background(90,105,157, 10);

  // sine function mapping
  d = sinMap(10,50);
  r = sinMap(20,255);
  g = sinMap(100,150);
  b = sinMap(50,50);

  // First object - doubleBall1
  waveBall1.display(r,g,b,d);
  waveBall1.update(4);
  waveBall1.keepInCanvas();

  // sine function mapping
  d = sinMap(10,80);
  r = sinMap(200,255);
  g = sinMap(20,150);
  b = sinMap(100,150);

  angle += aSpeed;

  // Second object - doubleBall2
  waveBall2.display(r,g,b,d);
  waveBall2.update(4);
  waveBall2.keepInCanvas();
}

// my functions
function sinMap(start2, stop2) {

  let myMap;

  myMap = map(sin(angle), -1, 1, start2, stop2);

  return myMap;
}
