const game = require("./PVP")
const ships = require("./ships")
import  "./styles.css"
const body = document.querySelector("body")

function implementation() {
    let functions = game();
    const placementPhase = function() {
        let axis = 0;
        let index  = 0
        let selectedCell = []
        let pos = [];
        const grid = document.createElement("div")
        const text = document.createElement("p")
        text.classList.add("step-info")
        body.appendChild(text)
        grid.classList.add("grid")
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
                    if(pos[1] + ships().shipInfo().length - (index + 2) > 10) {
                        text.textContent = "Not Enough Space"
                    } else {   
                        selectedCell.forEach((item) => {
                            item.classList.remove("selectedCell")
                        })
                        for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                            let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                            cell.classList.add("selectedCell")
                            selectedCell.push(cell)
                        }
                    }
                } else {
                    if(pos[0] + ships().shipInfo().length - (index + 2) > 10) {
                        text.textContent = "Not Enough Space"
                    } else {
                        selectedCell.forEach((item) => {
                            item.classList.remove("selectedCell")
                        })
                        for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                            let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                            cell.classList.add("selectedCell")
                            selectedCell.push(cell)
                        }
                    }
                }
                })
                grid.appendChild(cell)
            }
        } 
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
                            selectedCell.push(cell)
                        }
                    }
                }
            }
            axis = axis ==  0 ? 1 : 0;
        })
        text.textContent = `Place Your ${ships().shipInfo()[index].name} (${ships().shipInfo()[index].length} spaces)`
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
                        cell.classList.remove("selectedCells")
                        cell.classList.add("shipCell")
                    }
                }
                index++
                text.textContent = `Place Your ${ships().shipInfo()[index].name} (${ships().shipInfo()[index].length} spaces)`
            } else if (token == "complete") {
                gamePhase()
            } else if (token == 1) {
                index = 0;
                let cells = document.querySelectorAll(".shipCell")
                cells.forEach((item) => {
                    item.classList.remove("shipCell")
                })
                for(const item of selectedCell) {
                    item.classList.remove("selectedCell")
                }
                console.log(selectedCell)
            } else {
                text.textContent = token
            }
            axis = 0
        })
        body.appendChild(axisButton)
        body.appendChild(button)
        
    }
    const gamePhase = function() {    
        let pos = []  
        let selected = ""
        let isLeftGridDisabled = false
        while(body.firstChild) {
            body.removeChild(body.firstChild)
        }
        const text = document.createElement("p")
        body.appendChild(text)
        const content = document.createElement("div")
        content.classList.add("content")
        const playerTwoGrid = document.createElement("div")
        playerTwoGrid.classList.add("grid")
        const playerOneGrid = document.createElement("div")
        playerOneGrid.classList.add("playerOneGrid")
        playerOneGrid.classList.add("grid")
        playerOneGrid.classList.add("disable-div")
        playerTwoGrid.classList.add("playerTwoGrid")
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j <10; j++) {
                let cell = document.createElement("div")
                cell.classList.add('player-two-cell')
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
                cell.classList.add('player-one-cell')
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
            // let token = functions.round(pos[0],pos[1])
            // if(token[0] == "already hit") {
            //     text.textContent = "Select a different cell"
            // } else {
            //     if(token[0] == "miss") {
            //         selected.classList.add("miss")
            //     } else if (token[0] == "hit") {
            //         selected.classList.add("hit")
            //         text.innerHTML = `Player ${token[0]}`
            //         return null;
            //     }else if(token[0] == 'won') {
            //         text.textContent = "Player Won"
            //         btn.disabled = true
            //         return null
            //     } else {
            //         selected.classList.add("hit")
            //         text.textContent = `Computer's ${token[0]}`
            //         return null;
            //     }
            //     btn.disabled = true;
            //     text.innerHTML = `Player ${token[0]}`
            //     text.innerHTML += "<br>Computer's turn"
            //     token[1].forEach(function(item) {
            //         setTimeout(function() {
            //             text.innerHTML += `<br>Computer ${item[2]}`
            //             const comChoice = `${item[0]}${item[1]}`
            //             const comCell = document.querySelector(`.cell-${comChoice}`)
            //             if(item[2] == "miss") {
            //                 comCell.classList.add("miss")
            //             } else if(item[2] == "hit") {
            //                 comCell.classList.add("hit")
            //             }else if(item[2] == "won") {
            //                 text.textContent = "Computer Won"
            //                 btn.disabled = true
            //                 return null
            //             }  else {
            //                 text.textContent = `Player's ${item[2]}`
            //                 comCell.classList.add("hit")
            //             }
            //             btn.disabled = false;
            //         },3000)
            //     })
            // }
            if(isLeftGridDisabled == false) {
                playerOneGrid.classList.toggle("disable-div")
                playerTwoGrid.classList.toggle("disable-div")
                isLeftGridDisabled = true
            } else {
                playerOneGrid.classList.toggle("disable-div")
                playerTwoGrid.classList.toggle("disable-div")
                isLeftGridDisabled = false
            }
        })
        body.appendChild(btn)
    }
    return {placementPhase, gamePhase}
}

let start = implementation()
start.gamePhase()