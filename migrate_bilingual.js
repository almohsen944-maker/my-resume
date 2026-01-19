const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const tables = {
    profile: ['name_ar', 'title_ar', 'bio_ar', 'location_ar'],
    skills: ['name_ar', 'category_ar'],
    projects: ['title_ar', 'description_ar', 'tags_ar'],
    experience: ['title_ar', 'company_ar', 'date_ar', 'description_ar']
};

db.serialize(() => {
    console.log("Starting bilingual migration...");

    for (const [table, columns] of Object.entries(tables)) {
        columns.forEach(col => {
            db.run(`ALTER TABLE ${table} ADD COLUMN ${col} TEXT`, (err) => {
                if (err) {
                    if (err.message.includes('duplicate column')) {
                        console.log(`Column ${col} already exists in ${table}.`);
                    } else {
                        console.error(`Error adding ${col} to ${table}:`, err.message);
                    }
                } else {
                    console.log(`Added ${col} to ${table}.`);
                }
            });
        });
    }
});

db.close(() => console.log("Migration finished."));
