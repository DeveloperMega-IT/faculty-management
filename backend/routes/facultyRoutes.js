const express = require('express');
const router = express.Router();
const Faculty = require('../models/Faculty');

// Create
router.post('/', async (req, res) => {
  try {
    const faculty = new Faculty(req.body);
    await faculty.save();
    res.status(201).json(faculty);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const facultyList = await Faculty.find();
  res.json(facultyList);
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const updated = await Faculty.findOneAndUpdate(
      { facultyId: req.params.id },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    await Faculty.findOneAndDelete({ facultyId: req.params.id });
    res.json({ message: 'Faculty deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
