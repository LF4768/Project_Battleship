const board = require("./gameboard")

function controller() {
    let players = [
        {
            name: "player one",
            board: board()
        },
        {
            name: "player two",
            board: board()
        }
    ]

    let currentTurn = players[0] 

    const playerChange = function() {
        currentTurn = currentTurn == players[0] ? players[1] : players[0]
    }

    const currentPlayer = function() {
        return currentTurn
    }

    const opponent = function() {
        if(currentTurn == players[0]) {
            return players[1]
        } else {
            return players[0]
        }
    }

    let token = -1
    const playerShips = function(index,pos1,pos2, axis) {
        token = currentTurn.board.placeShip(index,pos1,pos2, axis);
        if(token == 1) {
            playerChange()
        }
        return token;
    }


    const playerAttack  =  function(pos1,pos2) {
        token = opponent().board.attackCood(pos1,pos2);
        return  token
    }
    
        const round = function(pos1,pos2) {
            let currentToken = playerAttack(pos1,pos2)
            if(currentToken == "miss") {
                playerChange()
            }


    /**     let playerToken = playerAttack(pos1,pos2)
        if(playerToken == "hit") {
            return [playerToken,null,null]
        }
        let cpuToken = cpuAttack();
        let cpuMoves = [];
        cpuMoves.push(cpuToken)
        while(cpuToken[2] != "miss") {
            cpuToken = cpuAttack();
            while(cpuToken[2] == "already hit") {
                cpuToken = cpuAttack()
            } 
            cpuMoves.push(cpuToken)
        }
        return [playerToken,cpuMoves] **/
    }



    return {playerChange, playerShips, currentPlayer, playerAttack, players}
}

start = controller()
console.log(start.playerShips(0,0,0,0))
console.log(start.playerShips(1,1,0,0))
console.log(start.playerShips(2,2,0,0))
console.log(start.playerShips(3,3,0,0))
console.log(start.currentPlayer().board.boardInfo())
console.log(start.playerShips(4,4,0,0))
console.log(start.playerAttack(0,0))
console.log(start.players[0].board.boardInfo())
