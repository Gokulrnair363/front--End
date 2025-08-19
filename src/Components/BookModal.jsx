import { useState, useEffect } from "react";
import React from "react";
import { toast } from "react-toastify";

export default function BookModal({ isOpen, onClose, book, onSave }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setAuthor(book.author);
      setYear(book.year);
    } else {
      setTitle("");
      setAuthor("");
      setYear("");
    }
  }, [book]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author || !year) {
      toast.error("All fields are required!");
      return;
    }

    onSave({ title, author, year });
    setTitle("");
    setAuthor("");
    setYear("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-xl font-bold mb-4">
          {book ? "Update Book" : "Add a New Book"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Title"
            className="w-full border rounded p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Author"
            className="w-full border rounded p-2"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <input
            type="number"
            placeholder="Year"
            className="w-full border rounded p-2"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              {book ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
