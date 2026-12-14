import { loadNotes, saveNotes } from "./storage.js";

const command = process.argv[2];
const argument = process.argv[3];

const notes = loadNotes();

if (command === "add") {
  const text = process.argv.slice(3).join(" ").trim();

  if (!text) {
    console.log('Please provide a note. Example: npm start -- add "Buy data"');
    process.exitCode = 1;
  } else {
    notes.push(text);
    saveNotes(notes);
    console.log("Note added successfully!");
  }
} else if (command === "list") {
  if (notes.length === 0) {
    console.log("No notes found.");
  } else {
    console.log("Your Notes:");
    notes.forEach((note, index) => {
      console.log(`${index + 1}. ${note}`);
    });
  }
} else if (command === "remove") {
  const number = Number(argument);

  if (!Number.isInteger(number) || number < 1 || number > notes.length) {
    console.log(`Please enter a note number from 1 to ${notes.length}.`);
    process.exitCode = 1;
  } else {
    const removed = notes.splice(number - 1, 1);
    saveNotes(notes);
    console.log(`Removed: ${removed[0]}`);
  }
} else {
  console.log("Notes App - available commands:");
  console.log('  node index.js add "Your note"');
  console.log("  node index.js list");
  console.log("  node index.js remove 1");
}
