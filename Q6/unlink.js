const fs = require("fs");
const util = require("util");

// Convert fs.unlink into Promise based function
const unlinkFile = util.promisify(fs.unlink);

async function deleteFile() {
    try {
        await unlinkFile("test.txt");

        console.log("File deleted successfully.");
    }
    catch (error) {
        console.log("Error:", error.message);
    }
}

deleteFile();