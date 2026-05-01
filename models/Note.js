const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', // Yeh Task 2 wale User model ka naam hona chahiye
        required: true 
    },
    isArchived: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Note', noteSchema);