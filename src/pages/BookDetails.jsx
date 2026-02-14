import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getSingleBook } from "../services/bookService";

export default function BookDetails() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await getSingleBook(id);
        setBook(data);
      } catch (err) {
        setError("Failed to load book details");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading)
    return <div className="p-6 text-center">Loading book details...</div>;

  if (error)
    return <div className="p-6 text-center text-red-500">{error}</div>;

  if (!book)
    return <div className="p-6 text-center">Book not found</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-indigo-600 mb-4">
          {book?.title}
        </h2>

        <div className="space-y-2 text-gray-700">
          <p><b>Author:</b> {book?.author}</p>
          <p><b>Publisher:</b> {book?.publisher}</p>
          <p><b>Published:</b> {book?.date}</p>
          <p className="pt-2 text-gray-600">{book?.overview}</p>
        </div>

        <Link
          to="/"
          className="inline-block mt-6 text-indigo-600 font-medium"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
