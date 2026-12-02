import { useState } from 'react'

const livrosIniciais = [
  { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', genero: 'Romance', disponivel: true },
  { id: 2, titulo: 'Orgulho e Preconceito', autor: 'Jane Austen', genero: 'Romance', disponivel: true },
  { id: 3, titulo: 'O Hobbit', autor: 'J. R. R. Tolkien', genero: 'Fantasia', disponivel: true },
  { id: 4, titulo: 'Harry Potter', autor: 'J. K. Rowling', genero: 'Fantasia', disponivel: true },
  { id: 5, titulo: 'Duna', autor: 'Frank Herbert', genero: 'Ficção científica', disponivel: true },
  { id: 6, titulo: '1984', autor: 'George Orwell', genero: 'Ficção científica', disponivel: true },
  { id: 7, titulo: 'O Iluminado', autor: 'Stephen King', genero: 'Suspense', disponivel: true },
  { id: 8, titulo: 'Sherlock Holmes', autor: 'Arthur Conan Doyle', genero: 'Suspense', disponivel: true },
  { id: 9, titulo: 'O Diário de Anne Frank', autor: 'Anne Frank', genero: 'História', disponivel: true },
  { id: 10, titulo: 'Sapiens', autor: 'Yuval Noah Harari', genero: 'História', disponivel: true },
]

function App() {
  const [livros, setLivros] = useState(livrosIniciais)
  const [busca, setBusca] = useState('')
  const [genero, setGenero] = useState('Todos')
  const [email, setEmail] = useState('')
  const [reservas, setReservas] = useState([])

  function alterarDisponibilidade(id) {
    setLivros(livros.map((livro) =>
      livro.id === id
        ? { ...livro, disponivel: !livro.disponivel }
        : livro
    ))
  }

  function reservarLivro(livro) {
    if (!email.includes('@')) {
      alert('Digite um e-mail válido.')
      return
    }

    if (!livro.disponivel) {
      alert('Este livro não está disponível.')
      return
    }

    setReservas([...reservas, { titulo: livro.titulo, email }])
    setEmail('')
    alert('Reserva registrada com sucesso!')
  }

  const livrosFiltrados = livros.filter((livro) => {
    const correspondeBusca =
      livro.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      livro.autor.toLowerCase().includes(busca.toLowerCase())

    const correspondeGenero =
      genero === 'Todos' || livro.genero === genero

    return correspondeBusca && correspondeGenero
  })

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Biblioteca Digital
        </h1>
        <p className="mt-2 text-gray-600">
          Consulte e gerencie os livros da biblioteca.
        </p>
      </header>

      <main>
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          Nosso acervo
        </h2>

        <div className="mb-6 flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="Buscar livro ou autor..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="rounded-lg border bg-white p-3"
          />

          <select
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            className="rounded-lg border bg-white p-3"
          >
            <option>Todos</option>
            <option>Romance</option>
            <option>Fantasia</option>
            <option>Ficção científica</option>
            <option>Suspense</option>
            <option>História</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {livrosFiltrados.map((livro) => (
            <div key={livro.id} className="rounded-lg bg-white p-5 shadow">
              <h3 className="text-lg font-bold text-gray-800">
                {livro.titulo}
              </h3>

              <p className="mt-2 text-gray-600">{livro.autor}</p>
              <p className="mt-2 text-sm text-blue-600">{livro.genero}</p>

              <p className={`mt-3 font-semibold ${
                livro.disponivel ? 'text-green-600' : 'text-red-600'
              }`}>
                {livro.disponivel ? 'Disponível' : 'Emprestado'}
              </p>

              <button
                onClick={() => alterarDisponibilidade(livro.id)}
                className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white"
              >
                {livro.disponivel ? 'Emprestar' : 'Devolver'}
              </button>

              <div className="mt-4">
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border p-2"
                />

                <button
                  onClick={() => reservarLivro(livro)}
                  className="mt-2 w-full rounded-lg bg-purple-600 px-4 py-2 text-white"
                >
                  Reservar livro
                </button>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-10 rounded-lg bg-white p-5 shadow">
          <h2 className="mb-4 text-xl font-bold">Reservas registradas</h2>

          {reservas.length === 0 ? (
            <p className="text-gray-600">Nenhuma reserva registrada.</p>
          ) : (
            reservas.map((reserva, index) => (
              <div key={index} className="mb-2 border-b py-2">
                <p><strong>Livro:</strong> {reserva.titulo}</p>
                <p><strong>E-mail:</strong> {reserva.email}</p>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App