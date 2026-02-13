const board = require("./gameboard")

function controller() {
    let players = [
        {
            name: "player one",
            board: board(),
            placed: false
        },
        {
            name: "player two",
            board: board(),
            placed: false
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
        token = currentPlayer().board.placeShip(index,pos1,pos2, axis);
        if(token == 1) {
            currentPlayer().placed = true
            playerChange()
        }

        if(players[0].placed == true && players[1].placed == true) {
            return "complete"
        }


        return token;
    }


    const playerAttack  =  function(pos1,pos2) {
        token = currentPlayer().board.attackCood(pos1,pos2);
        return  token
    }
    
        const round = function(pos1,pos2) {
            let currentToken = playerAttack(pos1,pos2)
            if(currentToken == "miss") {
                playerChange()
            } else if (currentToken == "finish") {
                return `${currentPlayer.name} won!`
            }
            return currentToken
    }



    return {playerShips,playerAttack, round,currentPlayer}
}

module.exports = controller;
