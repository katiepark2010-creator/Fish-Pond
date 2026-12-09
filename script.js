var cWidth = 500;
var cHeight = 500;

var fish;
var fishArray = [];
var plantsArray = [];
var bubblesArray = [];
var createBubble = function() {
  var newBubble = { x: (random(0, 500)), y: 500, size: 60 };
  bubblesArray.push(newBubble)
}
var doBubble = function() {
  for (var b of bubblesArray) {
    fill(80, 15, 100, 1);
    stroke(0,0,50)
  ellipse(b.x, b.y, b.size, b.size)
    b.y -= 20
    b.x += random (-9,9)
  }
}
var maxPlants = 300;
var started = false;
var titleFont;

function preload() {
  titleFont = loadFont("ClimateCrisisFont.ttf")
}


function setup() {
  console.clear();
  createCanvas(cWidth, cHeight);
  colorMode(HSB, 100);

  while (fishArray.length < 10) {
    fish = new Fish(random(cWidth - 100) + 50, random(cHeight - 100) + 50);
    for (var i = 0; i < 20; i++) {

      fish.mutate();
    }
    fishArray.push(fish)
  }

  while (plantsArray.length < 50) {
    plant = new Plant(random(cWidth - 20) + 10, random(cHeight - 20) + 10, 0);
    plantsArray.push(plant);
  }

  fish = new Shark(150, 150)

  fishArray.push(fish);

  console.log(fish);
}

function draw() {
  if (!started) {
    background(65, 70, 70)
    for( i =0; i<2; i++){
    createBubble()
  }
    doBubble()
    fill(0, 100, 100)
    textFont(titleFont)
    textSize(50)
    text('Fish Pond', 80, 200)
    
    textSize(40)
    text('Click to start', 70, 260)
    return;
    
    return;
  }
  background(65, 70, 70)

  fishArray = fishArray.filter(f => f.dead === false);
  plantsArray = plantsArray.filter(p => p.dead === false);


  for (var eachFish of fishArray) {
    eachFish.drawSelf();
    eachFish.move();
    eachFish.eat();
  }

  for (var fishfood of plantsArray) {
    fishfood.update();

  }
}
function placeFree(obj, x, y) {
  if (x - obj.size / 2 < 0) { return false; }
  if (x + obj.size / 2 > cWidth) { return false }
  if (y + obj.size / 2 > cHeight) { return false; }
  if (y - obj.size / 2 < 0) { return false; }

  return true;
}

function mousePressed() {
  if (!started){
    started = true;
  }
  if (mouseButton == LEFT) {
    fish = new Fish(mouseX, mouseY);
    for (var i = 0; i < 20; i++) {

      fish.mutate();
    }
    fishArray.push(fish)
  }
  if (mouseButton == RIGHT) {
    plant = new Plant(mouseX, mouseY);
    plantsArray.push(plant);
  }
}

document.addEventListener("contextmenu", function(e) {
  e.preventDefault();
}, false);