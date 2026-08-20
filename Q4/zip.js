const fs = require("fs");
const archiver = require("archiver");

const output = fs.createWriteStream("myfolder.zip");
const archive = archiver("zip");

output.on("close", () => {
    console.log("ZIP file created successfully.");
    console.log("Total bytes:", archive.pointer());
});

archive.on("error", (err) => {
    throw err;
});

archive.pipe(output);

archive.directory("myfolder/", false);

archive.finalize();