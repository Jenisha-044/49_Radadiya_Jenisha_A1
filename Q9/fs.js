const fs = require("fs");

fs.writeFileSync("demo.txt", "Hello NodeJS!");

const data = fs.readFileSync("demo.txt", "utf8");
console.log("File Data:", data);

fs.appendFileSync("demo.txt", "\nWelcome to NodeJS!");
console.log("Data appended successfully.");

fs.renameSync("demo.txt", "newdemo.txt");
console.log("File renamed successfully.");


if (fs.existsSync("newdemo.txt")) {
    console.log("File exists.");
}

fs.unlinkSync("newdemo.txt");
console.log("File deleted successfully.");