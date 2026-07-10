import { say } from "cowsay";
import chalk from "chalk";

const cowColor = chalk.hex("#808080");
const color = chalk.hex("#8db5ff");
const accentColor = chalk.bold.hex("#5205b6");

const cowText = color("Hii, " + accentColor("GOOD DAY ") + chalk.bold("!!"));

console.log(cowColor(say({ text: cowText, e: accentColor("^^") })));
