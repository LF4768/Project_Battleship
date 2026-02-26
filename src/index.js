import { pvcImplementation  } from "./PVCDOM"
import { pvpImplementation } from "./PVPDOM"

const body = document.querySelector("body")

export function homePage() {
    while(body.firstChild) {
        body.removeChild(body.firstChild)
    }
    let pvcBtn = document.createElement("button")
    let pvpBtn = document.createElement("button")
    let btnDiv = document.createElement("div")
    let title = document.createElement("p")
    title.classList.add("title")
    btnDiv.classList.add("button-div")
    title.textContent = "Battle - Ship"
    
    
    pvcBtn.classList.add("mode-button")
    pvpBtn.classList.add("mode-button")
    
    pvcBtn.textContent = "Player v/s Computer"
    pvpBtn.textContent = "Player v/s Player"
    
    pvcBtn.addEventListener("click", () => {
        pvcImplementation().placementPhase();
    })
    pvpBtn.addEventListener("click", () => {
        pvpImplementation().placementPhase();
    })
    
    btnDiv.appendChild(pvcBtn)
    btnDiv.appendChild(pvpBtn)
    body.appendChild(title)
    body.appendChild(btnDiv)
}

homePage()