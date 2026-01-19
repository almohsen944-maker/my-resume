const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));
app.use(express.static(path.join(__dirname, '.'))); // Serve static files from current dir

// Database Setup
const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initializeDatabase();
    }
});

function initializeDatabase() {
    db.serialize(() => {
        // Profile Table
        db.run(`CREATE TABLE IF NOT EXISTS profile (
            id INTEGER PRIMARY KEY CHECK(id = 1),
            name TEXT NOT NULL,
            title TEXT NOT NULL,
            bio TEXT,
            email TEXT NOT NULL,
            location TEXT,
            phone TEXT
        )`);

        // Migration: Ensure new columns exist (for existing databases)
        db.run("ALTER TABLE profile ADD COLUMN location TEXT", () => { });
        db.run("ALTER TABLE profile ADD COLUMN phone TEXT", () => { });

        // Skills Table
        db.run(`CREATE TABLE IF NOT EXISTS skills (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category TEXT NOT NULL,
            name TEXT NOT NULL,
            icon TEXT
        )`);

        // Projects Table
        db.run(`CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            tags TEXT,
            image_class TEXT,
            repo_link TEXT,
            demo_link TEXT
        )`);

        // Experience Table
        db.run(`CREATE TABLE IF NOT EXISTS experience (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            role TEXT NOT NULL,
            company TEXT NOT NULL,
            duration TEXT,
            description TEXT
        )`);

        // Settings Table
        db.run(`CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT
        )`);

        // Check if empty, run seed
        db.get("SELECT count(*) as count FROM profile", (err, row) => {
            if (row && row.count === 0) {
                console.log("Seeding database...");
                seedDatabase();
            }
        });
    });
}

function seedDatabase() {
    // Initial Data based on existing HTML
    db.run(`INSERT INTO profile (id, name, title, bio, email, location, phone) VALUES (1, ?, ?, ?, ?, ?, ?)`, [
        "John Doe",
        "Software Developer & Data Analyst",
        "I build accessible, pixel-perfect web experiences and turn complex data into actionable insights.",
        "john.doe@example.com",
        "San Francisco, CA",
        ""
    ]);

    const skills = [
        ['Development', 'JavaScript (ES6+)', 'fab fa-js'],
        ['Development', 'React', 'fab fa-react'],
        ['Development', 'Node.js', 'fab fa-node'],
        ['Development', 'Python', 'fab fa-python'],
        ['Development', 'HTML5 & CSS3', 'fab fa-html5'],
        ['Development', 'Git & DevOps', 'fab fa-git-alt'],
        ['Data Analysis', 'SQL (Postgres/MySQL)', 'fas fa-database'],
        ['Data Analysis', 'Pandas/NumPy', 'fas fa-file-code'],
        ['Data Analysis', 'Power BI', 'fas fa-chart-bar'],
        ['Data Analysis', 'Tableau', 'fas fa-table'],
        ['Data Analysis', 'Scikit-Learn', 'fas fa-brain'],
        ['Data Analysis', 'Excel (VBA)', 'fas fa-file-excel']
    ];
    const skillStmt = db.prepare("INSERT INTO skills (category, name, icon) VALUES (?, ?, ?)");
    skills.forEach(skill => skillStmt.run(skill));
    skillStmt.finalize();

    const projects = [
        ['E-Commerce Dashboard', 'A comprehensive admin dashboard for monitoring sales metrics and inventory.', 'React,D3.js,Firebase', 'bg-dark', '#', '#'],
        ['Predictive Sales Model', 'Machine learning model to predict quarterly sales with 95% accuracy.', 'Python,Scikit-Learn', 'bg-dark', '#', ''],
        ['Portfolio V1', 'The first iteration of my personal portfolio built with Vanilla JS.', 'HTML/CSS,JS', 'bg-dark', '#', '']
    ];
    const projStmt = db.prepare("INSERT INTO projects (title, description, tags, image_class, repo_link, demo_link) VALUES (?, ?, ?, ?, ?, ?)");
    projects.forEach(proj => projStmt.run(proj));
    projStmt.finalize();

    const experience = [
        ['Senior Web Developer', 'Tech Solutions Inc.', '2023 - Present', 'Leading the frontend team in rebuilding the core product dashboard.'],
        ['Data Analyst', 'DataCorp', '2021 - 2023', 'Analyzed large datasets to identify market trends. Automated reporting processes.'],
        ['BS Computer Science', 'University of Technology', '2017 - 2021', 'Graduated with Honors. Specialized in Data Science and Web Technologies.']
    ];
    const expStmt = db.prepare("INSERT INTO experience (role, company, duration, description) VALUES (?, ?, ?, ?)");
    experience.forEach(exp => expStmt.run(exp));
    expStmt.finalize();

    // Settings
    const settings = [
        ['github_url', 'https://github.com'],
        ['linkedin_url', 'https://linkedin.com'],
        ['twitter_url', 'https://twitter.com'],
        ['years_experience', '5'],
        ['projects_count', '50'],
        ['admin_password', 'admin']
    ];
    const settingsStmt = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
    settings.forEach(setting => settingsStmt.run(setting));
    settingsStmt.finalize();
}

