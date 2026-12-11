
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getCustomerById,
    updateCustomer
} from "./CustomerService";

const emptyCustomer = {
    firstName: "",
    lastName: "",
    email: "",
    userName: "",
    password: "",
    phno: "",
    loc: "",
    state: ""
};

export default function EditCustomer() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        ...emptyCustomer
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const loadCustomer = async () => {
            try {
                setLoading(true);
                setError("");

                const result = await getCustomerById(id);

                setCustomer({
                    ...emptyCustomer,
                    ...result.data,
                    password: ""
                });
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load customer details. Check the customer ID and backend server."
                );
            } finally {
                setLoading(false);
            }
        };

        loadCustomer();
    }, [id]);

    const handleChange = (e) => {
        setCustomer((previous) => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");
        setMessage("");

        try {
            const updatedCustomer = { ...customer };

            if (!updatedCustomer.password.trim()) {
                delete updatedCustomer.password;
            }

            await updateCustomer(id, updatedCustomer);

            setMessage("Customer updated successfully.");

            setTimeout(() => {
                navigate("/get");
            }, 900);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update customer. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <main className="container py-5">
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body text-center py-5">
                        <div
                            className="spinner-border text-primary"
                            role="status"
                        >
                            <span className="visually-hidden">
                                Loading
                            </span>
                        </div>

                        <p className="text-secondary mt-3 mb-0">
                            Loading customer details...
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="container py-4 py-md-5">

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                <div>
                    <p className="text-primary fw-bold small mb-2">
                        CUSTOMER MANAGEMENT
                    </p>

                    <h1 className="h2 fw-bold mb-2">
                        Edit customer
                    </h1>

                    <p className="text-secondary mb-0">
                        Update the selected customer's information.
                    </p>
                </div>

                <span className="badge text-bg-light border fs-6 py-2 px-3">
                    Customer ID: {id}
                </span>
            </div>

            <section className="card shadow-sm rounded-4">
                <div className="card-body p-4 p-md-5">

                    <h2 className="h5 fw-bold mb-1">
                        Customer information
                    </h2>

                    <p className="text-secondary small mb-4">
                        Update the fields below and save your changes.
                    </p>

                    {message && (
                        <div className="alert alert-success" role="status">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    {!error && (
                        <form onSubmit={handleUpdate}>
                            <div className="row g-3">

                                <div className="col-12 col-md-6">
                                    <label htmlFor="firstName" className="form-label">
                                        First name *
                                    </label>

                                    <input
                                        className="form-control"
                                        id="firstName"
                                        name="firstName"
                                        value={customer.firstName ?? ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-12 col-md-6">
                                    <label htmlFor="lastName" className="form-label">
                                        Last name *
                                    </label>

                                    <input
                                        className="form-control"
                                        id="lastName"
                                        name="lastName"
                                        value={customer.lastName ?? ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-12 col-md-6">
                                    <label htmlFor="email" className="form-label">
                                        Email address *
                                    </label>

                                    <input
                                        className="form-control"
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={customer.email ?? ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-12 col-md-6">
                                    <label htmlFor="phno" className="form-label">
                                        Phone number *
                                    </label>

                                    <input
                                        className="form-control"
                                        id="phno"
                                        name="phno"
                                        type="tel"
                                        value={customer.phno ?? ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-12 col-md-6">
                                    <label htmlFor="userName" className="form-label">
                                        Username *
                                    </label>

                                    <input
                                        className="form-control"
                                        id="userName"
                                        name="userName"
                                        value={customer.userName ?? ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-12 col-md-6">
                                    <label htmlFor="password" className="form-label">
                                        New password (optional)
                                    </label>

                                    <input
                                        className="form-control"
                                        id="password"
                                        name="password"
                                        type="password"
                                        value={customer.password ?? ""}
                                        onChange={handleChange}
                                        placeholder="Leave blank to keep unchanged"
                                        autoComplete="new-password"
                                    />
                                </div>

                                <div className="col-12 col-md-6">
                                    <label htmlFor="loc" className="form-label">
                                        Location *
                                    </label>

                                    <input
                                        className="form-control"
                                        id="loc"
                                        name="loc"
                                        value={customer.loc ?? ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-12 col-md-6">
                                    <label htmlFor="state" className="form-label">
                                        State *
                                    </label>

                                    <input
                                        className="form-control"
                                        id="state"
                                        name="state"
                                        value={customer.state ?? ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="d-flex flex-column flex-md-row justify-content-end gap-2 border-top mt-4 pt-4">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => navigate("/get")}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary px-4"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        "Updating..."
                                    ) : (
                                        <>
                                            <i className="bi bi-check2-circle me-2"></i>
                                            Save changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </section>
        </main>
    );
}
