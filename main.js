import { showTitle } from "./UI/printTitle.js";
import { mainMenu } from "./Logic/mainMenu.js";
import { game } from "./Logic/game.js";
import chalk from "chalk";

async function main(){
    let mainOption;

    showTitle();

    mainLoop: while (true) {

        mainOption = await mainMenu();

        switch (mainOption) {
            case "play": 
                await game();
                break;
            case "exit":
                console.log(chalk.gray("Exiting..."));
                break mainLoop;
        }

    }

}

main();