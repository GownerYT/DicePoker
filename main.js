import { showTitle } from "./UI/printTitle.js";
import { mainMenu } from "./Logic/mainMenu.js";
import { select } from "@inquirer/prompts";
import chalk from "chalk";

async function main(){
    let mainOption;

    showTitle();

    mainLoop: while (true) {

        mainOption = await mainMenu();

        switch (mainOption) {
            case "play": 
                console.log("Playing game");
                break mainLoop;
            case "exit":
                console.log(chalk.gray("Exiting..."));
                break mainLoop;
        }

    }

}

main();