import { pvcImplementation  } from "./PVCDOM"
import { pvpImplementation } from "./PVPDOM"


const body = document.querySelector("body")

export function homePage() {
    while(body.firstChild) {
        body.removeChild(body.firstChild)
    }
    let pvcBtn = document.createElement("button")
    let pvpBtn = document.createElement("button")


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

    body.appendChild(pvcBtn)
    body.appendChild(pvpBtn)
}

homePage()