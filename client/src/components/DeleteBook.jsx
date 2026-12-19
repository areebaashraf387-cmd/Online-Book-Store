import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const DeleteBook = ({ bookId, onBookDeleted }) => {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete || deleting) {
      return;
    }

    setDeleting(true);

    try {
      const response = await axios.delete(
        `http://localhost:3000/books/${bookId}`
      );

      if (response.data.status === "success") {
        toast.success(response.data.message);
        onBookDeleted();
      }
    } catch (error) {
      console.error("Error deleting book:", error);

      if (error.response) {
        toast.error(
          error.response.data?.message ||
            "Unable to delete book record."
        );

        if (error.response.status === 404) {
          onBookDeleted();
        }
      } else {
        toast.error(
          "Unable to connect to the server. Please try again later."
        );
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <button
      className="btn btn-sm btn-danger"
      onClick={handleDelete}
      disabled={deleting}
    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
};

export default DeleteBook;
