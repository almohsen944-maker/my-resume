const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    console.log("Starting migration...");

    // Attempt to add image_url column
    db.run("ALTER TABLE profile ADD COLUMN image_url TEXT", (err) => {
        if (err) {
            console.log("Column image_url might already exist or error:", err.message);
        } else {
            console.log("Successfully added image_url column.");
        }
    });

    // Attempt to add location/phone just in case
    db.run("ALTER TABLE profile ADD COLUMN location TEXT", (err) => {
        if (err) console.log("Column location check:", err.message);
    });
    db.run("ALTER TABLE profile ADD COLUMN phone TEXT", (err) => {
        if (err) console.log("Column phone check:", err.message);
    });

    console.log("Migration attempts finished.");
});

db.close();
