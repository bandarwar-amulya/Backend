const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const FILE = "notes.json";

// Load notes
function loadNotes() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, "[]");
  }

  const data = fs.readFileSync(FILE, "utf8");
  return JSON.parse(data);
}

// Save notes
function saveNotes(notes) {
  fs.writeFileSync(FILE, JSON.stringify(notes, null, 2));
}

// Add Note
function addNote() {
  rl.question("Enter title: ", (title) => {
    rl.question("Enter body: ", (body) => {
      const notes = loadNotes();

      const exists = notes.find((note) => note.title === title);

      if (exists) {
        console.log("Note already exists.");
      } else {
        notes.push({ title, body });
        saveNotes(notes);
        console.log("Note added successfully.");
      }

      rl.close();
    });
  });
}

// List Notes
function listNotes() {
  const notes = loadNotes();

  if (notes.length === 0) {
    console.log("No notes found.");
  } else {
    console.log("Notes:");
    notes.forEach((note) => console.log(note.title));
  }

  rl.close();
}

// Read Note
function readNote() {
  rl.question("Enter title: ", (title) => {
    const notes = loadNotes();

    const note = notes.find((n) => n.title === title);

    if (note) {
      console.log(note.body);
    } else {
      console.log("Note not found.");
    }

    rl.close();
  });
}

// Remove Note
function removeNote() {
  rl.question("Enter title: ", (title) => {
    const notes = loadNotes();

    const updatedNotes = notes.filter((note) => note.title !== title);

    if (updatedNotes.length === notes.length) {
      console.log("Note not found.");
    } else {
      saveNotes(updatedNotes);
      console.log("Note removed successfully.");
    }

    rl.close();
  });
}

// Update Note
function updateNote() {
  rl.question("Enter title: ", (title) => {
    rl.question("Enter new body: ", (newBody) => {
      const notes = loadNotes();

      const note = notes.find((n) => n.title === title);

      if (note) {
        note.body = newBody;
        saveNotes(notes);
        console.log("Note updated successfully.");
      } else {
        console.log("Note not found.");
      }

      rl.close();
    });
  });
}

// Main Menu
rl.question(
  "What do you want to do? (add / list / read / remove / update): ",
  (choice) => {
    switch (choice.toLowerCase()) {
      case "add":
        addNote();
        break;

      case "list":
        listNotes();
        break;

      case "read":
        readNote();
        break;

      case "remove":
        removeNote();
        break;

      case "update":
        updateNote();
        break;

      default:
        console.log("Invalid option.");
        rl.close();
    }
  }
);