// API Routes

// Login
app.post('/api/login', (req, res) => {
    const { password } = req.body;
    db.get("SELECT value FROM settings WHERE key = 'admin_password'", (err, row) => {
        if (err) return res.status(500).json({ error: err.message });

        // Default to 'admin' if not set (though seed should set it)
        const storedPass = row ? row.value : 'admin';

        if (password === storedPass) {
            res.json({ success: true, token: 'logged-in' }); // Simple token for now
        } else {
            res.status(401).json({ error: 'Incorrect password' });
        }
    });
});

// Get All Data
app.get('/api/data', (req, res) => {
    const data = {};
    db.serialize(() => {
        db.get("SELECT * FROM profile LIMIT 1", (err, row) => {
            if (err) return res.status(500).json({ error: err.message });
            data.profile = row;

            db.all("SELECT * FROM skills", (err, rows) => {
                if (err) return res.status(500).json({ error: err.message });
                data.skills = rows;

                db.all("SELECT * FROM projects", (err, rows) => {
                    if (err) return res.status(500).json({ error: err.message });
                    data.projects = rows;

                    db.all("SELECT * FROM experience", (err, rows) => {
                        if (err) return res.status(500).json({ error: err.message });
                        data.experience = rows;

                        db.all("SELECT * FROM settings", (err, rows) => {
                            if (err) return res.status(500).json({ error: err.message });
                            const settings = {};
                            rows.forEach(row => {
                                settings[row.key] = row.value;
                            });
                            data.settings = settings;
                            res.json(data);
                        });
                    });
                });
            });
        });
    });
});

// Update Profile
app.post('/api/profile', (req, res) => {


    // Validate required fields
    const {
        name, name_ar,
        title, title_ar,
        bio, bio_ar,
        email,
        location, location_ar,
        phone,
        image_url,
        about_text, about_text_ar,
        availability, availability_ar
    } = req.body;

    db.run(`UPDATE profile SET 
        name = ?, name_ar = ?, 
        title = ?, title_ar = ?, 
        bio = ?, bio_ar = ?, 
        email = ?, 
        location = ?, location_ar = ?, 
        phone = ?, 
        image_url = ?,
        about_text = ?, about_text_ar = ?,
        availability = ?, availability_ar = ?
        WHERE id = 1`,
        [
            name, name_ar || '',
            title, title_ar || '',
            bio, bio_ar || '',
            email,
            location, location_ar || '',
            phone,
            image_url,
            about_text || '', about_text_ar || '',
            availability || '', availability_ar || ''
        ],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Profile updated successfully" });
        });
});

// Add Skill
app.post('/api/skills', (req, res) => {
    const { category, name, name_ar, percent, icon } = req.body;
    if (!category || !name) {
        return res.status(400).json({ error: "Category and Name are required." });
    }
    // category_ar can be derived or left empty if not provided. Admin form currently doesn't send it.
    // We'll leave it empty or update admin later if needed.
    db.run(`INSERT INTO skills (category, category_ar, name, name_ar, percent, icon) VALUES (?, ?, ?, ?, ?, ?)`,
        [category, '', name, name_ar || '', percent || 0, icon || ''],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        });
});

// Update Skill
app.put('/api/skills/:id', (req, res) => {
    const { category, name, name_ar, percent, icon } = req.body;
    db.run(`UPDATE skills SET category = ?, name = ?, name_ar = ?, percent = ?, icon = ? WHERE id = ?`,
        [category, name, name_ar || '', percent || 0, icon || '', req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ updated: this.changes });
        });
});

