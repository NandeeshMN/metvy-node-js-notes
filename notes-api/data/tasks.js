const fs = require('fs');
const path = require('path');
const notesFile = path.join(__dirname, 'notes.json');

const getNotes = () => {
  if (!fs.existsSync(notesFile)) fs.writeFileSync(notesFile, '[]');
  return JSON.parse(fs.readFileSync(notesFile, 'utf-8'));
};

const saveNotes = (notes) => {
  fs.writeFileSync(notesFile, JSON.stringify(notes, null, 2));
};

const addNote = (note) => {
  const notes = getNotes();
  const newNote = { id: Date.now(), ...note };
  notes.push(newNote);
  saveNotes(notes);
  return newNote;
};

const updateNote = (id, updatedData) => {
  const notes = getNotes();
  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return null;
  notes[index] = { ...notes[index], ...updatedData };
  saveNotes(notes);
  return notes[index];
};

const deleteNote = (id) => {
  const notes = getNotes();
  const filtered = notes.filter(n => n.id !== id);
  if (filtered.length === notes.length) return false;
  saveNotes(filtered);
  return true;
};

module.exports = {
  getNotes,
  addNote,
  updateNote,
  deleteNote
};
