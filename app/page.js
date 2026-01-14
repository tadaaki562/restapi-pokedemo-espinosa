import Navbar from "./components/Navbar"
import ClientWrapper from "./components/ClientWrapper"

async function fetchPokemon(limit = 151) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`)
  const list = await res.json()

  const detailed = await Promise.all(
    list.results.map(async (p) => {
      const res = await fetch(p.url)
      return res.json()
    })
  )

  return detailed
}

export default async function Page() {
  const data = await fetchPokemon(151)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <ClientWrapper data={data} />
      </main>
    </div>
  )
}