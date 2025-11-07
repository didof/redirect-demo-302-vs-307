const express = require('express');
const path = require('path');
const app = express();

const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 1. Serve the HTML form page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. Target Endpoint
app.all('/target', (req, res) => {
    const method = req.method;
    
    const data = (req.body && req.body.data) ? req.body.data : 'No data';
    
    console.log(`[TARGET] Arrived via ${method}. Data: "${data}"`);

    res.send(`
        <div style="font-family: sans-serif; padding: 2rem; border: 1px solid #ccc; max-width: 600px; margin: 2rem auto; border-radius: 8px;">
            <h1 style="color: #333;">Destination Reached</h1>
            <p>Method used to arrive here: <strong style="font-size: 1.2em; color: blue;">${method}</strong></p>
            <p>Data received: <strong>${data}</strong></p>
            <hr>
            <a href="/" style="display: inline-block; padding: 10px 20px; background: #333; color: white; text-decoration: none; border-radius: 4px;">Back to Test</a>
        </div>
    `);
});

// 3. 302 Redirect Endpoint
app.all('/redirect-302', (req, res) => {
    console.log(`[302] Received ${req.method} request. Executing 302 redirect...`);
    res.redirect(302, '/target');
});

// 4. 307 Redirect Endpoint
app.all('/redirect-307', (req, res) => {
    console.log(`[307] Received ${req.method} request. Executing 307 redirect...`);
    res.redirect(307, '/target');
});

const server = app.listen(PORT, () => {
    console.log(`✅ Server running successfully at http://localhost:${PORT}`);
});

server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.error(`❌ ERROR: Port ${PORT} is busy.`);
    } else {
        console.error('❌ ERROR: Server failed to start:', e);
    }
});