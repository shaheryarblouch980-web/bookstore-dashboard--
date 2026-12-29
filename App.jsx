import { useState, useEffect } from 'react'
import Dashboard from './Dashboard.jsx'
import Reports from './Reports.jsx'

const startBooks = [
  { id: 1, title: 'Atomic Habits', price: 1200, color: '#0f766e' },
  { id: 2, title: 'Deep Learning', price: 2500, color: '#ea580c' },
  { id: 3, title: 'Python Basics', price: 900, color: '#7c3aed' },
  { id: 4, title: 'The Alchemist', price: 750, color: '#be123c' },
]
const colors = ['#0f766e', '#ea580c', '#7c3aed', '#be123c']
const menu = ['Dashboard', 'Books', 'Reports']

function App() {
  const [page, setPage] = useState('Dashboard')
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('books')
    return saved ? JSON.parse(saved) : startBooks
  })
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem('books', JSON.stringify(books))
  }, [books])

  function addBook() {
    if (title.trim() === '' || Number(price) <= 0) return
    const color = colors[books.length % colors.length]
    setBooks([...books, { id: Date.now(), title, price: Number(price), color }])
    setTitle('')
    setPrice('')
  }

  function deleteBook(id) {
    setBooks(books.filter((book) => book.id !== id))
  }

  const shown = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )

  const booksPage = (
    <div>
      <div className="toolbar">
        <input placeholder="🔍 Search books" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <input placeholder="Book name" value={title}
          onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Price" type="number" value={price}
          onChange={(e) => setPrice(e.target.value)} />
        <button onClick={addBook}>+ Add Book</button>
      </div>

      <div className="grid">
        {shown.map((book) => (
          <div className="book" key={book.id}>
            <div className="cover" style={{ background: book.color }}>📖</div>
            <h3>{book.title}</h3>
            <p>Rs. {book.price}</p>
            <button className="delete" onClick={() => deleteBook(book.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>📚 BookNest</h2>
        {menu.map((item) => (
          <button key={item} className={page === item ? 'active' : ''}
            onClick={() => setPage(item)}>
            {item}
          </button>
        ))}
      </aside>

      <main className="content">
        <h1>{page}</h1>
        {page === 'Dashboard' && <Dashboard books={books} />}
        {page === 'Books' && booksPage}
        {page === 'Reports' && <Reports books={books} />}
        <footer>M.Shaheryar, Creator of App</footer>
      </main>
    </div>
  )
}

export default App