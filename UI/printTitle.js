import figlet from "figlet";
import chalk from "chalk";

export function showTitle() {
    const dice = [
    "+-------+",
    "| ●   ● |",
    "| ●   ● |",
    "| ●   ● |",
    "+-------+"
    ];

    const title = figlet.textSync("Dice Poker").split("\n");

    const redDice = dice.map(line => chalk.red(line));
    const whiteTitle = title.map(line => chalk.white(line));

    const output = redDice.map((line, i) =>
        line + "  " + (whiteTitle[i] || "") + "  " + (redDice[i] || "")
    ).join("\n");

    console.log(output + "\n");


}