function gameboard() {
    let board = [];
    for (let i = 0; i < 10; i++) {
        let arr = [];
        for (let j = 0; j < 10; j++) {
            arr.push(5);
        }
        board.push(arr);
    }

    const boardInfo = function () {
        return board;
    };

    return { boardInfo };
}

module.exports = gameboard;
