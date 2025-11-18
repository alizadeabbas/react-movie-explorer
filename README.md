# Movie Explorer 🎬

A simple React application to search movies using the [TMDB (The Movie Database) API](https://www.themoviedb.org/).  
The app supports:

- 🔍 Searching movies by keyword  
- 📄 Pagination between result pages  
- 🎴 Displaying poster, rating and overview for each movie  

This project is built as a **portfolio/demo project** to practice React fundamentals.

---

## 🚀 Live Demo (optional)

> If you deploy the project (Netlify, Vercel, etc.), add the link here.

---

## 🛠 Tech Stack

- **React**
- **Axios**
- **TMDB API**
- **CSS**

---

## 📦 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
npm install
# or
yarn install

🔑 Environment Variables

This project uses a TMDB API token.

Create a .env file in the root directory:

REACT_APP_TMDB_TOKEN=your_tmdb_token_here

🔐 Note about the API token

Normally, API keys and tokens should NOT be committed to a public repository.

However:

This is a frontend-only portfolio project

TMDB API tokens are designed to be shown publicly

This project intentionally keeps the .env visible so the app works immediately without setup

For best practices, you may instead:

Add .env to .gitignore

Create .env.example:

REACT_APP_TMDB_TOKEN=WRITE_YOUR_TOKEN_HERE

▶️ Run the development server
npm start
# or
yarn start


The app will run at:

http://localhost:3000

🔍 Features
🔎 Movie Search

Type a keyword (e.g. “Matrix”, “Avatar”) and the app will fetch matching movies from TMDB.

📄 Pagination

Use Next / Prev buttons to browse through pages.

Under the hood:

const [page, setPage] = useState(1);

useEffect(() => {
  // axios request with { page }
}, [searchQuery, page]);

🎴 Movie Cards

Each movie card displays:

Title

Poster image

IMDB-like vote average

Short overview

📂 Project Structure (simplified)
src/
  components/
    header/
    search-bar/
    movie-list/
    movie-card/
    pagination/
  App.jsx
  App.css

🔮 Possible Improvements

Add loading & error states

Add filters (year, rating, language)

Add movie detail page

Add dark/light theme toggle