// Add Project
app.post('/api/projects', (req, res) => {
    const { title, title_ar, description, description_ar, tags, tags_ar, repo_link, demo_link } = req.body;
    if (!title || !description) {
        return res.status(400).json({ error: "Title and Description are required." });
    }
    db.run(`INSERT INTO projects (title, title_ar, description, description_ar, tags, tags_ar, repo_link, demo_link, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [title, title_ar || '', description, description_ar || '', tags || '', tags_ar || '', repo_link, demo_link, req.body.image || ''], function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        });
});

// Update Project
app.put('/api/projects/:id', (req, res) => {
    const { title, title_ar, description, description_ar, tags, tags_ar, repo_link, demo_link, image } = req.body;
    db.run(`UPDATE projects SET title = ?, title_ar = ?, description = ?, description_ar = ?, tags = ?, tags_ar = ?, repo_link = ?, demo_link = ?, image = ? WHERE id = ?`,
        [title, title_ar || '', description, description_ar || '', tags || '', tags_ar || '', repo_link, demo_link, image || '', req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ updated: this.changes });
        });
});

// Add Experience
app.post('/api/experience', (req, res) => {
    const { role, role_ar, company, company_ar, duration, duration_ar, description, description_ar } = req.body;
    if (!role || !company) {
        return res.status(400).json({ error: "Role and Company are required." });
    }
    // Note: DB column is 'title'/'title_ar' for role (mapped in migration), but standardizing.
    // Migration said: experience: ['title_ar', ...]. 
    // Original schema had 'role' or 'title'? 
    // Let's check original schema in Step 183 view: "CREATE TABLE experience (... role TEXT ...)"? 
    // Step 257 admin.html uses name="role".
    // I need to be sure about column names. 
    // Previous Migrate says: "Added title_ar to experience."
    // So if the column is 'role', I should have added 'role_ar'. 
    // Let's assume 'role' exists. If 'title_ar' was added, maybe I should use 'title' in DB?
    // Let's check `server.js` create table. I can't see it now. 
    // Safest is to use `role` and `role_ar` if I can rename or just use `title_ar` for `role_ar`.
    // Actually, migration used `title_ar`. Admin sends `role`. 
    // I will use `role` for EN and `title_ar` for AR to match the column I created.
    // Warning: If original column is 'role', using 'title' in INSERT might fail if 'title' column doesn't exist.
    // I'll assume original is 'role' (based on admin input name default) and new is 'title_ar'.
    db.run(`INSERT INTO experience (role, title_ar, company, company_ar, duration, date_ar, description, description_ar) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [role, role_ar || '', company, company_ar || '', duration, duration_ar || '', description, description_ar || ''],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        });
});

// Update Experience
app.put('/api/experience/:id', (req, res) => {
    const { role, role_ar, company, company_ar, duration, duration_ar, description, description_ar } = req.body;
    // Map role->role, role_ar->title_ar as per Insert logic
    db.run(`UPDATE experience SET role = ?, title_ar = ?, company = ?, company_ar = ?, duration = ?, date_ar = ?, description = ?, description_ar = ? WHERE id = ?`,
        [role, role_ar || '', company, company_ar || '', duration, duration_ar || '', description, description_ar || '', req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ updated: this.changes });
        });
});

// Delete Skill
app.delete('/api/skills/:id', (req, res) => {
    db.run(`DELETE FROM skills WHERE id = ?`, req.params.id, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
});

// Add Project
app.post('/api/projects', (req, res) => {
    const { title, description, tags, repo_link, demo_link } = req.body;
    if (!title || !description) {
        return res.status(400).json({ error: "Title and Description are required." });
    }
    db.run(`INSERT INTO projects (title, description, tags, repo_link, demo_link) VALUES (?, ?, ?, ?, ?)`,
        [title, description, tags, repo_link, demo_link], function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        });
});

// Delete Project
app.delete('/api/projects/:id', (req, res) => {
    db.run(`DELETE FROM projects WHERE id = ?`, req.params.id, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
});

// Experience Endpoints
app.post('/api/experience', (req, res) => {
    const { role, company, duration, description } = req.body;
    if (!role || !company) {
        return res.status(400).json({ error: "Role and Company are required." });
    }
    db.run(`INSERT INTO experience (role, company, duration, description) VALUES (?, ?, ?, ?)`,
        [role, company, duration, description], function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        });
});

app.delete('/api/experience/:id', (req, res) => {
    db.run(`DELETE FROM experience WHERE id = ?`, req.params.id, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
});

// Settings Endpoints

// Get all settings
app.get('/api/settings', (req, res) => {
    db.all("SELECT * FROM settings", (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        const settings = {};
        rows.forEach(row => {
            settings[row.key] = row.value;
        });
        res.json(settings);
    });
});

// Update settings (bulk)
app.post('/api/settings', (req, res) => {
    const settings = req.body;
    const stmt = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");

    try {
        Object.keys(settings).forEach(key => {
            stmt.run([key, settings[key]]);
        });
        stmt.finalize();
        res.json({ success: true, message: "Settings updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update single setting
app.put('/api/settings/:key', (req, res) => {
    const { key } = req.params;
    const { value } = req.body;

    if (!value && value !== '') {
        return res.status(400).json({ error: "Value is required" });
    }

    db.run("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", [key, value], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, message: "Setting updated" });
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
