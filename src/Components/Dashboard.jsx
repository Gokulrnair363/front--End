import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import BookModal from "./BookModal";
import { deleteBook, addBook, updateBook, searchBooksAPI } from "../Slice/bookSlice";
import { logout } from "../Slice/authSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import React from "react";
export default function Dashboard() {
  const books = useSelector((state) => state.books.books);
  const searchResults = useSelector((state) => state.books.searchResults);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [query, setQuery] = useState("");

  const handleDelete = (id) => {
    dispatch(deleteBook(id));
    toast.error("Book deleted successfully!");
  };

  const handleSearch = () => {
    if (query.trim()) dispatch(searchBooksAPI(query));
  };

  const handleSave = (book) => {
    if (editingBook) {
      dispatch(updateBook({ id: editingBook.id, ...book }));
      toast.success("Book updated successfully!");
      setEditingBook(null);
    } else {
      dispatch(
        addBook({
          title: book.volumeInfo.title,
          author: book.volumeInfo.authors?.[0] || "Unknown",
          year: new Date(book.volumeInfo.publishedDate || "2000").getFullYear(),
        })
      );
      toast.success("Book added successfully!");
    }
    setIsModalOpen(false);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.info("Logged out successfully!");
    navigate("/");
  };

  return (
    <div className="p-6 m-5">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Book Library</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Add Book
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-gray-700 text-white rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search Google Books..."
            className="border p-2 rounded w-full"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Search
          </button>
        </div>

        {searchResults.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-4">
            {searchResults.map((book) => (
              <div key={book.id} className="p-4 border rounded shadow">
                <h3 className="font-bold">{book.volumeInfo.title}</h3>
                <p>{book.volumeInfo.authors?.join(", ")}</p>
                <button
                  onClick={() => handleSave(book)}
                  className="bg-green-500 text-white px-2 py-1 mt-2 rounded"
                >
                  Save
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="overflow-x-auto shadow rounded-lg">
        <table className="min-w-full text-sm text-left border">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Author</th>
              <th className="px-4 py-2">Year</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id} className="border-b">
                <td className="px-4 py-2">{book.title}</td>
                <td className="px-4 py-2">{book.author}</td>
                <td className="px-4 py-2">{book.year}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(book)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {books.length === 0 && (
              <tr>
                <td colSpan="4" className="px-4 py-4 text-center text-gray-500">
                  No books
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <BookModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBook(null);
        }}
        book={editingBook} 
        onSave={handleSave}
      />
    </div>
  );
}
