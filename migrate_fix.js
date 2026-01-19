const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    console.log("Adding missing columns...");
    db.run("ALTER TABLE skills ADD COLUMN percent INTEGER", (err) => {
        if (err) {
            if (err.message.includes('duplicate column')) {
                console.log("Column percent already exists.");
            } else {
                console.error("Error adding percent to skills:", err.message);
            }
        } else {
            console.log("Added percent to skills.");
        }
    });
});

db.close(() => console.log("Fix Migration finished."));
