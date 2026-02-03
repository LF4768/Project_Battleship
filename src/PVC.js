const board = require("./gameboard")
const ships = require("./ships")


function controller() {
    let playerBoard = board();
    let cpuBoard = board();
    console.log("Player place your ships")
    let token = -1
    const playerShips = function(index,pos1,pos2) {
        token = playerBoard.placeShip(index,pos1,pos2);
        console.log(token)
        console.log(playerBoard.boardInfo())
        return token;
    }
    const  computerShips = function() {
        let token =  -1
        for(let i = 0; i <  5 ; i++) {
            token = cpuBoard.placeShip(i,Math.floor(Math.random() * 10),Math.floor(Math.random() * 10))
            while(token != 0) {
                token = cpuBoard.placeShip(i,Math.floor(Math.random() * 10),Math.floor(Math.random() * 10))
            }
        } 
        console.log(cpuBoard.boardInfo())   
    }

    console.log("Player's turn")

    const playerAttack  =  function(pos1,pos2) {
        token = cpuBoard.attackCood(pos1,pos2);
        return  token
    }
    
    const cpuAttack = function() {
        let pos1 =  Math.floor(Math.random()*10)
        let pos2 =  Math.floor(Math.random()*10)
        let token = playerBoard.attackCood(pos1,pos2)
        return [pos1,pos2,token]
    }

    const round = function(pos1,pos2) {
        let playerToken = playerAttack(pos1,pos2)
        if(playerToken == "hit") {
            return [playerToken,null,null]
        }
        let cpuToken = cpuAttack();
        let cpuMoves = [];
        while(cpuToken[2] == "already hit") {
            cpuToken = cpuAttack()
        } 
        cpuMoves.push(cpuToken)
        while(cpuToken[2] == "hit") {
            cpuToken = cpuAttack();
            while(cpuToken[2] == "already hit") {
                cpuToken = cpuAttack()
            } 
            cpuMoves.push(cpuToken)
        }
        console.log(playerBoard.boardInfo())
        console.log(cpuBoard.boardInfo())
        if(playerToken ==  1) {
            console.log("Player Wins")
        } else if (cpuToken == 1) {
            console.log("Cpu Wins")
        }
        return [playerToken,cpuMoves]
    }

    return {playerShips,computerShips,round}


}

module.exports = controller;