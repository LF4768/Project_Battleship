const ship = require("./ships");

it("test", () => {
    expect(ship().hit(1)).toStrictEqual({
        name: "BattleShip",
        length: 4,
        hits: 1,
        isSunk: false,
    });
});

it("test", () => {
    expect(ship().hit(0)).toStrictEqual({
        name: "Carrier",
        length: 5,
        hits: 1,
        isSunk: false,
    });
});

it("test", () => {
    expect(ship().hit(1)).toStrictEqual({
        name: "BattleShip",
        length: 4,
        hits: 1,
        isSunk: false,
    });
});

it("test", () => {
    expect(ship().hit(3)).toStrictEqual({
        name: "Submarine",
        length: 3,
        hits: 3,
        isSunk: true,
    });
});
