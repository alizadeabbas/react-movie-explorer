import React from 'react'
import './index.css'

const MovieCard = ({ movies }) => {
    return (
        <article className='movie-card'>
            <div className="movie-card__image-wrapper">
                {movies.poster_path ? (
                    <img
                        src={`https://image.tmdb.org/t/p/w300${movies.poster_path}`}
                        alt={movies.title}
                    />
                ) : (
                    <div className="movie-card__no-image">No poster</div>
                )}
                <span className="movie-card__rating">
                    ⭐ {movies.vote_average?.toFixed(1) || 'N/A'}
                </span>
            </div>

            <div className="movie-card__body">
                <h3 className="movie-card__title">{movies.title}</h3>
                <p className="movie-card__overview">
                    {movies.overview || 'No overview available.'}
                </p>
            </div>
        </article>
    )
}

export default MovieCard;
