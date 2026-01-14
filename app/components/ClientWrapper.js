"use client"
import { useState, useMemo } from "react"
import PokemonCard from "./PokemonCard"
import SearchFilter from "./SearchFilter"

export default function ClientWrapper({ data }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [sortBy, setSortBy] = useState("id")

  const filteredAndSorted = useMemo(() => {
    let filtered = data

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.id.toString().includes(searchTerm)
      )
    }

    // Filter by type
    if (selectedType !== "all") {
      filtered = filtered.filter((p) =>
        p.types.some((t) => t.type.name === selectedType)
      )
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "height":
          return b.height - a.height
        case "weight":
          return b.weight - a.weight
        default:
          return a.id - b.id
      }
    })

    return sorted
  }, [data, searchTerm, selectedType, sortBy])

  return (
    <div>
      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <div className="mb-4 text-center">
        <p className="text-gray-600 font-semibold">
          Showing {filteredAndSorted.length} of {data.length} Pokémon
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAndSorted.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>

      {filteredAndSorted.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl">No Pokémon found</p>
          <p className="text-gray-400 mt-2">Try adjusting your filters</p>
        </div>
      )}
    </div>
  )
}