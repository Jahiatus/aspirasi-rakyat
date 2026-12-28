# Suara Rakyat

Suara Rakyat is a simple Indonesian public-aspiration website for learning HTML, CSS, JavaScript, and browser database concepts.

## Purpose

This project demonstrates:

- A static multi-section public website
- Form validation and anonymous submissions
- Search and filtering
- Aspiration support counters
- Live summary and category statistics
- Browser data storage with Supabase
- Separation of HTML, CSS, JavaScript, and database code

## Run the Website

From the project folder, start a local server:

```bash
python3 -m http.server 4173
```

Open:

```text
http://localhost:4173/
```

## Project Structure

```text
.
├── index.html
├── README.md
└── html/
    ├── css/
    │   └── ar.css
    └── js/
        ├── ar.js
        ├── database.js
        └── tailwind.config.js
```

## Database

Data disimpan di Supabase. Jalankan `schema.sql` di SQL Editor, lalu isi URL dan publishable key di `html/js/database.js`.

## Tech

- HTML
- Tailwind CSS CDN
- Vanilla JavaScript
- Supabase
- Phosphor Icons
