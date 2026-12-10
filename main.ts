// Funniest Error Message for Real Life Wins
// A supermarket cart, three loyal wheels, and one wheel in open revolt.
import * as fs from "node:fs";

const code = "Error 409 Conflict:";
const loyal = "Three cart wheels chose groceries;";
const rebel = "the fourth chose independence and is now steering.";
const message = `${code} ${loyal} ${rebel}`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", message, "utf8");
console.log(`wrote ${message.length} chars, ${message.split(" ").length} words`);
