const game = require("./PVC")
const ships = require("./ships")
import  "./styles.css"
import { homePage } from "."
const body = document.querySelector("body")

export function pvcImplementation() {
    let functions = game();
    const placementPhase = function() {
        while(body.firstChild) {
            body.removeChild(body.firstChild)
        }        
        let axis = 0;
        let index  = 0
        let start = 0
        let prevPos = -1
        let sameShip = false
        let selected = null
        let shipsPlacement = []
        let cells = []
        let pos = [];
        const grid = document.createElement("div")
        const shipGrid = document.createElement("div")
        const top = document.createElement("div")
        const text = document.createElement("p")
        const backBtn = document.createElement("button")
        for(let i = 0 ; i < 5; i++) {
            const item = document.createElement("div")
            item.classList.add(`item-${i}`)
            item.classList.add(`item`)
            item.classList.add("ship-horizontal")
            for(let j = 0; j < ships().shipInfo()[i].length; j++) {
                const part = document.createElement("div")
                part.classList.add("part-horizontal")
                part.setAttribute("draggable", "true")
                part.classList.add(`part-${j}`)
                part.style.removeProperty("border")
                part.addEventListener("dragstart", (e)=> {
                    selected = e.target
                    if(shipsPlacement[i] == undefined) {
                        axis = 0
                    }
                })
                item.style.width = `${ships().shipInfo()[i].length * 5.9}%`
                item.appendChild(part)
            }
            shipGrid.appendChild(item) 
        }
        shipGrid.classList.add("ships")
        top.classList.add("header")
        text.classList.add("step-info")
        backBtn.textContent = "Back"
        backBtn.addEventListener("click", () => {
            homePage()
        })
        top.appendChild(backBtn)
        top.appendChild(text)
        grid.classList.add("grid")
        body.appendChild(top)
        body.appendChild(grid)
        body.appendChild(shipGrid)
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j <10; j++) {
                let cell = document.createElement("div")
                cell.classList.add(`cell-${i}${j}`)
                cell.classList.add(`cell`)
                cell.addEventListener("dragover",(e) => {
                    pos[0] = i
                    pos[1] = j
                    e.preventDefault()
                })     
                cell.addEventListener("drop", (e) => {
                    start = selected.classList.value.split("-")[2]
                    if(axis == 0) {
                        if (e.target.classList.value.split("-")[2] != undefined) {
                            pos[1] = pos[1] + Number(e.target.classList.value.split("-")[2]) - start
                        }else if(pos[1] != prevPos) {
                            pos[1] = pos[1] - Number(start) 
                            prevPos = pos[1]
                        }   else {
                            pos[1] = prevPos
                        }
                        
                        
                        // for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                        //     let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                            
                        //     if(cell == undefined) {
                        //         break
                        //     }
                        //     console.log(pos[1])
                            
                        //     if (cell.classList.contains("shipCell") == true && sameShip == false) {
                        //         text.textContent = "Ship Already Placed Here"
                        //         selected = null
                        //         return
                        //     }
                        // }
                        let flag = 0
                        shipsPlacement.forEach((item)=>{
                            let start = 0
                            if(item.index != selected.parentElement.classList[0].split("-")[1]) {
                                for(const x of item.position) {
                                    for(let i = 0; i < item.position.length; i++){
                                        if(`${pos[0]}${pos[1] + i}` == x.classList[0].split("-")[1]) {
                                            flag = 1
                                            text.textContent = "Ship already Placed"
                                            start = 1
                                        }
                                    }
                                    if(start == 1) {
                                        break
                                    }
                                }
                            }
                        })

                        if(flag == 1) {
                            return
                        }
                        selected.parentElement.style.height = "2%"                      


                        if(pos[1] + ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length <= 10 && pos[1] >= 0) {
                            let req = document.querySelector(`.cell-${pos[0]}${pos[1]}`)
                            req.appendChild(selected.parentElement)
                            cells = []
                            for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                                let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                                cells.push(cell)
                            }
                            selected.parentElement.style.position = "absolute"
                            shipsPlacement[selected.parentElement.classList[0].split("-")[1]] = {position: cells, index : selected.parentElement.classList[0].split("-")[1]}
                        }
                    } else {
                        // for(let i = 0; i <ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                        //     let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                        //     if (cell.classList.contains("shipCell") == true) {
                        //         text.textContent = "Ship Already Placed Here"
                        //         selected = null
                        //         return
                        //     }
                        // }

                        selected.parentElement.style.height = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 3.4}%`
                        selected.parentElement.style.width = "5%"

                        if (e.target.classList.value.split("-")[2] != undefined) {
                            pos[0] = pos[0] + Number(e.target.classList.value.split("-")[2]) - start
                        } else if(pos[0] != prevPos) {
                            pos[0] = pos[0] - Number(start)
                            prevPos = pos[0]
                        }  else {
                            pos[0] = prevPos
                        }

                        let flag = 0
                        shipsPlacement.forEach((item)=>{
                            let start = 0
                            if(item.index != selected.parentElement.classList[0].split("-")[1]) {
                                for(const x of item.position) {
                                    for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++){
                                        if(`${pos[0] + i}${pos[1]}` == x.classList[0].split("-")[1]) {
                                            flag = 1
                                            text.textContent = "Ship already Placed"
                                            start = 1
                                        }
                                        console.log(`${pos[0] + i}${pos[1]}`, x.classList[0].split("-")[1])
                                    }
                                    console.log("----")
                                    if(start == 1) {
                                        break
                                    }
                                }
                            }
                        })

                        if(flag == 1) {
                            return
                        }

                        if(pos[0] + ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length <= 10 && pos[0] >= 0) {
                            let req = document.querySelector(`.cell-${pos[0]}${pos[1]}`)
                            req.appendChild(selected.parentElement)
                            cells = []
                            for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                                let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                                cells.push(cell)
                            }
                            selected.parentElement.style.position = "absolute"
                        }
                        shipsPlacement[selected.parentElement.classList[0].split("-")[1]] = {position: cells, index : selected.parentElement.classList[0].split("-")[1], x: pos[0], y: pos[1], axis: 1}
                    }
                })
                grid.appendChild(cell)
                // cell.addEventListener("click",  () =>   {
                //     pos[0] = i
                //     pos[1] = j
                // if(axis == 0) {
                //     if(pos[1] + ships().shipInfo()[index].length > 10) {
                //         text.textContent = "Not Enough Space"
                //     } else {   
                //         selectedCell.forEach((item) => {
                //             item.classList.remove("selectedCell")
                //         })
                //         for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                //             let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                //             cell.classList.add("selectedCell")
                //             selectedCell.push(cell)
                //         }
                //     }
                // } else {
                //     if(pos[0] + ships().shipInfo()[index].length > 10) {
                //         text.textContent = "Not Enough Space"
                //     } else {
                //         selectedCell.forEach((item) => {
                //             item.classList.remove("selectedCell")
                //         })
                //         for(let i = 0; i < ships().shipInfo()[index].length; i++) {
                //             let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                //             cell.classList.add("selectedCell")
                //             selectedCell.push(cell)
                //         }
                //     }
                // }
                // })
            }
        } 
        const buttonDiv = document.createElement("div")
        buttonDiv.classList.add("button-div")
        const button = document.createElement("Button")
        const axisButton = document.createElement("Button")
        button.classList.add("confirm-btn")
        button.textContent = "Confirm"
        axisButton.classList.add("confirm-btn")
        axisButton.textContent = "Change Direction"
        axisButton.addEventListener("click", () => {
            if(selected == null) {
                text.textContent = "Select a ship"
                return
            }
            if(axis == 0) {
                if(pos[0] + ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length > 10) {
                    text.textContent = "Cannot Rotate"
                    return null
                }
                let flag = 0
                shipsPlacement.forEach((item)=>{
                    let start = 0
                    if(item.index != selected.parentElement.classList[0].split("-")[1]) {
                        for(const x of item.position) {
                            for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++){
                                if(`${pos[0] + i}${pos[1]}` == x.classList[0].split("-")[1]) {
                                    flag = 1
                                    text.textContent = "Ship already Placed"
                                    start = 1
                                }
                                console.log(`${pos[0] + i}${pos[1]}`, x.classList[0].split("-")[1])
                            }
                            console.log("----")
                            if(start == 1) {
                                break
                            }
                        }
                    }
                })

                if(flag == 1) {
                    return
                }

                cells = []
                for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                    let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                    cells.push(cell)
                }
                selected.parentElement.style.height = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 3.4}%`
                selected.parentElement.style.width = "5%"
                selected.parentElement.classList.toggle("ship-horizontal")
                selected.parentElement.classList.toggle("ship-vertical")
            } else {
                if(pos[1] + ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length > 10) {
                    text.textContent = "Cannot Rotate"
                    return null
                }
                let flag = 0
                shipsPlacement.forEach((item)=>{
                    let start = 0
                    if(item.index != selected.parentElement.classList[0].split("-")[1]) {
                        for(const x of item.position) {
                            for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++){
                                if(`${pos[0] + i}${pos[1]}` == x.classList[0].split("-")[1]) {
                                    flag = 1
                                    text.textContent = "Ship already Placed"
                                    start = 1
                                }
                                console.log(`${pos[0] + i}${pos[1]}`, x.classList[0].split("-")[1])
                            }
                            console.log("----")
                            if(start == 1) {
                                break
                            }
                        }
                    }
                })

                if(flag == 1) {
                    return
                }
                cells = []
                for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                    let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                    cells.push(cell)
                }
                selected.parentElement.classList.toggle("ship-horizontal")
                selected.parentElement.classList.toggle("ship-vertical")
                selected.parentElement.style.height = `2%`
                selected.parentElement.style.width = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 5.9}%`
            }
            shipsPlacement[selected.parentElement.classList[0].split("-")[1]] = {position: cells, index : selected.parentElement.classList[0].split("-")[1], x: pos[0], y: pos[1], axis: 1}

            // if(selectedCell.length == 0) {
            //     text.textContent = "Please choose a cell"
            // } else {
            //     if(axis == 1) {
            //         if (pos[1] + ships().shipInfo().length - (index + 2) > 10) {
            //             text.textContent = "Not enough space to rotate"
            //             return null;
            //         } else {
            //             selectedCell.forEach((item) => {
            //                 item.classList.remove("selectedCell")
            //             })
            //             for(let i = 0; i < ships().shipInfo()[index].length; i++) {
            //                 let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
            //                 cell.classList.add("selectedCell")
            //                 selectedCell.push(cell)
            //             }

            //         }
            //     } else {
            //         if (pos[0] + ships().shipInfo().length - (index + 2) > 10) {
            //             text.textContent = "Not enough space to rotate"
            //             return null;
            //         } else {
            //             selectedCell.forEach((item) => {
            //                 item.classList.remove("selectedCell")
            //             })
            //             for(let i = 0; i < ships().shipInfo()[index].length; i++) {
            //                 let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
            //                 cell.classList.add("selectedCell")
            //                 selectedCell.push(cell)
            //             }
            //         }
            //     }
            // }
            axis = axis ==  0 ? 1 : 0;
        })
        text.textContent = `Place Your ${ships().shipInfo()[index].name} (${ships().shipInfo()[index].length} spaces)`
        button.addEventListener("click", () => {
            // if(selectedCell.length == 0) {
            //     text.textContent = "Please select a block"
            //     return null
            // }
            console.log(selected)
            let token = functions.playerShips(index,pos[0],pos[1], axis)
            // if(token == 0) {
            //     selectedCell = []
            //     if(axis == 0) {
            //         for(let i = 0; i < ships().shipInfo()[index].length; i++) {
            //             let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
            //             cell.classList.add("shipCell")
            //             cell.classList.remove("selectedCell")
            //         }
            //     } else {
            //         for(let i = 0; i < ships().shipInfo()[index].length; i++) {
            //             let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
            //             cell.classList.remove("selectedCells")
            //             cell.classList.add("shipCell")
            //         }
            //     }
            //     index++
            //     text.textContent = `Place Your ${ships().shipInfo()[index].name} (${ships().shipInfo()[index].length} spaces)`
            // } else if (token == 1) {
            //     functions.computerShips();
            //     gamePhase()
            // } else {
            //     text.textContent = token
            // }
            axis = 0
        })
        buttonDiv.appendChild(axisButton)
        buttonDiv.appendChild(button)
        body.appendChild(buttonDiv)
        
    }
    const gamePhase = function() {    
        let pos = []  
        let selected = ""
        while(body.firstChild) {
            body.removeChild(body.firstChild)
        }
        const text = document.createElement("p")
        text.textContent = "Select the cell and click the attack button"
        body.appendChild(text)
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
                    if(selected != "") {
                        selected.classList.remove("shipCell")
                    }
                    selected = item.target
                    selected.classList.add("shipCell")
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

        text.textContent = "Player's turn"
        const btn = document.createElement("button")
        btn.classList.add("confirm-btn")
        btn.textContent = "Attack"
        btn.addEventListener("click", () => {
            let token = functions.round(pos[0],pos[1])
            if(token[0] == "already hit") {
                text.textContent = "Select a different cell"
            } else {
                selected.classList.remove("shipCell")
                if(token[0] == "miss") {
                    selected.classList.add("miss")
                } else if (token[0] == "hit") {
                    selected.classList.add("hit")
                    text.innerHTML = `Player ${token[0]}`
                    return null;
                }else if(token[0] == 'won') {
                    text.textContent = "Player Won"
                    btn.disabled = true
                    return null
                } else {
                    selected.classList.add("hit")
                    text.textContent = `Computer's ${token[0]}`
                    return null;
                }
                btn.disabled = true;
                text.innerHTML = `Player ${token[0]}`
                text.innerHTML += "<br>Computer's turn"
                token[1].forEach(function(item) {
                    setTimeout(function() {
                        text.innerHTML += `<br>Computer ${item[2]}`
                        const comChoice = `${item[0]}${item[1]}`
                        const comCell = document.querySelector(`.cell-${comChoice}`)
                        if(item[2] == "miss") {
                            comCell.classList.add("miss")
                        } else if(item[2] == "hit") {
                            comCell.classList.add("hit")
                        }else if(item[2] == "won") {
                            text.textContent = "Computer Won"
                            btn.disabled = true
                            return null
                        }  else {
                            text.textContent = `Player's ${item[2]}`
                            comCell.classList.add("hit")
                        }
                        btn.disabled = false;
                    },3000)
                })
            }
        }
        )
        body.appendChild(btn)
    }
    return {placementPhase, gamePhase}
}
