import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import DeleteBook from "./DeleteBook";

const ShowBooks = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const loadBooks = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(
          "http://localhost:3000/books"
        );

        if (!Array.isArray(response.data?.data)) {
          throw new Error("Invalid response received from the server.");
        }

        setBooks(response.data.data);
      } catch (error) {
        console.error("Error fetching books:", error);

        setError(
          error.response?.data?.message ||
            error.message ||
            "Unable to retrieve book records. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, [refresh]);

  const filteredBooks = books.filter((book) => {
    const title = String(book.book_title || "").toLowerCase();
    const accessionNumber = String(book.book_acc_no || "").toLowerCase();
    const search = searchTerm.trim().toLowerCase();

    return (
      title.includes(search) ||
      accessionNumber.includes(search)
    );
  });

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-3">
            <p className="text-muted mb-1">Total Books</p>
            <h2 className="book-count fw-bold mb-0">
              {loading ? "..." : books.length}
            </h2>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
            <div>
              <h5 className="dashboard-subheading fw-bold mb-1">Book Records</h5>
              <p className="text-muted small mb-0">
                View and manage your book collection.
              </p>
            </div>

            <div style={{ maxWidth: "300px", width: "100%" }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search book title or accession number..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
                disabled={loading || Boolean(error)}
              />
            </div>
          </div>

          {error && (
            <div
              className="alert alert-danger d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2"
              role="alert"
            >
              <span>{error}</span>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() =>
                  setRefresh((previous) => previous + 1)
                }
                disabled={loading}
              >
                Retry
              </button>
            </div>
          )}

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Accession No.</th>
                  <th>Book Title</th>
                  <th>Writer</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Edition</th>
                  <th>Publisher</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="text-center py-5 text-muted"
                    >
                      Loading book records...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="text-center py-5 text-muted"
                    >
                      Unable to load book records.
                    </td>
                  </tr>
                ) : filteredBooks.length === 0 ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="text-center py-5 text-muted"
                    >
                      {books.length === 0
                        ? "No books found."
                        : "No matching books found."}
                    </td>
                  </tr>
                ) : (
                  filteredBooks.map((book) => (
                    <tr key={book.id}>
                      <td>{book.book_acc_no}</td>
                      <td>{book.book_title}</td>
                      <td>{book.book_writer}</td>
                      <td>{book.book_type}</td>
                      <td>{Number(book.price).toFixed(2)}</td>
                      <td>{book.edition}</td>
                      <td>{book.publisher}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <Link
                            to={`/edit/${book.id}`}
                            className="btn btn-sm btn-outline-primary"
                          >
                            Edit
                          </Link>

                          <DeleteBook
                            bookId={book.id}
                            onBookDeleted={() =>
                              setRefresh((previous) => previous + 1)
                            }
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {!loading && !error && (
            <div className="text-muted small mt-3">
              Showing {filteredBooks.length} of {books.length} books
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShowBooks;
