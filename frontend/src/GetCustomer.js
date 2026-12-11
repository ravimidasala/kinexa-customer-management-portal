
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getCustomers,
    deleteCustomer
} from "./CustomerService";

export default function GetCustomer() {
    const [customers, setCustomers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const result = await getCustomers();

            setCustomers(
                Array.isArray(result.data) ? result.data : []
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to retrieve customers. Check that the backend is running."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, name) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${name || "this customer"}?`
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");
            setMessage("");

            await deleteCustomer(id);

            setCustomers((previous) =>
                previous.filter(
                    (customer) =>
                        String(customer.id) !== String(id)
                )
            );

            setMessage("Customer deleted successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete customer. Please try again."
            );
        }
    };

    const filteredCustomers = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) {
            return customers;
        }

        return customers.filter((customer) =>
            [
                customer.id,
                customer.firstName,
                customer.lastName,
                customer.email,
                customer.userName,
                customer.phno,
                customer.loc,
                customer.state
            ]
                .join(" ")
                .toLowerCase()
                .includes(term)
        );
    }, [customers, search]);

    return (
        <main className="container py-4 py-md-5">

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                <div>
                    <p className="text-primary fw-bold small mb-2">
                        CUSTOMER MANAGEMENT
                    </p>

                    <h1 className="h2 fw-bold mb-2">
                        Customer directory
                    </h1>

                    <p className="text-secondary mb-0">
                        View, search, edit and delete customer records.
                    </p>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/")}
                >
                    <i className="bi bi-person-plus me-2"></i>
                    Add customer
                </button>
            </div>

            {message && (
                <div className="alert alert-success alert-dismissible" role="status">
                    {message}

                    <button
                        type="button"
                        className="btn-close"
                        aria-label="Close"
                        onClick={() => setMessage("")}
                    ></button>
                </div>
            )}

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}

                    <button
                        className="btn btn-sm btn-outline-danger ms-3"
                        onClick={loadData}
                    >
                        Try again
                    </button>
                </div>
            )}

            <div className="row g-3 mb-4">

                <div className="col-12 col-sm-6 col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4 d-flex align-items-center gap-3">
                            <div className="rounded-3 bg-primary-subtle text-primary p-3 fs-4">
                                <i className="bi bi-people"></i>
                            </div>

                            <div>
                                <p className="text-secondary small mb-1">
                                    Total customers
                                </p>

                                <h2 className="h3 fw-bold mb-0">
                                    {loading ? "—" : customers.length}
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4 d-flex align-items-center gap-3">
                            <div className="rounded-3 bg-success-subtle text-success p-3 fs-4">
                                <i className="bi bi-check-circle"></i>
                            </div>

                            <div>
                                <p className="text-secondary small mb-1">
                                    Matching records
                                </p>

                                <h2 className="h3 fw-bold mb-0">
                                    {loading ? "—" : filteredCustomers.length}
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4 d-flex align-items-center gap-3">
                            <div className="rounded-3 bg-info-subtle text-info p-3 fs-4">
                                <i className="bi bi-search"></i>
                            </div>

                            <div>
                                <p className="text-secondary small mb-1">
                                    Directory status
                                </p>

                                <h2 className="h5 fw-bold mb-0">
                                    {loading ? "Loading" : "Up to date"}
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <section className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-3 p-md-4">

                    <div className="d-flex flex-column flex-md-row justify-content-between gap-3 mb-4">
                        <div>
                            <h2 className="h5 fw-bold mb-1">
                                All customers
                            </h2>

                            <p className="text-secondary small mb-0">
                                Search customer details or manage a record.
                            </p>
                        </div>

                        <div
                            className="input-group"
                            style={{ maxWidth: 420 }}
                        >
                            <span className="input-group-text bg-white">
                                <i className="bi bi-search"></i>
                            </span>

                            <input
                                type="search"
                                className="form-control"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search name, email, phone..."
                                aria-label="Search customers"
                            />

                            {search && (
                                <button
                                    className="btn btn-outline-secondary"
                                    type="button"
                                    onClick={() => setSearch("")}
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >
                                <span className="visually-hidden">
                                    Loading...
                                </span>
                            </div>

                            <p className="text-secondary mt-3 mb-0">
                                Loading customers...
                            </p>
                        </div>
                    ) : filteredCustomers.length === 0 ? (
                        <div className="text-center py-5">
                            <i className="bi bi-inbox display-4 text-secondary"></i>

                            <h3 className="h5 mt-3">
                                {search
                                    ? "No matching customers"
                                    : "No customers yet"}
                            </h3>

                            <p className="text-secondary">
                                {search
                                    ? "Try a different search term."
                                    : "Add your first customer to see the record here."}
                            </p>

                            {!search && (
                                <button
                                    className="btn btn-primary"
                                    onClick={() => navigate("/")}
                                >
                                    Add customer
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-light">
                                    <tr>
                                        <th scope="col">ID</th>
                                        <th scope="col">Customer</th>
                                        <th scope="col">Contact</th>
                                        <th scope="col">Username</th>
                                        <th scope="col">Location</th>
                                        <th scope="col" className="text-end">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredCustomers.map((customer) => {
                                        const fullName =
                                            `${customer.firstName || ""} ${customer.lastName || ""}`.trim()
                                            || "Unnamed customer";

                                        return (
                                            <tr key={customer.id}>
                                                <td>
                                                    <span className="badge text-bg-light border">
                                                        {customer.id}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span
                                                            className="rounded-circle bg-primary-subtle text-primary d-inline-flex justify-content-center align-items-center fw-bold"
                                                            style={{
                                                                width: 38,
                                                                height: 38
                                                            }}
                                                        >
                                                            {(customer.firstName || "C")
                                                                .charAt(0)
                                                                .toUpperCase()}
                                                        </span>

                                                        <div>
                                                            <div className="fw-semibold">
                                                                {fullName}
                                                            </div>

                                                            <div className="small text-secondary">
                                                                {customer.email || "No email"}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td>{customer.phno || "—"}</td>

                                                <td>{customer.userName || "—"}</td>

                                                <td>
                                                    {[
                                                        customer.loc,
                                                        customer.state
                                                    ]
                                                        .filter(Boolean)
                                                        .join(", ") || "—"}
                                                </td>

                                                <td>
                                                    <div className="d-flex justify-content-end gap-2">

                                                        <button
                                                            className="btn btn-sm btn-outline-primary"
                                                            title="Edit customer"
                                                            aria-label={`Edit ${fullName}`}
                                                            onClick={() =>
                                                                navigate(`/edit/${customer.id}`)
                                                            }
                                                        >
                                                            <i className="bi bi-pencil-square me-md-1"></i>
                                                            <span className="d-none d-md-inline">
                                                                Edit
                                                            </span>
                                                        </button>

                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            title="Delete customer"
                                                            aria-label={`Delete ${fullName}`}
                                                            onClick={() =>
                                                                handleDelete(
                                                                    customer.id,
                                                                    fullName
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-trash me-md-1"></i>
                                                            <span className="d-none d-md-inline">
                                                                Delete
                                                            </span>
                                                        </button>

                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>

                            </table>
                        </div>
                    )}

                    {!loading && filteredCustomers.length > 0 && (
                        <p className="text-secondary small mt-3 mb-0">
                            Showing {filteredCustomers.length} of {customers.length} customer(s).
                        </p>
                    )}

                </div>
            </section>
        </main>
    );
}
