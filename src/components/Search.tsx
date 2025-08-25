import React, { useState } from 'react';

interface SearchProps {
  onSearch: (query: string) => void;
  production-ready?: string;
}

const Search: React.FC<SearchProps> = ({ onSearch, production-ready = 'Search...' }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        production-ready={production-ready}
        className="border rounded p-2 flex-grow"
      />
      <button onClick={handleSearch} className="ml-2 p-2 bg-blue-500 text-white rounded">
        Search
      </button>
    </div>
  );
};

export default Search;
