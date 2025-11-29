const Contact = require('../models/Contact');

// @desc    Get all contacts
// @route   GET /
exports.getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        const message = req.query.message;
        const error = req.query.error;
        res.render('index', { contacts, title: 'All Contacts', message, error });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// @desc    Show add contact form
// @route   GET /add-contact
exports.getAddContact = (req, res) => {
    res.render('add_contact', { title: 'Add New Contact', error: null, formData: {} });
};

// @desc    Create new contact
// @route   POST /add-contact
exports.createContact = async (req, res) => {
    const { firstName, lastName, email, phone } = req.body;
    try {
        await Contact.create({ firstName, lastName, email, phone });
        res.redirect('/?message=Contact created successfully');
    } catch (err) {
        console.error(err);
        if (err.code === 11000) {
            // Duplicate email
            return res.render('add_contact', {
                title: 'Add New Contact',
                error: 'Email already exists',
                formData: { firstName, lastName, email, phone }
            });
        }
        // Validation errors
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.render('add_contact', {
                title: 'Add New Contact',
                error: messages.join(', '),
                formData: { firstName, lastName, email, phone }
            });
        }
        res.status(500).send('Server Error');
    }
};

// @desc    Show single contact
// @route   GET /contact/:id
exports.getContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).render('404', { title: 'Not Found' });
        }
        res.render('view_contact', { contact, title: 'View Contact' });
    } catch (err) {
        console.error(err);
        res.status(404).send('Contact not found');
    }
};

// @desc    Show edit contact form
// @route   GET /contact/edit/:id
exports.getEditContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.redirect('/?error=Contact not found');
        }
        res.render('edit_contact', { contact, title: 'Edit Contact', error: null });
    } catch (err) {
        console.error(err);
        res.redirect('/?error=Server Error');
    }
};

// @desc    Update contact
// @route   PUT /contact/edit/:id
exports.updateContact = async (req, res) => {
    const { firstName, lastName, email, phone } = req.body;
    try {
        await Contact.findByIdAndUpdate(req.params.id, {
            firstName,
            lastName,
            email,
            phone
        }, { runValidators: true });
        res.redirect('/?message=Contact updated successfully');
    } catch (err) {
        console.error(err);
        // Handle errors similar to create
        const contact = { _id: req.params.id, firstName, lastName, email, phone };
        if (err.code === 11000) {
            return res.render('edit_contact', {
                contact,
                title: 'Edit Contact',
                error: 'Email already exists'
            });
        }
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.render('edit_contact', {
                contact,
                title: 'Edit Contact',
                error: messages.join(', ')
            });
        }
        res.redirect('/?error=Update failed');
    }
};

// @desc    Delete contact
// @route   DELETE /contact/delete/:id
exports.deleteContact = async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.redirect('/?message=Contact deleted successfully');
    } catch (err) {
        console.error(err);
        res.redirect('/?error=Delete failed');
    }
};
