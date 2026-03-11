import readline from "readline";

export const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Usage example:
// rl.question("Enter API name: ", (answer) => {
//     console.log("You entered:", answer);
//     rl.close();
// });