const fs = require("fs");
const unzipper = require("unzipper");

fs.createReadStream("myfolder.zip")
    .pipe(unzipper.Extract({ path: "extracted" }))
    .on("close", () => {
        console.log("ZIP file extracted successfully.");
    });