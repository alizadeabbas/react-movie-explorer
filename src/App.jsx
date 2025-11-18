import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/header';
import SearchBar from './components/search-bar';
import axios from 'axios';
import MovieList from './components/movie-list';
import Pagination from './components/pagination';

function App() {

  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("new")
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  console.log("search", searchQuery)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/search/movie",
          {
            headers: {
              Authorization: `Bearer ${process.env.REACT_APP_TMDB_TOKEN}`,
            },
            params: {
              query: searchQuery,
              include_adult: false,
              language: "en-US",
              page: page
            }
          }
        );
        setMovies(response.data.results);
        setTotalPages(response.data.total_pages);
      } catch (error) {
        console.error("API error", error);
      }
    };
    fetchMovies();

  }, [searchQuery, page]);

  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [page]);


  const handlePrevPage = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(prev => prev + 1);
    }
  };
  return (
    <div className="app">
      <div className='app-inner'>
        <Header />
        <SearchBar setSearchQuery={setSearchQuery} setPage={setPage} />
        <MovieList movies={movies} />
        <Pagination 
        page={page}
        totalPages={totalPages}
        onPrev={handlePrevPage}
        onNext={handleNextPage}/>
      </div>
    </div>
  );
}

export default App;
