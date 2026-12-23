
import chalk from "chalk";

function evaluateHand(roll) {
    const counts = {};

    for (const value of roll) {
        counts[value] = (counts[value] || 0) + 1;
    }

    // Agrupar dados por frecuencia y ordenar por valor.
    const groups = Object.entries(counts)
        .map(([value, count]) => ({
            value: Number(value),
            count
        }))
        .sort((a, b) => b.count - a.count || b.value - a.value);

    const sortedDice = [...roll].sort((a, b) => b - a);
    const uniqueDice = [...new Set(roll)].sort((a, b) => a - b);

    const isStraight = uniqueDice.length === 5 &&
        uniqueDice[4] - uniqueDice[0] === 4;

    // Five of a kind
    if (groups[0].count === 5) {
        return { rank: 8, tieBreak: [groups[0].value], name: "Five of a Kind" };
    }

    // Four of a kind
    if (groups[0].count === 4) {
        return {
            rank: 7,
            tieBreak: [groups[0].value, groups[1].value],
            name: "Four of a Kind"
        };
    }

    // Full house
    if (groups[0].count === 3 && groups[1].count === 2) {
        return {
            rank: 6,
            tieBreak: [groups[0].value, groups[1].value],
            name: "Full House"
        };
    }

    // Six high straight
    if (isStraight && uniqueDice[0] === 2) {
        return { rank: 5, tieBreak: [6], name: "Six High Straight" };
    }

    // Five high straight
    if (isStraight && uniqueDice[0] === 1) {
        return { rank: 4, tieBreak: [5], name: "Five High Straight" };
    }

    // Three of a kind
    if (groups[0].count === 3) {
        return {
            rank: 3,
            tieBreak: [groups[0].value, ...groups.slice(1).map(g => g.value).sort((a, b) => b - a)],
            name: "Three of a Kind"
        };
    }

    // Two pairs
    if (groups[0].count === 2 && groups[1].count === 2) {
        return {
            rank: 2,
            tieBreak: [
                groups[0].value,
                groups[1].value,
                groups[2].value
            ],
            name: "Two Pairs"
        };
    }

    // One pair
    if (groups[0].count === 2) {
        return {
            rank: 1,
            tieBreak: [
                groups[0].value,
                ...groups.slice(1).map(g => g.value).sort((a, b) => b - a)
            ],
            name: "Pair"
        };
    }

    // Nothing
    return {
        rank: 0,
        tieBreak: sortedDice,
        name: "Nothing"
    };
}

function compareHands(playerHand, enemyHand) {
    if (playerHand.rank !== enemyHand.rank) {
        return playerHand.rank > enemyHand.rank ? 1 : -1;
    }

    for (let i = 0; i < playerHand.tieBreak.length; i++) {
        if (playerHand.tieBreak[i] !== enemyHand.tieBreak[i]) {
            return playerHand.tieBreak[i] > enemyHand.tieBreak[i] ? 1 : -1;
        }
    }

    return 0;
}

export function getResult(enemyRoll, playerRoll) {
    const playerHand = evaluateHand(playerRoll);
    const enemyHand = evaluateHand(enemyRoll);

    console.log("\nPlayer hand:", playerHand.name);
    console.log("Enemy hand:", enemyHand.name);

    const result = compareHands(playerHand, enemyHand);

    if (result === 1) {
        console.log(chalk.blue("\nYou win!"));
    } else if (result === -1) {
        console.log(chalk.red("\nEnemy wins!"));
    } else {
        console.log(chalk.yellow("\nIt's a draw!"));
    }

    return result;
}
