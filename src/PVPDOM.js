const game = require("./PVP")
const ships = require("./ships")
import  "./styles.css"
import { homePage } from "."
const body = document.querySelector("body")

export function pvpImplementation() {
    let functions = game();
    const placementPhase = function() {
        body.style.justifyContent = "space-between"
        while(body.firstChild) {
            body.removeChild(body.firstChild)
        }
        let axis = 0;
        let index  = 0
        let turn = 0;
        let selectedCell = []
        let pos = [];
        const grid = document.createElement("div")
        const top = document.createElement("div")
                top.classList.add("header")
                const text = document.createElement("p")
                text.classList.add("step-info-pvp")
                const backBtn = document.createElement("button")
                backBtn.textContent = "Back Home"
                backBtn.classList.add("back-button")
                backBtn.addEventListener("click", () => {
                    body.classList.remove("player-two-body")
                    body.style.justifyContent = "space-evenly"
                    homePage()
                })
                body.appendChild(backBtn)
                top.appendChild(text)
                grid.classList.add("player-one-grid")
                body.appendChild(top)
                body.appendChild(grid)
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j < 10; j++) {
                let cell = document.createElement("div")
                cell.classList.add(`cell-${i}${j}`)
                cell.classList.add(`cell`)
                cell.addEventListener("click",  () =>   {
                    pos[0] = i
                    pos[1] = j
                if(axis == 0) {
                    if(pos[1] + ships().shipInfo()[index].length > 10) {
                        text.textContent = "Not Enough Space"
                    } else {   
                        selectedCell.forEach((item) => {
                            item.classList.remove("selectedCell")
                        })
                        for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                            let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                            cell.classList.add("selectedCell")
                            if(turn == 1) {
                                cell.classList.add("player-two")
                            }
                            selectedCell.push(cell)
                        }
                    }
                } else {
                    console.log(pos[0] + ships().shipInfo()[index].length )
                    if(pos[0] + ships().shipInfo()[index].length > 10) {
                        text.textContent = "Not Enough Space"
                    } else {
                        selectedCell.forEach((item) => {
                            item.classList.remove("selectedCell")
                        })
                        for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                            let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                            cell.classList.add("selectedCell")
                            if(turn == 1) {
                                cell.classList.add("player-two")
                            }
                            selectedCell.push(cell)
                        }
                    }
                }
                })
                grid.appendChild(cell)
            }
        } 
        const buttonDiv = document.createElement("div")
        const button = document.createElement("Button")
        button.classList.add("confirm-btn")
        button.textContent = "Confirm"
        const axisButton = document.createElement("Button")
        axisButton.classList.add("confirm-btn")
        axisButton.textContent = "Change Direction"
        axisButton.addEventListener("click", () => {
            if(selectedCell.length == 0) {
                text.textContent = "Please choose a cell"
            } else {
                if(axis == 1) {
                    if (pos[1] + ships().shipInfo().length - (index + 2) > 10) {
                        text.textContent = "Not enough space to rotate"
                        return null;
                    } else {
                        selectedCell.forEach((item) => {
                            item.classList.remove("selectedCell")
                        })
                        for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                            let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                            cell.classList.add("selectedCell")
                            if(turn == 1) {
                                cell.classList.add("player-two")
                            }
                            selectedCell.push(cell)
                        }

                    }
                } else {
                    if (pos[0] + ships().shipInfo().length - (index + 2) > 10) {
                        text.textContent = "Not enough space to rotate"
                        return null;
                    } else {
                        selectedCell.forEach((item) => {
                            item.classList.remove("selectedCell")
                        })
                        for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                            let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                            cell.classList.add("selectedCell")
                            if(turn == 1) {
                                cell.classList.add("player-two")
                            }
                            selectedCell.push(cell)
                        }
                    }
                }
            }
            axis = axis ==  0 ? 1 : 0;
        })
        text.textContent = `${functions.currentPlayer().name} place your ${ships().shipInfo()[index].name}`
        button.addEventListener("click", () => {
            if(selectedCell.length == 0) {
                text.textContent = "Please select a block"
                return null
            }
            let token = functions.playerShips(index,pos[0],pos[1], axis)
            if(token == 0) {
                selectedCell = []
                if(axis == 0) {
                    for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                        let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                        cell.classList.add("shipCell")
                        cell.classList.remove("selectedCell")
                    }
                } else {
                    for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                        let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                        cell.classList.remove("selectedCell")
                        cell.classList.add("shipCell")
                    }
                }
                index++
                text.textContent = `${functions.currentPlayer().name} place your ${ships().shipInfo()[index].name}`
            } else if (token == "complete") {
                gamePhase()
            } else if (token == 1) {
                index = 0;
                turn = 1;
                let cells = document.querySelectorAll(".shipCell")
                cells.forEach((item) => {
                    item.classList.remove("shipCell")
                })
                for(const item of selectedCell) {
                    item.classList.remove("selectedCell")
                }
                text.textContent = `${functions.currentPlayer().name} place your ${ships().shipInfo()[index].name}`
                body.classList.add("player-two-body")
                text.classList.add("player-two-step")
                grid.classList.toggle("player-one-grid")
                grid.classList.toggle("player-two-grid")
                button.classList.toggle("player-two-confirm-btn")
                axisButton.classList.toggle("player-two-confirm-btn")
                backBtn.classList.toggle("player-two-confirm-btn")
            } else {
                text.textContent = token
            }
        })
        buttonDiv.appendChild(axisButton)
        buttonDiv.appendChild(button)
        body.appendChild(buttonDiv)
        
    }
    const gamePhase = function() {    
        let pos = []  
        let playerOneHits = [[],[],[],[],[],0]
        let playerTwoHits = [[],[],[],[],[],0]
        let selected = ""
        let isLeftGridDisabled = false
        while(body.firstChild) {
            body.removeChild(body.firstChild)
        }
        body.classList.toggle("player-two-body")
        const backBtn = document.createElement("button")
        backBtn.textContent = "Back Home"
        backBtn.classList.add("back-button")
        backBtn.addEventListener("click", () => {
            body.classList.remove("player-two-body")
            body.style.justifyContent = "space-evenly"
            homePage()
        })
        body.appendChild(backBtn)
        const text = document.createElement("p")
        text.classList.add("step-info-pvp")
        body.appendChild(text)
        const content = document.createElement("div")
        content.classList.add("content")
        const playerTwoGrid = document.createElement("div")
        const playerOneGrid = document.createElement("div")
        playerOneGrid.classList.add("player-one-grid")
        playerOneGrid.classList.add("disable-div")
        playerTwoGrid.classList.add("player-two-grid")
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j <10; j++) {
                let cell = document.createElement("div")
                cell.classList.add('player-one-cell')
                cell.classList.add(`player-one-cell-${i}${j}`)
                cell.classList.add('cell') 
                cell.addEventListener("click", (item) =>{
                    pos[0] = i
                    pos[1] = j 
                    if(selected != "") {
                        selected.classList.remove("shipCell")
                    }
                    selected = item.target
                    selected.classList.add("shipCell")
                })
                playerOneGrid.appendChild(cell)
                
            }
        } 
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j <10; j++) {
                let cell = document.createElement("div")
                cell.classList.add('player-two-cell')
                cell.classList.add(`player-two-cell-${i}${j}`)
                cell.classList.add('cell')
                cell.addEventListener("click", (item) =>{
                    pos[0] = i
                    pos[1] = j 
                    if(selected != "") {
                        selected.classList.remove("shipCell")
                    }
                    selected = item.target
                    selected.classList.add("shipCell")
                })
                playerTwoGrid.appendChild(cell)
                
            }
        } 
        content.appendChild(playerTwoGrid)
        content.appendChild(playerOneGrid)
        body.appendChild(content)

        text.textContent = `${functions.currentPlayer().name} turn`
        const btn = document.createElement("button")
        btn.classList.add("confirm-btn")
        btn.textContent = "Attack"
        btn.addEventListener("click", () => {
            if(pos[0] == -1 ) {
                text.textContent = "Please select a cell"
                return
            }
            let token = functions.round(pos[0],pos[1])
            console.log(token)
            if(token[0] == "miss") {
                selected.classList.add("miss")
                body.classList.toggle("player-two-body")
                text.classList.toggle("player-two-step")
                btn.classList.toggle("player-two-confirm-btn")
                backBtn.classList.toggle("player-two-confirm-btn")
                if(isLeftGridDisabled == false) {
                    playerOneGrid.classList.toggle("disable-div")
                    playerTwoGrid.classList.toggle("disable-div")
                    isLeftGridDisabled = true
                } else {
                    playerOneGrid.classList.toggle("disable-div")
                    playerTwoGrid.classList.toggle("disable-div")
                    isLeftGridDisabled = false
                }
                text.textContent =  `${functions.opponent().name} Miss`
            }  else if (token[0] == 'already hit') {
                text.textContent = "Select a different cell"
            } else if (token[0] == "hit"){
                if(functions.currentPlayer().index == 0) {
                    playerOneHits[token[1]].push(document.querySelector(`.player-two-cell-${pos[0]}${pos[1]}`))
                } else {
                    playerTwoHits[token[1]].push(document.querySelector(`.player-one-cell-${pos[0]}${pos[1]}`))
                }
                selected.classList.add("hit")
                text.textContent = `${functions.currentPlayer().name} Hit`
            } else {
                if(functions.currentPlayer().index == 0) {
                    playerOneHits[token[1]].push(document.querySelector(`.player-two-cell-${pos[0]}${pos[1]}`))
                    playerOneHits[token[1]].forEach((item) => {
                        item.classList.remove("hit")
                        item.classList.add("player-two-destroyed")
                    })
                    playerOneHits[5]++
                } else {
                    playerTwoHits[token[1]].push(document.querySelector(`.player-one-cell-${pos[0]}${pos[1]}`))
                    playerTwoHits[token[1]].forEach((item) => {
                        item.classList.remove("hit")
                        item.classList.add("player-one-destroyed")
                    })
                    playerTwoHits[5]++
                }
                if(playerOneHits[5] == 5) {
                    text.textContent = `Player One Won!`
                    btn.disabled = true
                } else if (playerTwoHits[5] == 5) {
                    text.textContent = `Player One Won!`
                    btn.disabled = true
                }

                selected.classList.add("hit")
                text.textContent = functions.currentPlayer().name + " " + token[0] 
            }
            selected.classList.remove("shipCell")
            pos[0] = -1
        })
        body.appendChild(btn)
    }
    return {placementPhase, gamePhase}
}
