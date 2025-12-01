MkulimaConnect This is a farmer support app that enables equipment sharing among farmers across Kenya. It features farmer profiles, a public equipment marketplace, and an articles section that aggregates news from multiple RSS feeds.

Features

Farmers They register using email/password Each farmer can view and edit only their own profile locally
Equipment Public listings of farming equipment with in-built browser GPS feature Owners can create, update and delete their own listings
Articles Aggregates farming news from multiple RSS feeds
Tech Stack Frontend: HTML, CSS, JavaScript Backend: Node.js, Express, RSS Parser Database: Firebase Firestore Authentication: Firebase Authentication

Installation & Setup (Local)

Clone the repo git clone https://github.com/maimunaxx/MkulimaConnect-webapp.git cd MkulimaConnect

Install backend dependencies cd functions npm install

Run backend locally node index.js

This will start the Express server on http://localhost:5000/api/articles.

Open frontend Open index.html in your browser. Make sure the articles.js file points to your local backend: const res = await fetch("http://localhost:5000/api/articles"); Usage Notes

The app works fully locally without deployment.

RSS articles are fetched from the feeds listed in backend/index.js.
