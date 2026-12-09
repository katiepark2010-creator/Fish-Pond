class Fish {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      
      this.size = 15;
      this.speed = 5;
      this.hue = 10;
      this.fishfood = 100;
      
      this.xvel = 0;
      this.yvel = 0;

      this.swimTiming = floor(random(120));
      this.dead = false;
      this.maxFood = 50;
      this.multiplyChance 
      
}
 
reproduce() {
var fish = new Fish(this.x, this.y)
fish.hue =this.hue
fish.size = this.size
fish.speed = this.speed
fish.mutate();
fishArray.push(fish);
}
mutate() {
    if (random(100) < 20) {
        return; //don't mutate
    }
    this.size += random(-4, 4);
    this.speed += random(-1, 1);
    this.hue += random(-5, 5);

    if (this.size < 5) {
        this.size = 5;
    }
    if (this.speed < 3) {
        this.speed = 3;
    }
  if (this.hue > 100) {
      this.hue = 0;
  }
  if (this.hue < 0) {
      this.hue = 100;
  }
  this.maxFood = round(this.size*3+10)
}
drawSelf() {
    //no outline 
    noStroke(); 
  
  //get direction fish is facing 
  var angle = atan2(this.yvel, this.xvel); 

  
   var foodPercent = this.fishfood / this.maxFood;

  fill(100, 0, 50, 50);
  rect(this.x-this.size, this.y-this.size/2-5, this.size*2, 3);

  //foodPercent bar
  fill(10, 100, 100);
  rect(this.x-this.size, this.y-this.size/2-5, foodPercent * this.size*2, 3);  
  
  //transform the fish to face the right direction 
push(); 
  translate(this.x, this.y); 
  rotate(angle); 
  //draw an orange ellipse and triangle to represent the fish 
  fill(this.hue, 100, 100); 
  ellipse(0, 0, this.size * 1.25, this.size); 
  triangle(-this.size/2, 0, -this.size, -this.size/3, -this.size, this.size/3); pop(); //end transformation 

}

move() {
    if (frameCount % 120 == this.swimTiming) {
        this.xvel = random(-5, 5);
        this.yvel = random(-5, 5);

  if (this.fishfood >= this.maxFood*0.7 && random(100) < 2) {
    this.fishfood -= this.maxFood*0.7;
    this.reproduce();
    this.reproduce();
    this.reproduce();
  }
    let cost = ceil((this.size + this.speed)/10);
  this.fishfood -= cost;
  if (this.fishfood <= 0) {
      this.dead = true;
  }
    }

    if (placeFree(this, this.x + this.xvel, this.y)) {
        this.x += this.xvel;
    }
    if (placeFree(this, this.x, this.y + this.yvel)) {
        this.y += this.yvel;
    }

    this.xvel *= 0.95;
    this.yvel *= 0.95;
  }
  eat() {
      plantsArray.forEach((plant) => { 
       if (plant.fishfood <= 0) {return;} 
     if (dist(this.x, this.y, plant.x, plant.y) < this.size + plant.size) {   plant.fishfood--; 
                                                                           this.fishfood++; }
      })
    if (this.fishfood >= this.maxFood) {
      this.fishfood = this.maxFood;
      return;
    }
  }
}

 class Shark extends Fish {
      constructor(x,y){
        super(x,y)
        //change size
        this.size = 100
        this.maxFood = 400
        this.fishfood = 100
      }
    //create a new eat function
      eat() {
     fishArray.forEach((fish) => {
    if(!(fish instanceof Shark)){
    
    if (dist(this.x, this.y, fish.x, fish.y) < this.size + fish.size) {
    if (fish.size *2 <this.maxFood - this.fishfood){
      this.fishfood  += fish.size *2;
      fish.dead = true
      }
    }
  }
})
if(this.fishfood >= this.maxFood) {
  this.fishfood = this.maxFood;
  return;
    }
  }
//maybe change draw function

    //change reproduction
reproduce() {
var shark = new Shark(this.x, this.y)
shark.hue =this.hue
shark.size = this.size
shark.speed = this.speed
shark.mutate();
sharkArray.push(shark);
}     
drawSelf() {
    //no outline 
    noStroke(); 
  
  //get direction fish is facing 
  var angle = atan2(this.yvel, this.xvel); 

  
   var foodPercent = this.fishfood / this.maxFood;

  fill(100, 0, 50, 50);
  rect(this.x-this.size, this.y-this.size/2-5, this.size*2, 3);

  //foodPercent bar
  fill(10, 100, 100);
  rect(this.x-this.size, this.y-this.size/2-5, foodPercent * this.size*2, 3);  
  
  //transform the fish to face the right direction 
push(); 
  translate(this.x, this.y); 
  rotate(angle); 
  //draw an orange ellipse and triangle to represent the fish 
  fill(this.hue, 100, 100); 
  ellipse(0, 0, this.size * 1.25, this.size); 
  triangle(-this.size/2, 0, -this.size, -this.size/3, -this.size, this.size/3); 
//fill(0,100,100) //To show fin red
   arc(-this.size/8, -this.size/3, this.size*0.7, this.size*0.7, 3*PI/2, 2*PI)
  pop();
//triangle(-this.size/4, -this.size/8, -this.size + -0.7, this.size * -1.0, this.size/4 -this.size/4); pop();
  }
}