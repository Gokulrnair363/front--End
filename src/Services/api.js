export const searchGoogleBooks = async (query) => {
  try {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${query}`
    );
    const data = await res.json();
    return data.items || [];
  } catch (err) {
    console.error("Google Books API Error:", err);
    return [];
  }
};
