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
            let index = board[x][y]
            if (board[x][y] == null) {
                return ["already hit",index]
            } else if (board[x][y] == 5) {
                board[x][y] = null;
                return ["miss", index]
            } else {
                let shipName = ships.hit(board[x][y]);
                board[x][y] = null;
                if(ships.shipInfo()[6] == 5) {
                    return ["won", index];  
                }
                if(shipName == 0) {
                    return ["hit", index]
                } else {
                    return [`${shipName} Sunk`, index]
                }
            }
        }
    }
     
    const placeShip = function(index,pos1,pos2, axis) {
        if(axis == 0) {
            if(pos2 + ships.reqShip(index).length > 10) {
                return "Cannot be placed here"
            } else {
                for(let i = 0; i < ships.reqShip(index).length; i++) {
                    if (board[pos1][pos2 +  i]  != 5) { 
                        return "ship already placed here"
                    }
                }

                for(let i = 0; i < ships.reqShip(index).length; i++) {
                    board[pos1][pos2 +  i]  = index 
                }
            }
        } else {
            if(pos1 + ships.reqShip(index).length > 10) {
                return "Cannot Be Placed Here"
            } else {
                for(let i = 0; i < ships.reqShip(index).length; i++) {
                    if (board[pos1 + i][pos2]  != 5) { 
                        return "ship already placed here"
                    }
                }

                for(let i = 0; i < ships.reqShip(index).length; i++) {
                    board[pos1 + i][pos2]  = index 
                }      
            }              
        }
        ships.reqShip(index).isPlaced = true;
        ships.shipInfo()[5]++     
        if(ships.shipInfo()[5]  == 5)  {
            return 1; 
        }
        return 0;
    }

    return { boardInfo, attackCood, placeShip };
}

module.exports = gameboard;

