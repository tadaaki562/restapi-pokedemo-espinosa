export default function PokemonCard({ pokemon }) {
  const typeColors = {
    normal: 'bg-gray-400',
    fire: 'bg-red-500',
    water: 'bg-blue-500',
    electric: 'bg-yellow-400',
    grass: 'bg-green-500',
    ice: 'bg-cyan-300',
    fighting: 'bg-red-700',
    poison: 'bg-purple-500',
    ground: 'bg-yellow-600',
    flying: 'bg-indigo-400',
    psychic: 'bg-pink-500',
    bug: 'bg-lime-500',
    rock: 'bg-yellow-800',
    ghost: 'bg-purple-700',
    dragon: 'bg-indigo-700',
    dark: 'bg-gray-800',
    steel: 'bg-gray-500',
    fairy: 'bg-pink-300',
  }

  // Safety check
  if (!pokemon || !pokemon.sprites) {
    return null
  }

  const spriteUrl = pokemon.sprites?.front_default || 
                    pokemon.sprites?.other?.['official-artwork']?.front_default ||
                    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png'

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-4 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group">
      <div className="bg-gray-100 rounded-lg p-4 mb-3">
        <img 
          src={spriteUrl} 
          alt={pokemon.name || 'Pokemon'}
          className="w-full h-32 object-contain group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png'
          }}
        />
      </div>
      
      <div className="text-center">
        <p className="text-gray-500 text-sm font-semibold">
          #{String(pokemon.id || 0).padStart(3, '0')}
        </p>
        <h2 className="text-xl font-bold capitalize text-gray-800 mb-2">
          {pokemon.name || 'Unknown'}
        </h2>
        
        <div className="flex justify-center gap-2 mb-3">
          {pokemon.types?.map((type) => (
            <span 
              key={type.type.name}
              className={`${typeColors[type.type.name] || 'bg-gray-400'} text-white px-3 py-1 rounded-full text-xs font-semibold uppercase`}
            >
              {type.type.name}
            </span>
          )) || <span className="text-gray-400 text-xs">No type</span>}
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="bg-gray-50 rounded p-2">
            <p className="text-gray-500 font-semibold">Height</p>
            <p className="font-bold text-gray-800">
              {pokemon.height ? (pokemon.height / 10) : 0}m
            </p>
          </div>
          <div className="bg-gray-50 rounded p-2">
            <p className="text-gray-500 font-semibold">Weight</p>
            <p className="font-bold text-gray-800">
              {pokemon.weight ? (pokemon.weight / 10) : 0}kg
            </p>
          </div>
          <div className="bg-gray-50 rounded p-2">
            <p className="text-gray-500 font-semibold">Abilities</p>
            <p className="font-bold text-gray-800">
              {pokemon.abilities?.length || 0}
            </p>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-600 font-semibold mb-1">
            Base Stats
          </p>
          <div className="space-y-1">
            {pokemon.stats?.slice(0, 3).map((stat) => (
              <div key={stat.stat.name} className="flex items-center gap-2">
                <span className="text-xs text-gray-600 w-16 text-left capitalize">
                  {stat.stat.name.replace('-', ' ')}
                </span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-yellow-500 h-2 rounded-full"
                    style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                  ></div>
                </div>
                <span className="text-xs font-bold text-gray-700 w-8 text-right">
                  {stat.base_stat}
                </span>
              </div>
            )) || <p className="text-gray-400 text-xs">No stats available</p>}
          </div>
        </div>
      </div>
    </div>
  )
}