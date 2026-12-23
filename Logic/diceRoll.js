import {renderDice} from "../UI/renderDice.js";

export function diceRoll() {
    const values = [];

    for(let i = 1; i <= 5; i++) {
        values.push(Math.floor(Math.random() * 6) + 1);
    }

    return values;
}