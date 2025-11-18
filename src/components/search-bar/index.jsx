import React, { useState } from 'react'
import "./index.css"

const SearchBar = ({ setSearchQuery, setPage }) => {

    const [inputData, setInputData] = useState("")

    const handleSearch = () => {
        const trimmed = inputData.trim();
        if (!trimmed) return;
        setSearchQuery(trimmed);
        setInputData("");
        setPage(1);
    }
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <div className='search-bar'>
            <input
                type='text'
                placeholder="Search for a movie..."
                value={inputData}
                onChange={(e) => (setInputData(e.target.value))}
                onKeyDown={handleKeyDown} />
            <button onClick={handleSearch}>Search</button>
        </div>
    )
}

export default SearchBar;