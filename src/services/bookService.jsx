const API_URL = "http://localhost:3001/books";

export const getBooks = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const addBookAPI = async (book) => {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
};

export const deleteBookAPI = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};

export const updateBookAPI = async (book) => {
  await fetch(`${API_URL}/${book.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
};

export const getSingleBook = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};