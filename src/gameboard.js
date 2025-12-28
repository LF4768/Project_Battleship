const shipFunction = require("./ships");

function gameboard() {
    let board = [];
    let ships = shipFunction();
    for (let i = 0; i < 10; i++) {
        let arr = [];
        for (let j = 0; j < 10; j++) {
            arr.push(5);
        }
        board.push(arr);
    }

    const boardInfo = function () {
        return board;
    };
     
    const attackCood =  function(x,y) {
        if(x >= 10 || y >= 10) {
            return board;   
        } else {
            if (board[x][y] == null) {
                return "already hit"
            } else if (board[x][y] == 5) {
                board[x][y] = null;
                return board;
            } else {
                ships.hit(board[x][y]);
                board[x][y] = null;
                return ships.shipInfo();
            }
        }
    }
     
    const placeShip = function(index,pos1,pos2) {
        if(pos1 >= 10  || pos2 >= 10) {
            return "invalid position"
        } else if (index > 4 || index <  0) {
            return "invalid index"
        } else  {
            if(pos2 + ships.reqShip(index).length > 10) {
                return "cannot be placed here"
            } else {
                for(let i = 0; i < ships.reqShip(index).length; i++) {
                    if (board[pos1][pos2 +  i]  != 5) { 
                        return "ship already placed here"
                    }
                }

                for(let i = 0; i < ships.reqShip(index).length; i++) {
                    board[pos1][pos2 +  i]  = index 
                }
                ships.reqShip(index).isPlaced = true;
                ships.shipInfo()[5]++     
            }
            return "placed"
        }
    }

    return { boardInfo, attackCood, placeShip };
}

  
let start = gameboard();
start.placeShip(0,0,0)
console.log(start.boardInfo())
console.log(start.attackCood(0,0))

module.exports = gameboard;

