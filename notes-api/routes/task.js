const express = require('express');
const router = express.Router();
const {
  getNotes,
  addNote,
  updateNote,
  deleteNote
} = require('../data/tasks');

router.get('/', (req, res) => {
  res.json(getNotes());
});

router.post('/', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  const newNote = addNote({ title, content });
  res.status(201).json(newNote);
});

router.put('/:id', (req, res) => {
  const updated = updateNote(parseInt(req.params.id), req.body);
  if (!updated) return res.status(404).json({ error: 'Note not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const success = deleteNote(parseInt(req.params.id));
  if (!success) return res.status(404).json({ error: 'Note not found' });
  res.status(204).send();
});

module.exports = router;
