import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useParams } from "react-router-dom";

const initialFormData = {
  book_acc_no: "",
  book_title: "",
  book_writer: "",
  book_type: "",
  price: "",
  edition: "",
  publisher: "",
};

const EditBook = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/books/${id}`
        );

        if (response.data.status !== "success") {
          throw new Error("Unable to retrieve book details.");
        }

        const book = response.data.data;

        setFormData({
          book_acc_no: book.book_acc_no || "",
          book_title: book.book_title || "",
          book_writer: book.book_writer || "",
          book_type: book.book_type || "",
          price: book.price ?? "",
          edition: book.edition || "",
          publisher: book.publisher || "",
        });
      } catch (error) {
        console.error("Error fetching book:", error);

        setFetchError(
          error.response?.data?.message ||
            "Unable to retrieve book details. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    if (submitting || loading || fetchError) {
      return;
    }

    const cleanedData = {
      book_acc_no: formData.book_acc_no.trim(),
      book_title: formData.book_title.trim(),
      book_writer: formData.book_writer.trim(),
      book_type: formData.book_type.trim(),
      price: String(formData.price).trim(),
      edition: formData.edition.trim(),
      publisher: formData.publisher.trim(),
    };

    if (
      !cleanedData.book_acc_no ||
      !cleanedData.book_title ||
      !cleanedData.book_writer ||
      !cleanedData.book_type ||
      !cleanedData.price ||
      !cleanedData.edition ||
      !cleanedData.publisher
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (
      !/^\d+(\.\d{1,2})?$/.test(cleanedData.price) ||
      Number(cleanedData.price) > 99999999.99
    ) {
      toast.error("Please enter a valid price with up to two decimal places.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await axios.put(
        `http://localhost:3000/books/${id}`,
        cleanedData
      );

      if (response.data.status === "success") {
        toast.success(response.data.message);
      }
    } catch (error) {
      console.error("Error updating book:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to connect to the server. Please try again later."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-page">
      <div className="container">
        <div className="card p-4">
          <h3 className="dashboard-subheading mb-4">Edit Book</h3>

          {loading ? (
            <div className="text-center py-5">
              <p className="text-muted mb-0">
                Loading book details...
              </p>
            </div>
          ) : fetchError ? (
            <div className="alert alert-danger" role="alert">
              <p className="mb-3">{fetchError}</p>

              <Link to="/" className="btn btn-secondary">
                Go Back
              </Link>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit}>
              <fieldset disabled={submitting}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Book Accession Number</label>
                    <input
                      required
                      type="text"
                      name="book_acc_no"
                      maxLength={30}
                      value={formData.book_acc_no}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Book Title</label>
                    <input
                      required
                      type="text"
                      name="book_title"
                      maxLength={255}
                      value={formData.book_title}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Book Writer</label>
                    <input
                      required
                      type="text"
                      name="book_writer"
                      maxLength={100}
                      value={formData.book_writer}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Book Type</label>
                    <input
                      required
                      type="text"
                      name="book_type"
                      maxLength={100}
                      value={formData.book_type}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Price</label>
                    <input
                      required
                      type="number"
                      name="price"
                      min="0"
                      max="99999999.99"
                      step="0.01"
                      value={formData.price}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Edition</label>
                    <input
                      required
                      type="text"
                      name="edition"
                      maxLength={50}
                      value={formData.edition}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label">Publisher</label>
                    <input
                      required
                      type="text"
                      name="publisher"
                      maxLength={150}
                      value={formData.publisher}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                </div>
              </fieldset>

              <button
                type="submit"
                className="btn btn-success me-2"
                disabled={submitting}
              >
                {submitting ? "Updating..." : "Update Book"}
              </button>

              <Link to="/" className="btn btn-secondary">
                Cancel
              </Link>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditBook;
