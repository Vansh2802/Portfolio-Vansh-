const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes for serving HTML pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/projects', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'projects.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Contact form submission route
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    // Create contact entry
    const contactEntry = {
        id: Date.now(),
        name: name,
        email: email,
        message: message,
        timestamp: new Date().toISOString()
    };
    
    
    // Read existing contacts or create empty array
    let contacts = [];
    try {
        if (fs.existsSync('contacts.json')) {
            const data = fs.readFileSync('contacts.json', 'utf8');
            contacts = JSON.parse(data);
        }
    } catch (error) {
        console.error('Error reading contacts file:', error);
        contacts = [];
    }
    
    // Add new contact
    contacts.push(contactEntry);
    
    // Save to file
    try {
        fs.writeFileSync('contacts.json', JSON.stringify(contacts, null, 2));
        res.json({ success: true, message: 'Message sent successfully!' });
    } catch (error) {
        console.error('Error saving contact:', error);
        res.status(500).json({ success: false, message: 'Error saving message. Please try again.' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
});