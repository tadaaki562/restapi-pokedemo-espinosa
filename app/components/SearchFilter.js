"use client"

export default function SearchFilter({ 
  searchTerm, 
  setSearchTerm, 
  selectedType, 
  setSelectedType,
  sortBy,
  setSortBy 
}) {
  const types = [
    'all', 'normal', 'fire', 'water', 'electric', 'grass', 'ice',
    'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
  ]

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Search Pokémon
          </label>
          <input
            type="text"
            placeholder="Enter name or number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500 transition-colors text-gray-900 placeholder-gray-500"
          />
        </div>

        {/* Filter by Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Filter by Type
          </label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500 transition-colors capitalize text-gray-900"
          >
            {types.map((type) => (
              <option key={type} value={type} className="capitalize text-gray-900">
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500 transition-colors text-gray-900"
          >
            <option value="id" className="text-gray-900">Pokédex Number</option>
            <option value="name" className="text-gray-900">Name (A-Z)</option>
            <option value="height" className="text-gray-900">Height</option>
            <option value="weight" className="text-gray-900">Weight</option>
          </select>
        </div>
      </div>
    </div>
  )
}