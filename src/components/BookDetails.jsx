import { getYear } from '../getYear.js';

// Card de detalhes, exibido por cima da lista.
export default function BookDetails({ book, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <article className="card" onClick={(event) => event.stopPropagation()}>
        <button className="close" onClick={onClose}>Fechar</button>
        <img src={book.cover} alt={'Capa do livro ' + book.title} />
        <h2>{book.title}</h2>
        <p><strong>Ano de publicação:</strong> {getYear(book.releaseDate)}</p>
        {book.pages && <p><strong>Páginas:</strong> {book.pages}</p>}
        <p>{book.description}</p>
      </article>
    </div>
  );
}
