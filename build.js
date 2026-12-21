const fs = require("node:fs");
const path = require("node:path");

const outputDirectory = path.join(__dirname, "dist");
fs.mkdirSync(outputDirectory, { recursive: true });

for (const fileName of ["index.html", "favicon.svg"]) {
  fs.copyFileSync(
    path.join(__dirname, fileName),
    path.join(outputDirectory, fileName),
  );
}
