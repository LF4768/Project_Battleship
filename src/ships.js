function ship() {
    let shipDetail = [
        {
            name: "Carrier",
            length: 5,
            hits: 0,
            isSunk: false,
        },
        {
            name: "BattleShip",
            length: 4,
            hits: 0,
            isSunk: false,
        },
        {
            name: "Cruiser",
            length: 3,
            hits: 0,
            isSunk: false,
        },
        {
            name: "Submarine",
            length: 3,
            hits: 2,
            isSunk: false,
        },
        {
            name: "Destroyer",
            length: 2,
            hits: 0,
            isSunk: false,
        },
    ];

    const shipInfo = function () {
        return shipDetail;
    };

    const sunkChecker = function (index) {
        if (shipDetail[index].hits == shipDetail[index].length) {
            shipDetail[index].isSunk = true;
        }
    };

    const hit = function (index) {
        shipDetail[index].hits++;
        sunkChecker(index);
        return shipDetail[index];
    };
    return { hit, shipInfo };
}

module.exports = ship;
