import { useEffect, useState } from "react";
import BookTable from "../Components/BookTable";
import BookForm from "../Components/BookForm";
import {
  getBooks,
  addBookAPI,
  deleteBookAPI,
  updateBookAPI,
} from "../services/bookService";

export default function Home() {
  const [books, setBooks] = useState([]); // important
  const [editingBook, setEditingBook] = useState(null);

  const loadBooks = async () => {
    const data = await getBooks();
    setBooks(data || []); // safety
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const addBook = async (book) => {
    await addBookAPI(book);
    loadBooks();
  };

  const deleteBook = async (id) => {
    await deleteBookAPI(id);
    loadBooks();
  };

  const updateBook = async (book) => {
    await updateBookAPI(book);
    setEditingBook(null);
    loadBooks();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Book Inventory</h1>

      <BookForm
        addBook={addBook}
        books = {books}
        editingBook={editingBook}
        updateBook={updateBook}
      />

      <BookTable
        books={books}
        deleteBook={deleteBook}
        setEditingBook={setEditingBook}
      />
    </div>
  );
}
