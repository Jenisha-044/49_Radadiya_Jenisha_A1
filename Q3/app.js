const readline = require("readline");
const chatbot = require("./chatbot");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("You: ", (message) => {
    console.log("Bot:", chatbot(message));
    rl.close();
});