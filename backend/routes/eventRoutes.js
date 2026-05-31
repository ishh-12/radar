const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const apiKeyAuth = require('../middleware/apiKeyAuth');

// Routes
router.get('/', eventController.getAllEvents);
router.get('/:id', eventController.getEventById);
router.post('/', apiKeyAuth, eventController.createEvent);
router.put('/:id', apiKeyAuth, eventController.updateEvent);
router.delete('/:id', apiKeyAuth, eventController.deleteEvent);

module.exports = router;
