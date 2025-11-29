const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

router.get('/', contactController.getAllContacts);
router.get('/add-contact', contactController.getAddContact);
router.post('/add-contact', contactController.createContact);
router.get('/contact/:id', contactController.getContact);
router.get('/contact/edit/:id', contactController.getEditContact);
router.put('/contact/edit/:id', contactController.updateContact);
router.delete('/contact/delete/:id', contactController.deleteContact);

module.exports = router;
