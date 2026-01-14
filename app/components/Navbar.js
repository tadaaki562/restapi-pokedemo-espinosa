export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-xl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <div className="w-8 h-8 bg-red-600 rounded-full border-4 border-white"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold">Pokédex</h1>
              <p className="text-red-100 text-sm">Generation 1 - Kanto Region</p>
            </div>
          </div>
          
          
          <div className="hidden md:block">
            <p className="text-white text-lg font-semibold">By Chlyde Christian Espinosa</p>
          </div>
          
          <div className="hidden md:block">
            <p className="text-red-100 text-sm">All 151 Pokémon</p>
          </div>
        </div>
      </div>
    </nav>
  )
}