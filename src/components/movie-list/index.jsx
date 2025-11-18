import React from 'react'
import MovieCard from '../movie-card';
import './index.css'

const MovieList = ({ movies }) => {
  return (
    <div className='movie-list'>
      {movies.map(item =>
        <MovieCard key={item.id} movies={item} />
      )}
    </div>
  )
}

export default MovieList;
