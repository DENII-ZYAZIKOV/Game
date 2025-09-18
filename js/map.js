class GameMap {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.tiles = []; 
        
       
        this.TILE_TYPES = {
            WALL: 'W',
            FLOOR: ' '
        };
    }

   
    fillWithWalls() {
        for (let y = 0; y < this.height; y++) {
            this.tiles[y] = [];
            for (let x = 0; x < this.width; x++) {
                this.tiles[y][x] = this.TILE_TYPES.WALL;
            }
        }
    }

   
    createRoom(x, y, width, height) {
        for (let j = y; j < y + height; j++) {
            for (let i = x; i < x + width; i++) {
                
                if (i >= 0 && i < this.width && j >= 0 && j < this.height) {
                    this.tiles[j][i] = this.TILE_TYPES.FLOOR;
                }
            }
        }
    }
    
    

    generate() {
        this.fillWithWalls();

        
        const roomCount = getRandom(5, 10);
        for (let i = 0; i < roomCount; i++) {
            const roomWidth = getRandom(3, 8);
            const roomHeight = getRandom(3, 8);
            const roomX = getRandom(1, this.width - roomWidth - 1);
            const roomY = getRandom(1, this.height - roomHeight - 1);
            this.createRoom(roomX, roomY, roomWidth, roomHeight);
        }

       
        const verticalCorridors = getRandom(3, 5);
        for (let i = 0; i < verticalCorridors; i++) {
            const x = getRandom(1, this.width - 2);
            for (let y = 0; y < this.height; y++) {
                this.tiles[y][x] = this.TILE_TYPES.FLOOR;
            }
        }
        
        const horizontalCorridors = getRandom(3, 5);
        for (let i = 0; i < horizontalCorridors; i++) {
            const y = getRandom(1, this.height - 2);
            for (let x = 0; x < this.width; x++) {
                this.tiles[y][x] = this.TILE_TYPES.FLOOR;
            }
        }
    }
    
    
    getEmptyTiles() {
        const emptyTiles = [];
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                if (this.tiles[y][x] === this.TILE_TYPES.FLOOR) {
                    emptyTiles.push({ x, y });
                }
            }
        }
        return emptyTiles;
    }
}