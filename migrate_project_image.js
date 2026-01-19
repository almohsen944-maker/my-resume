const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    console.log("Adding image column to projects...");
    db.run("ALTER TABLE projects ADD COLUMN image TEXT", (err) => {
        if (err) {
            if (err.message.includes('duplicate column')) {
                console.log("Column image already exists in projects.");
            } else {
                console.error("Error adding image to projects:", err.message);
            }
        } else {
            console.log("Added image to projects.");
        }
    });
});

db.close(() => console.log("Project Image Migration finished."));
