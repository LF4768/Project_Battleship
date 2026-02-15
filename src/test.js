import "./styles.css"

const body = document.querySelector("body")
const grid = document.createElement("div")
grid.classList.add("grid")

const item = document.createElement("div")
item.classList.add("ship")
item.style.height = "50px";
item.style.width = "250px";

item.setAttribute("draggable", "true")

let selected = null
let pos = []

item.addEventListener("dragstart", (e) => {
    selected = e.target
})

for(let i = 0; i < 10; i++) {
    for(let j =  0; j < 10; j++) {
        let cell = document.createElement("div")
        cell.classList.add("cell")
        cell.addEventListener("dragover",(e) => {
            e.preventDefault()
        })
        
        cell.addEventListener("drop", () => {
            if(selected) {
                cell.appendChild(selected)
                pos[0] = i
                pos[1] = j
                console.log(pos)
                selected = null
            }
        })
        grid.appendChild(cell)
    }
}

body.appendChild(item)
body.appendChild(grid)

