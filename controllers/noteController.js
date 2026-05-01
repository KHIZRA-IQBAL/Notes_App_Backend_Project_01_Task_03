const Note = require('../models/Note');
const User = require('../models/User');

// Create Note and link to User
exports.createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        
        const newNote = new Note({
            title,
            content,
            user: req.user.id
        });
        const savedNote = await newNote.save();

        // Push note ID to User's notes array
        await User.findByIdAndUpdate(req.user.id, {
            $push: { notes: savedNote._id }
        });

        res.status(201).json(savedNote);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get Notes
exports.getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id, isArchived: false });
        res.json(notes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Archive Note
exports.archiveNote = async (req, res) => {
    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { isArchived: true },
            { new: true }
        );
        if (!note) return res.status(404).json({ msg: "Note not found" });
        res.json({ msg: "Note moved to archive", note });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};