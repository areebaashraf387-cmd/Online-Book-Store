import { Link } from "react-router-dom";
import ShowBooks from "../components/ShowBooks";

const Home = () => {
  return (
    <div className="dashboard-page min-vh-100 py-4">
      <div className="container dashboard-container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
          <div>
            <p className="dashboard-label fw-semibold mb-1">
              ONLINE BOOK STORE
            </p>

            <h2 className="dashboard-heading fw-bold mb-2">
              Book Management
            </h2>

            <p className="text-muted mb-0">
              Manage your book collection in one place.
            </p>
          </div>

          <Link
            to="/add-book"
            className="btn btn-primary px-4 py-2"
          >
            + Add New Book
          </Link>
        </div>

        <ShowBooks />

        <div className="text-center mt-4">
          <small className="dashboard-footer">
            Online Book Store Management System
          </small>
        </div>
      </div>
    </div>
  );
};

export default Home;
