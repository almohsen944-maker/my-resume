// Removed node-fetch 
// Actually node might not have fetch. I'll use http or sqlite3 directly. 
// Safest is sqlite3 to verify backend 'read' later, but to test server 'write' I should use http.
// I'll use sqlite3 to inject data quickly for frontend verification.

const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const dummyImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='; // Red dot

db.serialize(() => {
    // 1. Update Profile Phone
    db.run("UPDATE profile SET phone = '+1 999 888 7777' WHERE id = 1");

    // 2. Insert Project with Image
    db.run(`INSERT INTO projects (title, description, image, tags) VALUES (?, ?, ?, ?)`,
        ['Test Image Project', 'Project with red dot image', dummyImage, 'Test, Image']);

    console.log("Test data injected.");
});

db.close();
