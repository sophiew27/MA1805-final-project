let stage = 1; 
let images = [];

function preload() {
  images[0] = loadImage('cam1.jpeg');
  images[1] = loadImage('webcam.jpeg');
  images[2] = loadImage("cam2.jpeg");
  images[3] = loadImage("ring.jpeg");
  images[4] = loadImage("cam3.jpeg");
  images[5] = loadImage("phone.jpeg");
}


// Simple p5.js sketch: eye with a pupil that follows the mouse
function setup() {
  createCanvas(800, 600);
  noStroke();
}

function draw() {
  background(220);
  image(images[stage], 0, 0, width, height);

  if(stage===0){
    drawEye(368, 260, 60);
  }else if(stage===1){
    drawEye(400, 160, 30);
  }else if(stage===2){
   drawEye(344, 240, 80);
  }else if(stage===3){
    drawEye(400, 200, 70);
  }else if(stage===4){
   drawEye(440, 360, 50);
  }else if(stage===5){
    drawEye(330, 195, 50);
    drawEye(330, 225, 50)
  }

}

function mouseClicked(){
  stage++;
  if(stage>=images.length){
    stage = 0;
  }
}


/**
 * drawEye(x, y, size)
 * x, y: center of the eye
 * size: diameter of the outer eye (white area)
 */
function drawEye(x, y, size) {
  push();
  translate(x, y);

  // Eye proportions
  const eyeRadius = size/2;
  const irisRadius = eyeRadius/4;       // BLue
  const pupilRadius = irisRadius * 0.45;// black

  // White of the eye
  fill(255);
  circle(0, 0, size/2); // slightly oval for a natural look

  // Compute vector from eye center to mouse
  const dx = mouseX - x;
  const dy = mouseY - y;
  const angle = Math.atan2(dy, dx);

  // Limit how far the pupil can move from center (so it stays inside the iris)
  const maxOffset = irisRadius-pupilRadius; // small padding
  const dist = Math.min(maxOffset, Math.hypot(dx, dy));

  // pupil/iris position
  const px = Math.cos(angle) * dist;
  const py = Math.sin(angle) * dist;

  // Iris
  fill(40, 120, 200); // blue-ish iris
  ellipse(px, py, irisRadius * 2, irisRadius * 2);

  // Pupil
  fill(10);
  ellipse(px, py, pupilRadius * 2, pupilRadius * 2);

  // Specular highlight on pupil to give depth
  fill(255, 200);
  ellipse(px - pupilRadius * 0.35, py - pupilRadius * 0.35, pupilRadius * 0.6, pupilRadius * 0.6);

  pop();
}