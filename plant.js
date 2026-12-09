class Plant  {
    constructor(x, y) {
      this.x = x; 
      this.y = y; 
      this.fishfood = 5;
      this.size = 10;
      this.dead = false;
    }
    drawSelf() {
      fill(30,100,100, 100 * this.fishfood / 5);
      ellipse(this.x, this.y, this.size, this.size);
    }
    grow() {
      if (frameCount % 120 !== 0) { return; }
      if (this.fishfood < 5 && random(4) < 1) {this.fishfood += 1;}
      if(random(0,10) < 1) {
        if(plantsArray.length >= this.maxPlant) {
          return;
}
        var adjX = this.x + round(random(-1,1)) * this.size;
        var adjY = this.y + round(random(-1,1)) * this.size;
        var adjPlant = new Plant(adjX, adjY);
      if (plantsArray.find((otherPlant)=> 
        dist(adjPlant.x, adjPlant.y, otherPlant.x, otherPlant.y) < adjPlant.size ) ) { return; }
                    
        if(placeFree(adjPlant, adjX, adjY)) {plantsArray.push(adjPlant);}

      }
      if(this.dead && random(2) < 100) {
        return true;
      }
    }
    update() {
      this.drawSelf();
      this.grow();
    }
    }
