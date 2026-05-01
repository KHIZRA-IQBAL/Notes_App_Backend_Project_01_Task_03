const express = require('express');
const router = express.Router();
const { createNote, getNotes, archiveNote } = require('../controllers/noteController');
const auth = require('../middleware/auth'); // Aapka purana middleware

router.post('/', auth, createNote);        // Note banana
router.get('/', auth, getNotes);          // Saare notes dekhna
router.put('/archive/:id', auth, archiveNote); // Note archive karna

module.exports = router;