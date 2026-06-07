const fs = require("fs");
const lines = fs.readFileSync("database/seed-data/00-ids.js", "utf8").split("\n");
const hex = /^[0-9a-fA-F]{24}$/;
lines.forEach((line, i) => {
  const m = line.match(/ObjectId\("([^"]+)"\)/);
  if (m && !hex.test(m[1])) print("Line " + (i+1) + ": len=" + m[1].length + " " + m[1]);
});
