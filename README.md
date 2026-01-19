# Dynamic Portfolio

<function_calls>

Portfolio website with dynamic content management and theme switching.

## Installation

```bash
npm install
```

## Running the Server

### Standard Start
```bash
npm start
```

### Developer Mode (Auto-restart on change)
```bash
npm run dev
```

### Alternative Method (Direct Node)
If you encounter execution policy errors:
```bash
node server.js
```

Then open your browser to:
- **Main Site**: http://localhost:3000/index.html
- **Landing Page**: http://localhost:3000/landing.html
- **Admin Panel**: http://localhost:3000/admin.html

## Features

- ✅ Dark/Light theme toggle with persistence
- ✅ Dynamic content from SQLite database
- ✅ Admin dashboard for managing:
  - Profile information
  - Skills and technologies
  - Project portfolio
  - Work experience
- ✅ Bilingual support (Arabic/English)
- ✅ Responsive design

## Database

The SQLite database (`database.sqlite`) is automatically created and seeded with initial data on first run.

## Tech Stack

- **HTML**: Structure of the website (`index.html`, `admin.html`).
- **CSS**: Styling using Vanilla CSS (located in `css/` directory).
- **JavaScript**:
  - **Frontend**: Handles interactivity and API calls (located in `js/` directory).
  - **Backend**: Node.js with Express framework (handled in `server.js`).
- **Database**: SQLite3 for managing data (`database.sqlite`).
