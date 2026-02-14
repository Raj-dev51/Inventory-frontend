import { useState, useEffect } from "react";

export default function BookForm({
  books = [],
  addBook,
  editingBook,
  updateBook,
}) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    publisher: "",
    date: "",
    overview: "",
    email: "",
    age: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingBook) setForm(editingBook);
  }, [editingBook]);

  const validate = () => {
    let err = {};

    if (!form.title) err.title = "Title required";
    if (!form.author) err.author = "Author required";

    if (form.email && !/\S+@\S+\.\S+/.test(form.email))
      err.email = "Invalid email";

    if (form.age && isNaN(form.age)) err.age = "Age must be number";

    // 🔴 Duplicate email validation
    const duplicateEmail = books.find(
      (b) =>
        b.email === form.email &&
        (!editingBook || b.id !== editingBook.id)
    );

    if (duplicateEmail) {
      err.email = "Email already exists";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    editingBook ? updateBook(form) : addBook(form);

    setForm({
      title: "",
      author: "",
      publisher: "",
      date: "",
      overview: "",
      email: "",
      age: "",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 overflow-y-auto max-h-[600px]">
      <h2 className="text-lg font-semibold mb-4 text-indigo-600">
        {editingBook ? "Edit Book" : "Add New Book"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="w-full border p-2 rounded" />
        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

        <input name="author" placeholder="Author" value={form.author} onChange={handleChange} className="w-full border p-2 rounded" />
        {errors.author && <p className="text-red-500 text-sm">{errors.author}</p>}

        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full border p-2 rounded" />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input name="age" placeholder="Age" value={form.age} onChange={handleChange} className="w-full border p-2 rounded" />
        {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}

        <input name="publisher" placeholder="Publisher" value={form.publisher} onChange={handleChange} className="w-full border p-2 rounded" />
        <input name="date" type="date" value={form.date} onChange={handleChange} className="w-full border p-2 rounded" />
        <textarea name="overview" placeholder="Overview" value={form.overview} onChange={handleChange} className="w-full border p-2 rounded" />

        <button className="w-full bg-indigo-600 text-white p-2 rounded">
          Save Book
        </button>
      </form>
    </div>
  );
}
