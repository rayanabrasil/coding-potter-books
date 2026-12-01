import { useState } from 'react';
import BookList from './components/BookList.jsx';
import BookDetails from './components/BookDetails.jsx';
import StatusMessage from './components/StatusMessage.jsx';

const API_URL = 'https://potterapi-fedeperin.vercel.app/pt/books';

export default function App() {
  const [books, setBooks] = useState([]);           // dados da API
  const [loading, setLoading] = useState(false);    // carregando?
  const [error, setError] = useState('');           // mensagem de erro
  const [selectedBook, setSelectedBook] = useState(null); // livro clicado

  async function fetchBooks() {
    setLoading(true);
    setError('');
    setSelectedBook(null);

    try {
      const response = await fetch(API_URL); // requisição GET
      if (!response.ok) {
        throw new Error('Erro HTTP ' + response.status);
      }
      const data = await response.json(); // converte para JSON
      setBooks(data);
    } catch (err) {
      console.error(err);
      setBooks([]);
      setError('Não foi possível buscar os livros. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <h1>Catálogo Harry Potter</h1>
      <button className="primary" onClick={fetchBooks} disabled={loading}>
        Buscar Livros
      </button>

      <StatusMessage loading={loading} error={error} onRetry={fetchBooks} />

      {selectedBook && (
        <BookDetails book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}

      {!loading && books.length > 0 && (
        <BookList books={books} onSelect={setSelectedBook} />
      )}
    </main>
  );
}
