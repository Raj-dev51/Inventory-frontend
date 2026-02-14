import { Link } from "react-router-dom";

export default function BookTable({
  books = [],  
  deleteBook,
  setEditingBook,
}) {
  return (
    <table className="w-full border mt-4">
      <thead>
        <tr>
          <th className="border p-2">Title</th>
          <th className="border p-2">Author</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>

      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td className="border p-2">{book.title}</td>
            <td className="border p-2">{book.author}</td>

            <td className="border p-2 flex gap-2">
              <Link to={`/book/${book.id}`} className="text-blue-500">
                View
              </Link>

              <button
                onClick={() => setEditingBook(book)}
                className="text-yellow-600"
              >
                Edit
              </button>

              <button
                onClick={() => deleteBook(book.id)}
                className="text-red-600"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
