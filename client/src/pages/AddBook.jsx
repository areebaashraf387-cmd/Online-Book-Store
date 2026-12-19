import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const initialFormData = {
  book_acc_no: "",
  book_title: "",
  book_writer: "",
  book_type: "",
  price: "",
  edition: "",
  publisher: "",
};

const AddBook = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const cleanedData = {
      book_acc_no: formData.book_acc_no.trim(),
      book_title: formData.book_title.trim(),
      book_writer: formData.book_writer.trim(),
      book_type: formData.book_type.trim(),
      price: formData.price.trim(),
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
      const response = await axios.post(
        "http://localhost:3000/books",
        cleanedData
      );

      if (response.data.status === "success") {
        toast.success(response.data.message);
        setFormData(initialFormData);
      }
    } catch (error) {
      console.error("Error adding book:", error);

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
          <h3 className="dashboard-subheading mb-4">Add New Book</h3>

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
              {submitting ? "Saving..." : "Save Book"}
            </button>

            <Link
              to="/"
              className="btn btn-secondary"
            >
              Cancel
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBook;
