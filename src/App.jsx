import { useState, useEffect } from 'react'

const observadores = []

function adicionarObservador(funcao) {
  observadores.push(funcao)

  return () => {
    const indice = observadores.indexOf(funcao)
    if (indice !== -1) observadores.splice(indice, 1)
  }
}

function notificar(mensagem) {
  observadores.forEach((funcao) => funcao(mensagem))
}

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
  const [atividades, setAtividades] = useState([])
  const [escuro, setEscuro] = useState(false)
  const [consultando, setConsultando] = useState(false)
  const [resultado, setResultado] = useState('')

  useEffect(() => {
    const cancelar = adicionarObservador((mensagem) => {
      setAtividades((lista) => [mensagem, ...lista])
    })

    return cancelar
  }, [])

  function alterarDisponibilidade(livro) {
    setLivros((lista) => lista.map((item) =>
      item.id === livro.id
        ? { ...item, disponivel: !item.disponivel }
        : item
    ))

    notificar(
      livro.disponivel
        ? `Livro "${livro.titulo}" emprestado.`
        : `Livro "${livro.titulo}" devolvido.`
    )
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

    setReservas((lista) => [...lista, { titulo: livro.titulo, email }])
    notificar(`Reserva registrada: ${livro.titulo}.`)
    setEmail('')
    alert('Reserva registrada com sucesso!')
  }

  function consultarDisponibilidade(livro) {
    setConsultando(true)
    setResultado('Consultando disponibilidade...')

    setTimeout(() => {
      const atual = livros.find((item) => item.id === livro.id)

      setResultado(
        atual.disponivel
          ? `${livro.titulo} está disponível.`
          : `${livro.titulo} está emprestado.`
      )

      notificar(`Consulta realizada: ${livro.titulo}.`)
      setConsultando(false)
    }, 1500)
  }

  const livrosFiltrados = livros.filter((livro) => {
    const correspondeBusca =
      livro.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      livro.autor.toLowerCase().includes(busca.toLowerCase())

    const correspondeGenero =
      genero === 'Todos' || livro.genero === genero

    return correspondeBusca && correspondeGenero
  })

  const fundo = escuro
    ? 'bg-gray-950 text-white'
    : 'bg-gray-100 text-gray-900'

  const cartao = escuro
    ? 'bg-gray-800 text-white'
    : 'bg-white text-gray-900'

  const campo = escuro
    ? 'border-gray-600 bg-gray-700 text-white'
    : 'border-gray-300 bg-white text-gray-900'

  return (
    <div className={`min-h-screen p-5 sm:p-8 ${fundo}`}>
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Biblioteca Digital</h1>
          <p className="mt-2 opacity-70">
            Consulte e gerencie os livros da biblioteca.
          </p>
        </div>

        <button
          onClick={() => setEscuro(!escuro)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          {escuro ? 'Tema claro' : 'Tema escuro'}
        </button>
      </header>

      <main>
        <h2 className="mb-4 text-xl font-semibold">Nosso acervo</h2>

        <div className="mb-6 flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="Buscar livro ou autor..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className={`rounded-lg border p-3 ${campo}`}
          />

          <select
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            className={`rounded-lg border p-3 ${campo}`}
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
            <div key={livro.id} className={`rounded-lg p-5 shadow ${cartao}`}>
              <h3 className="text-lg font-bold">{livro.titulo}</h3>
              <p className="mt-2 opacity-70">{livro.autor}</p>
              <p className="mt-2 text-sm text-blue-500">{livro.genero}</p>

              <p className={`mt-3 font-semibold ${
                livro.disponivel ? 'text-green-500' : 'text-red-500'
              }`}>
                {livro.disponivel ? 'Disponível' : 'Emprestado'}
              </p>

              <button
                onClick={() => alterarDisponibilidade(livro)}
                className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white"
              >
                {livro.disponivel ? 'Emprestar' : 'Devolver'}
              </button>

              <button
                onClick={() => consultarDisponibilidade(livro)}
                disabled={consultando}
                className="mt-2 w-full rounded-lg bg-gray-600 px-4 py-2 text-white disabled:opacity-50"
              >
                Consultar disponibilidade
              </button>

              <div className="mt-4">
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full rounded-lg border p-2 ${campo}`}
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

        {resultado && (
          <p className="mt-4 rounded-lg bg-blue-100 p-3 text-blue-900">
            {resultado}
          </p>
        )}

        <section className={`mt-10 rounded-lg p-5 shadow ${cartao}`}>
          <h2 className="mb-4 text-xl font-bold">Reservas registradas</h2>

          {reservas.length === 0 ? (
            <p className="opacity-70">Nenhuma reserva registrada.</p>
          ) : (
            reservas.map((reserva, index) => (
              <div key={index} className="mb-2 border-b py-2">
                <p><strong>Livro:</strong> {reserva.titulo}</p>
                <p><strong>E-mail:</strong> {reserva.email}</p>
              </div>
            ))
          )}
        </section>

        <section className={`mt-6 rounded-lg p-5 shadow ${cartao}`}>
          <h2 className="mb-4 text-xl font-bold">Painel de atividades</h2>

          {atividades.length === 0 ? (
            <p className="opacity-70">Nenhuma atividade registrada.</p>
          ) : (
            atividades.map((atividade, index) => (
              <p key={index} className="mb-2 border-b py-2">
                {atividade}
              </p>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App
