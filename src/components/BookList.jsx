import { getYear } from '../getYear.js';

// Lista principal: mostra SOMENTE título e ano.
export default function BookList({ books, onSelect }) {
  return (
    <ul className="book-list">
      {books.map((book) => (
        <li key={book.number ?? book.title}>
          <button onClick={() => onSelect(book)}>
            <span>{book.title}</span>
            <span className="year">{getYear(book.releaseDate)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
