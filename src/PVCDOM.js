import  "./styles.css"
import { homePage } from "."
import image0 from "./ships/item-1.png"

const game = require("./PVC")
const ships = require("./ships")
const body = document.querySelector("body")
const transparentPixel = new Image();
transparentPixel.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';


export function pvcImplementation() {
    let functions = game();

    const placementPhase = function() {
        while(body.firstChild) {
            body.removeChild(body.firstChild)
        }        
        let axis = 0;
        let start = 0
        let prevPos = -1
        let selected = null
        let shipsPlacement = []
        let cells = []
        let pos = [];
        const grid = document.createElement("div")
        const shipGrid = document.createElement("div")
        const text = document.createElement("p")
        const backBtn = document.createElement("button")
        for(let i = 0 ; i < 5; i++) {
            const img0 = document.createElement("img")
            img0.src = image0
            const item = document.createElement("div")
            item.classList.add(`item-${i}`)
            item.appendChild(img0)
            item.classList.add(`item`)
            item.classList.add("ship-horizontal")
            for(let j = 0; j < ships().shipInfo()[i].length; j++) {
                const part = document.createElement("div")
                part.classList.add("part-horizontal")
                part.classList.add(`part-${j}`)
                part.setAttribute("draggable", "true")
                part.addEventListener("dragstart", (e) => {
                    selected = e.target;
                    const shipContainer = e.target.parentElement;
                    const shipIndex = shipContainer.classList[0].split("-")[1];
                    const shipLength = ships().shipInfo()[shipIndex].length;
                    const isVertical = shipContainer.classList.contains("ship-vertical");
                    
                    // 1. Get exact grid cell dimensions for the horizontal shadow
                    const grid = document.querySelector(".grid");
                    const cellRect = grid.getBoundingClientRect();
                    const cellW = cellRect.width / 10;
                    const cellH = cellRect.height / 10;

                    if (isVertical) {
                        // 2. Remove shadow completely for vertical orientation
                        // Use the transparentPixel already defined in your PVCDOM.js
                        e.dataTransfer.setDragImage(transparentPixel, 0, 0);
                    } else {
                        // 3. Keep the "Slim" shadow logic for horizontal orientation
                        const ghost = document.createElement("div");
                        const gWidth = cellW * shipLength;
                        const gHeight = cellH;

                        ghost.style.cssText = `
                            width: ${gWidth}px !important;
                            height: ${gHeight}px !important;
                            position: absolute !important;
                            top: -5000px !important;
                            left: -5000px !important;
                            background: none !important;
                        `;

                        const ghostImg = document.createElement("img");
                        ghostImg.src = shipContainer.querySelector("img").src;
                        
                        // Force horizontal slimness
                        ghostImg.style.cssText = `
                            width: 100% !important;
                            height: ${gHeight * 8}px !important;
                            position: absolute !important;
                            top: -${gHeight * 3.5}px !important;
                            left: 0 !important;
                            opacity: 0.5 !important;
                            object-fit: contain !important;
                        `;
                        
                        ghost.appendChild(ghostImg);
                        document.body.appendChild(ghost);

                        // Calculate horizontal offset
                        const offsetX = (cellW * j) + (cellW / 2);
                        const offsetY = (cellH / 2) + (cellH * 3.5); 

                        e.dataTransfer.setDragImage(ghost, offsetX, offsetY);
                        setTimeout(() => ghost.remove(), 0);
                    }
                });
                // Add a dragend listener to remove the highlight
                part.addEventListener("dragend", (e) => {
                    e.target.parentElement.classList.remove("dragging-active");
                })
                item.style.width = `${ships().shipInfo()[i].length * 9}%`
                item.appendChild(part)
            }
            shipGrid.appendChild(item) 
        }
        shipGrid.classList.add("ships")
        text.classList.add("step-info")
        backBtn.textContent = "Back Home"
        backBtn.classList.add("back-button")
        backBtn.addEventListener("click", () => {
            homePage()
        })
        grid.classList.add("grid")
        body.appendChild(backBtn)
        body.appendChild(text)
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
                    if(selected == null) {
                        text.textContent = "Please select a ship"
                        return
                    }
                    start = selected.classList.value.split("-")[2]
                    if(shipsPlacement[selected.parentElement.classList[0].split("-")[1]] == undefined || shipsPlacement[selected.parentElement.classList[0].split("-")[1]].axis == 0) {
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
                                    for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++){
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
                        
                        
                        if(pos[1] + ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length <= 10 && pos[1] >= 0) {
                            let req = document.querySelector(`.cell-${pos[0]}${pos[1]}`)
                            req.appendChild(selected.parentElement)
                            cells = []
                            for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                                let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                                cells.push(cell)
                            }
                            selected.parentElement.style.height = "2.6%" 
                            selected.parentElement.style.width = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 4.8}%`                     
                            selected.parentElement.style.margin = "0px";        
                            selected.parentElement.style.position = "absolute"
                            let img = selected.parentElement.childNodes[0]
                            img.style.height = "400%"
                            img.style.width = `110%`
                            img.style.top = `21px`
                            img.style.left = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 26}px`
                            shipsPlacement[selected.parentElement.classList[0].split("-")[1]] = shipsPlacement[selected.parentElement.classList[0].split("-")[1]] = {position: cells, index : selected.parentElement.classList[0].split("-")[1], x: pos[0], y: pos[1], axis: 0}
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

                        selected.parentElement.style.height = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 4.4}%`
                        selected.parentElement.style.width = "4%"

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

                        if(pos[0] + ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length <= 10 && pos[0] >= 0) {
                            let req = document.querySelector(`.cell-${pos[0]}${pos[1]}`)
                            req.appendChild(selected.parentElement)
                            cells = []
                            for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                                let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                                cells.push(cell)
                            }
                            selected.parentElement.style.position = "absolute"
                            shipsPlacement[selected.parentElement.classList[0].split("-")[1]] = {position: cells, index : selected.parentElement.classList[0].split("-")[1], x: pos[0], y: pos[1], axis: 1}
                        }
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
            if(shipsPlacement[selected.parentElement.classList[0].split("-")[1]].axis == 0) {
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

                cells = []
                for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                    let cell = document.querySelector(`.cell-${pos[0] + i}${pos[1]}`)
                    cells.push(cell)
                }
                selected.parentElement.style.height = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 4.4}%`
                
                selected.parentElement.style.width = "4%"
                let img = selected.parentElement.childNodes[0]
                img.style.width = `${90  * ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length }%`
                img.style.height = `${177 - (ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 20)}%`
                img.style.top = `${36 + ((ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length -2) * 20)}px`
                img.style.left = "15px"
                selected.parentElement.classList.toggle("ship-horizontal")
                selected.parentElement.classList.toggle("ship-vertical")
                shipsPlacement[selected.parentElement.classList[0].split("-")[1]] = {position: cells, index : selected.parentElement.classList[0].split("-")[1], x: pos[0], y: pos[1], axis: 1}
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
                cells = []
                for(let i = 0; i < ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length; i++) {
                    let cell = document.querySelector(`.cell-${pos[0]}${pos[1] + i}`)
                    cells.push(cell)
                }
                selected.parentElement.classList.toggle("ship-horizontal")
                selected.parentElement.classList.toggle("ship-vertical")
                selected.parentElement.style.height = `2.6%`
                selected.parentElement.style.width = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 4.8}%`
                let img = selected.parentElement.childNodes[0]
                img.style.height = "400%"
                img.style.width = `110%`
                img.style.top = `21px`
                img.style.left = `${ships().shipInfo()[selected.parentElement.classList[0].split("-")[1]].length * 26}px`
                shipsPlacement[selected.parentElement.classList[0].split("-")[1]] = {position: cells, index : selected.parentElement.classList[0].split("-")[1], x: pos[0], y: pos[1], axis: 0}
            }
            axis = axis ==  0 ? 1 : 0;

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
        })
        text.textContent = `Place Your Ships`
        button.addEventListener("click", () => {
            // if(selectedCell.length == 0) {
            //     text.textContent = "Please select a block"
            //     return null
            // }
            if(shipsPlacement.length != 5) {
                text.textContent = "Place all ships"
            } else {
                for(let i = 0; i < shipsPlacement.length; i++){
                    functions.playerShips(Number(shipsPlacement[i].index),shipsPlacement[i].x,shipsPlacement[i].y,shipsPlacement[i].axis)
                }
                functions.computerShips()
                gamePhase()
            }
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
        })
        buttonDiv.appendChild(axisButton)
        buttonDiv.appendChild(button)
        body.appendChild(buttonDiv)
        
    }
    const gamePhase = function() {    
        let pos = []  
        let selected = ""
        let playerOneHits = [[],[],[],[],[]]
        let playerTwoHits = [[],[],[],[],[]]
        while(body.firstChild) {
            body.removeChild(body.firstChild)
        }
        const backBtn = document.createElement("button")
        backBtn.textContent = "Back Home"
        backBtn.classList.add("back-button")
        backBtn.addEventListener("click", () => {
            homePage()
        })
        body.appendChild(backBtn)
        const text = document.createElement("p")
        text.classList.add("step-info")
        text.textContent = "Select the cell and click the attack button"
        body.appendChild(text)
        const content = document.createElement("div")
        content.classList.add("content")
        const playerGrid = document.createElement("div")
        playerGrid.classList.add("player-one-grid")
        const comGrid = document.createElement("div")
        comGrid.classList.add("player-two-grid")
        for(let i = 0; i < 10; i++) {
            for(let j =  0; j <10; j++) {
                let cell = document.createElement("div")
                cell.classList.add("player-two-cell")
                cell.classList.add(`player-two-cell-${i}${j}`)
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
                cell.classList.add('player-one-cell')
                cell.classList.add(`player-one-cell-${i}${j}`)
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
            if(token[0][0] == "already hit") {
                text.textContent = "Select a different cell"
            } else {
                selected.classList.remove("shipCell")
                if(token[0][0] == "miss") {
                    selected.classList.add("miss")
                } else if (token[0] == "hit") {
                    playerOneHits[token[1]].push(document.querySelector(`.player-two-cell-${pos[0]}${pos[1]}`))
                    selected.classList.add("hit")
                    text.innerHTML = `Player ${token[0]}`
                    return null;
                }else if(token[0][0] == 'won') {
                    selected.classList.add("hit")
                    playerOneHits[token[0][1]].push(document.querySelector(`.player-two-cell-${pos[0]}${pos[1]}`))
                    playerOneHits[token[0][1]].forEach((item) => {
                        item.classList.add("player-two-destroyed")
                    })
                    text.textContent = "Player Won"
                    return null
                } else {
                    selected.classList.add("hit")
                    playerOneHits[token[0][1]].push(document.querySelector(`.player-two-cell-${pos[0]}${pos[1]}`))
                    playerOneHits[token[0][1]].forEach((item) => {
                        item.classList.add("player-two-destroyed")
                    })
                    text.textContent = `Computer's ${token[0][0]}`
                    return null;
                }
                btn.disabled = true;
                text.innerHTML = `Player ${token[0][0]}`
                setTimeout(() => {
                    text.innerHTML = "Computer's Turn"
                    document.querySelector("body").classList.add("player-two-body")
                    document.querySelector(".step-info").classList.add("player-two-step")
                    btn.disabled = true
                    backBtn.disabled = true
                }, 1000)
                const delay = 2000
                let finalIndex = token[1].length
                token[1].forEach(function(item,index) {
                    setTimeout(() => {
                        text.innerHTML = `Computer ${item[2][0]}`
                        const comChoice = `${item[0]}${item[1]}`
                        const comCell = document.querySelector(`.player-one-cell-${comChoice}`)
                        if(item[2][0] == "miss") {
                            comCell.classList.add("miss")
                        } else if(item[2][0] == "hit") {
                            playerTwoHits[item[2][1]].push(comCell)
                            comCell.classList.add("hit")
                        }else if(item[2][0] == "won") {
                            playerTwoHits[item[2][1]].push(comCell)
                            playerTwoHits[item[2][1]].forEach((item) => {
                                item.classList.add("player-one-destroyed")
                            })
                            comCell.classList.add("hit")
                            text.textContent = "Computer Won"
                            btn.disabled = true
                            return null
                        }  else {
                            text.textContent = `Player's ${item[2][0]}`
                            playerTwoHits[item[2][1]].push(comCell)
                            playerTwoHits[item[2][1]].forEach((item) => {
                                item.classList.add("player-one-destroyed")
                            })
                            comCell.classList.add("hit")
                        }
                    },delay + (index * 1000))
                })
                setTimeout(() => {
                    btn.disabled = false;
                    backBtn.disabled = false;
                    document.querySelector("body").classList.remove("player-two-body")
                    document.querySelector(".step-info").classList.remove("player-two-step")
                    text.textContent = "Player's Turn"
                }, delay + (finalIndex * 1000))
            }
        }
        )
        body.appendChild(btn)
    }
    return {placementPhase, gamePhase}
}
