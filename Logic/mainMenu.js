import {select} from "@inquirer/prompts";

export async function mainMenu(){

    const option = await select({
        message: "Begin game?",
        choices: [
            {
                name: "Play game",
                value: "play"
            },
            {
                name: "Exit",
                value: "exit"
            }
        ]
    })

    return option;
}