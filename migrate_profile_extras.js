const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    console.log("Adding about_text and availability columns to profile...");

    const columns = [
        "ALTER TABLE profile ADD COLUMN about_text TEXT",
        "ALTER TABLE profile ADD COLUMN about_text_ar TEXT",
        "ALTER TABLE profile ADD COLUMN availability TEXT",
        "ALTER TABLE profile ADD COLUMN availability_ar TEXT"
    ];

    columns.forEach(query => {
        db.run(query, (err) => {
            if (err && !err.message.includes('duplicate column')) {
                console.error("Error running query:", query, err.message);
            }
        });
    });
});

db.close(() => console.log("Profile Migration finished."));
