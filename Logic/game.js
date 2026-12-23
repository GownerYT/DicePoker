import {diceRoll} from "./diceRoll.js";
import {renderDice} from "../UI/renderDice.js";
import chalk from "chalk";
import { select, checkbox } from "@inquirer/prompts";

function printDice(roll, dice) {
    for (let i = 0; i < dice[0].length; i++) {
        const row = roll.map(value => dice[value - 1][i]);

        console.log(row.join("  "));
    }
}

async function askRoll() {
     const option = await select({
        message: "Reroll?",
        choices: [
            {
                name: "Yes",
                value: "yes"
            },
            {
                name: "No",
                value: "no"
            }
        ]
    })

    return option;

}

async function pickReRoll() {
    const diceToRoll = await checkbox({
        message: "Select the dice you want to reroll:",
        choices: [
            { name: "Dice 1", value: 1 },
            { name: "Dice 2", value: 2 },
            { name: "Dice 3", value: 3 },
            { name: "Dice 4", value: 4 },
            { name: "Dice 5", value: 5 }
        ]
    });

    return diceToRoll;
}

export async function game() {
    const playerRoll = diceRoll();
    const enemyRoll = diceRoll();
    const dice = renderDice();

    console.log(chalk.blue("Player dice:"));
    printDice(playerRoll, dice);

    console.log(chalk.red("\nEnemy dice:"));
    printDice(enemyRoll, dice);

    console.log();

    const reRollChoice = await askRoll();

    switch(reRollChoice){
        case "yes":
            const chosenReRoll = await pickReRoll();
            break;
        case "no":
            break;
    }

}