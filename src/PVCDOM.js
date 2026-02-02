const game = require("./PVC")
const ships = require("./ships")
import  "./styles.css"
const body = document.querySelector("body")

function implementation() {
    let functions = game();
    const placementPhase = function() {
        let index  = 0
        let pos = [];
        const grid = document.createElement("div")
        grid.classList.add("grid")
        body.appendChild(grid)
        console.log("Place " + ships().shipInfo()[index].name + ": ")
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j <10; j++) {
                let cell = document.createElement("div")
                cell.classList.add("cell")
                cell.addEventListener("click",  () =>   {
                    pos[0] = i
                    pos[1] = j
                })
                grid.appendChild(cell)
            }
        } 
        const button = document.createElement("Button")
        button.classList.add("confirm-btn")
        button.textContent = "Confirm"
        button.addEventListener("click", () => {
            let token = functions.playerShips(index,pos[0],pos[1])
            if(token == 0) {
                index++
            } else if (token == 1) {
                functions.computerShips();
                gamePhase()
            }
            console.log("Place " + ships().shipInfo()[index].name + ": ")
        })
        body.appendChild(button)
        
    }
    const gamePhase = function() {    
        let pos = []  
        let selected = ""
        while(body.firstChild) {
            body.removeChild(body.firstChild)
        }
        const content = document.createElement("div")
        content.classList.add("content")
        const playerGrid = document.createElement("div")
        playerGrid.classList.add("grid")
        const comGrid = document.createElement("div")
        comGrid.classList.add("grid")
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j <10; j++) {
                let cell = document.createElement("div")
                cell.classList.add("cell")
                cell.addEventListener("click", (item) =>{
                    pos[0] = i
                    pos[1] = j 
                    selected = item.target
                })
                comGrid.appendChild(cell)
                
            }
        } 
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j <10; j++) {
                let cell = document.createElement("div")
                cell.classList.add('cell')
                cell.classList.add(`cell-${i}${j}`)
                playerGrid.appendChild(cell)
                
            }
        } 
        content.appendChild(comGrid)
        content.appendChild(playerGrid)
        body.appendChild(content)

        const btn = document.createElement("button")
        btn.classList.add("confirm-btn")
        btn.textContent = "Attack"
        btn.addEventListener("click", () => {
            let token = functions.round(pos[0],pos[1])
            if(token[0] == "already hit") {

            } else {
                if(token[0] == "miss") {
                    selected.classList.add("miss")
                } else if (token[0] == "hit") {
                    selected.classList.add("hit")
                }
                let comChoice = `${token[1][0]}${token[1][1]}`
                const comCell = document.querySelector(`.cell-${comChoice}`)
                if(token[1][2] == "miss") {
                    comCell.classList.add("miss")
                } else if(token[1][2] == "hit") {
                    comCell.classList.add("hit")
                } 
            }
        }
        )
        body.appendChild(btn)
    }
    return {placementPhase, gamePhase}
}

let start = implementation()
start.gamePhase()