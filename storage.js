import fs from "node:fs";

const FILE_NAME = new URL("./notes.json", import.meta.url);

export function loadNotes() {
  if (!fs.existsSync(FILE_NAME)) {
    return [];
  }

  const text = fs.readFileSync(FILE_NAME, "utf8");
  return JSON.parse(text);
}

export function saveNotes(notes) {
  fs.writeFileSync(FILE_NAME, JSON.stringify(notes, null, 2), "utf8");
}
