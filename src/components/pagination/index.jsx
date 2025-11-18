import React from 'react'
import "./index.css"

const Pagination = ({ page, totalPages, onPrev, onNext }) => {
    if (!totalPages || totalPages <= 1) return null;
    return (
        <div className='pagination'>
            <button onClick={onPrev} disabled={page === 1}>Prev</button>

            <span className='pagination-info'>
                Page {page}/ {totalPages}
            </span>

            <button onClick={onNext} disabled={page === totalPages}>Next</button>

        </div>
    )
}

export default Pagination;