class Entity {
    constructor(x, y, hp, attack, tileClass) {
        this.x = x;
        this.y = y;
        this.hp = hp;
        this.maxHp = hp;
        this.attack = attack;
        this.tileClass = tileClass; 
    }

    
    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp < 0) {
            this.hp = 0;
        }
    }
}

class Player extends Entity {
    constructor(x, y) {
        
        super(x, y, 100, 10, 'tileP');
    }
}

class Enemy extends Entity {
    constructor(x, y) {
        
        super(x, y, 30, 5, 'tileE');
    }
}