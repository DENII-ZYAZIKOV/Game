class Game {
  constructor() {
    this.field = $(".field");
    this.map = null;
    this.player = null;
    this.enemies = [];
    this.items = {
      swords: [],
      potions: [],
    };

    this.tileSize = 50; 
  }

  init() {
   
    this.map = new GameMap(40, 24);
    this.map.generate();

    
    let emptyTiles = this.map.getEmptyTiles();

   
    const placeAtRandomTile = () => {
      const randomIndex = getRandom(0, emptyTiles.length - 1);
      const tile = emptyTiles[randomIndex];
      emptyTiles.splice(randomIndex, 1); 
      return tile;
    };

    
    const playerPos = placeAtRandomTile();
    this.player = new Player(playerPos.x, playerPos.y);

    for (let i = 0; i < 10; i++) {
      const pos = placeAtRandomTile();
      this.enemies.push(new Enemy(pos.x, pos.y));
    }

    for (let i = 0; i < 2; i++) {
      const pos = placeAtRandomTile();
      this.items.swords.push({ x: pos.x, y: pos.y, type: "tileSW" });
    }

    for (let i = 0; i < 10; i++) {
      const pos = placeAtRandomTile();
      this.items.potions.push({ x: pos.x, y: pos.y, type: "tileHP" });
    }

   
    this.drawField();
    this.setupInput();
  }


  drawField() {
    this.field.empty(); 

   
    for (let y = 0; y < this.map.height; y++) {
      for (let x = 0; x < this.map.width; x++) {
        const tileType = this.map.tiles[y][x];
        let tileClass = tileType === "W" ? "tileW" : "";
        this.field.append(
          `<div class="tile ${tileClass}" style="left: ${
            x * this.tileSize
          }px; top: ${y * this.tileSize}px;"></div>`
        );
      }
    }

    
    this.items.swords.forEach((item) => this._drawItem(item));
    this.items.potions.forEach((item) => this._drawItem(item));

   
    this.enemies.forEach((enemy) => this._drawEntity(enemy));

   
    this._drawEntity(this.player);
  }

  _drawEntity(entity) {
    if (entity.hp > 0) {
     
      const healthPercentage = (entity.hp / entity.maxHp) * 100;
      const entityDiv = $(`
                <div class="tile ${entity.tileClass}" style="left: ${
        entity.x * this.tileSize
      }px; top: ${entity.y * this.tileSize}px;">
                    <div class="health" style="width: ${healthPercentage}%;"></div>
                </div>
            `);
      this.field.append(entityDiv);
    }
  }

  _drawItem(item) {
    const itemDiv = $(`
      <div class="tile ${item.type}" style="left: ${
        item.x * this.tileSize
      }px; top: ${item.y * this.tileSize}px;"></div>
    `);
    this.field.append(itemDiv);
  }

 
 setupInput() {
    $(document).on("keydown", (e) => {
        let moved = false;
        let newX = this.player.x;
        let newY = this.player.y;

        switch (e.code) {
            case "KeyW":
                newY--;
                moved = true;
                break;
            case "KeyS":
                newY++;
                moved = true;
                break;
            case "KeyA":
                newX--;
                moved = true;
                break;
            case "KeyD":
                newX++;
                moved = true;
                break;
            case "Space":
                this.playerAttack();
                this.nextTurn();
                break; 
        }

      if (moved && this.isValidMove(newX, newY)) {
        
        this.player.x = (newX + this.map.width) % this.map.width;
        this.player.y = (newY + this.map.height) % this.map.height;
        this.checkItems(); 
        this.nextTurn();
      }
    });
  }

  isValidMove(x, y) {
    
    x = (x + this.map.width) % this.map.width;
    y = (y + this.map.height) % this.map.height;

   
    if (this.map.tiles[y][x] === "W") {
      return false;
    }
    
    if (this.enemies.some((e) => e.x === x && e.y === y && e.hp > 0)) {
      return false;
    }
    return true;
  }

 
  nextTurn() {
    this.enemies.forEach((enemy) => {
      if (enemy.hp > 0) {
        this.enemyTurn(enemy);
      }
    });

   
    this.enemies = this.enemies.filter((e) => e.hp > 0);

   
    if (this.enemies.length === 0) {
      alert("Вы победили! Все враги мертвы!");
      this.init(); 
      return;
    }
    if (this.player.hp <= 0) {
      alert("Вы проиграли, лошара! Игрок сдох!");
      this.init(); 
      return;
    }

    this.drawField(); 
  }

  playerAttack() {
    const adjacentCoords = [
      { x: this.player.x, y: this.player.y - 1 }, 
      { x: this.player.x, y: this.player.y + 1 }, 
      { x: this.player.x - 1, y: this.player.y }, 
      { x: this.player.x + 1, y: this.player.y },
      { x: this.player.x - 1, y: this.player.y - 1 }, 
      { x: this.player.x + 1, y: this.player.y - 1 }, 
      { x: this.player.x - 1, y: this.player.y + 1 }, 
      { x: this.player.x + 1, y: this.player.y + 1 }, 
    ].map(coord => ({
      x: (coord.x + this.map.width) % this.map.width,
      y: (coord.y + this.map.height) % this.map.height
    }));

    this.enemies.forEach((enemy) => {
      if (
        adjacentCoords.some(
          (coord) => coord.x === enemy.x && coord.y === enemy.y
        )
      ) {
        enemy.takeDamage(this.player.attack);
      }
    });
  }

  enemyTurn(enemy) {
   
    let dx = Math.abs(this.player.x - enemy.x);
    let dy = Math.abs(this.player.y - enemy.y);
    dx = Math.min(dx, this.map.width - dx);
    dy = Math.min(dy, this.map.height - dy);

  
    if (dx <= 1 && dy <= 1) {
      this.player.takeDamage(enemy.attack);
      return;
    }

   
    let newX = enemy.x;
    let newY = enemy.y;
    const move = getRandom(0, 3);
    if (move === 0) newX++;
    if (move === 1) newX--;
    if (move === 2) newY++;
    if (move === 3) newY--;

    if (
      this.isValidMove(newX, newY) &&
      !(newX === this.player.x && newY === this.player.y)
    ) {
     
      enemy.x = (newX + this.map.width) % this.map.width;
      enemy.y = (newY + this.map.height) % this.map.height;
    }
  }

  checkItems() {
    
    const potionIndex = this.items.potions.findIndex(
      (p) => p.x === this.player.x && p.y === this.player.y
    );
    if (potionIndex !== -1) {
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + 20); 
      this.items.potions.splice(potionIndex, 1);
    }

   
    const swordIndex = this.items.swords.findIndex(
      (s) => s.x === this.player.x && s.y === this.player.y
    );
    if (swordIndex !== -1) {
      this.player.attack += 5; 
      this.items.swords.splice(swordIndex, 1);
    }
  }
}