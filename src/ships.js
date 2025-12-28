function ship() {
    let shipDetail = [
        {
            name: "Carrier",
            length: 5,
            hits: 0,
            isSunk: false,
            isPlaced: false,
        },
        {
            name: "BattleShip",
            length: 4,
            hits: 0,
            isSunk: false,
            isPlaced: false,
        },
        {
            name: "Cruiser",
            length: 3,
            hits: 0,
            isSunk: false,
            isPlaced: false,
        },
        {
            name: "Submarine",
            length: 3,
            hits: 0,
            isSunk: false,
            isPlaced: false,         
        },
        {
            name: "Destroyer",
            length: 2,
            hits: 0,
            isSunk: false,
            isPlaced: false,
        },
        0,
        0
    ];

    const shipInfo = function () {
        return shipDetail;
    };

    const sunkChecker = function (index) {
        if (shipDetail[index].hits == shipDetail[index].length) {
            shipDetail[index].isSunk = true;
            shipDetail[6]++
        }
    };

    const hit = function (index) {
        shipDetail[index].hits++;
        sunkChecker(index);
        return shipDetail[index];
    };

    const reqShip = function(index) {
        return shipDetail[index];
    }
      
    return { hit, shipInfo,reqShip };
}

module.exports = ship;
