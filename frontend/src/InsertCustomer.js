
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { insertCustomer } from "./CustomerService";

const initialCustomer = {
    firstName: "",
    lastName: "",
    email: "",
    userName: "",
    password: "",
    phno: "",
    loc: "",
    state: ""
};

export default function InsertCustomer() {
    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        ...initialCustomer
    });

    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        });
    };

    const save = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setSaving(true);

        try {
            await insertCustomer(customer);

            setMessage("Customer created successfully!");

            setCustomer({ ...initialCustomer });

            setTimeout(() => {
                navigate("/get");
            }, 900);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save customer. Check that the backend is running and try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const clearForm = () => {
        setCustomer({ ...initialCustomer });
        setMessage("");
        setError("");
    };

    return (
        <main className="container py-4 py-md-5">

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                <div>
                    <p className="text-primary fw-bold small mb-2">
                        CUSTOMER MANAGEMENT
                    </p>

                    <h1 className="h2 fw-bold mb-2">
                        Add a new customer
                    </h1>

                    <p className="text-secondary mb-0">
                        Create a customer profile and keep your records organized.
                    </p>
                </div>

                <div
                    className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center display-6"
                    style={{ width: 64, height: 64 }}
                    aria-hidden="true"
                >
                    <i className="bi bi-person-plus"></i>
                </div>
            </div>

            <section className="card shadow-sm rounded-4">
                <div className="card-body p-4 p-md-5">

                    <div className="d-flex flex-column flex-md-row justify-content-between gap-2 mb-4">
                        <div>
                            <h2 className="h5 fw-bold mb-1">
                                Customer information
                            </h2>

                            <p className="text-secondary small mb-0">
                                Enter the details below to create a new record.
                            </p>
                        </div>

                        <span className="text-secondary small">
                            * Required fields
                        </span>
                    </div>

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

                    <form onSubmit={save}>

                        <h3 className="h6 fw-bold border-bottom pb-3 mb-4">
                            <span className="badge bg-primary me-2">
                                01
                            </span>
                            Personal details
                        </h3>

                        <div className="row g-3 mb-4">

                            <div className="col-12 col-md-6">
                                <label htmlFor="firstName" className="form-label">
                                    First name *
                                </label>

                                <input
                                    className="form-control"
                                    id="firstName"
                                    name="firstName"
                                    value={customer.firstName}
                                    onChange={handleChange}
                                    placeholder="Enter first name"
                                    autoComplete="given-name"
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
                                    value={customer.lastName}
                                    onChange={handleChange}
                                    placeholder="Enter last name"
                                    autoComplete="family-name"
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
                                    value={customer.email}
                                    onChange={handleChange}
                                    placeholder="name@example.com"
                                    autoComplete="email"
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
                                    value={customer.phno}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    autoComplete="tel"
                                    required
                                />
                            </div>
                        </div>

                        <h3 className="h6 fw-bold border-bottom pb-3 mb-4">
                            <span className="badge bg-primary me-2">
                                02
                            </span>
                            Account and location
                        </h3>

                        <div className="row g-3">

                            <div className="col-12 col-md-6">
                                <label htmlFor="userName" className="form-label">
                                    Username *
                                </label>

                                <input
                                    className="form-control"
                                    id="userName"
                                    name="userName"
                                    value={customer.userName}
                                    onChange={handleChange}
                                    placeholder="Choose a username"
                                    autoComplete="username"
                                    required
                                />
                            </div>

                            <div className="col-12 col-md-6">
                                <label htmlFor="password" className="form-label">
                                    Password *
                                </label>

                                <input
                                    className="form-control"
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={customer.password}
                                    onChange={handleChange}
                                    placeholder="Enter password"
                                    autoComplete="new-password"
                                    required
                                />
                            </div>

                            <div className="col-12 col-md-6">
                                <label htmlFor="loc" className="form-label">
                                    City / Location *
                                </label>

                                <input
                                    className="form-control"
                                    id="loc"
                                    name="loc"
                                    value={customer.loc}
                                    onChange={handleChange}
                                    placeholder="Enter city"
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
                                    value={customer.state}
                                    onChange={handleChange}
                                    placeholder="Enter state"
                                    required
                                />
                            </div>
                        </div>

                        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 border-top mt-4 pt-4">

                            <p className="text-secondary small mb-0">
                                Fields marked with * must be completed.
                            </p>

                            <div className="d-flex gap-2">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={clearForm}
                                    disabled={saving}
                                >
                                    Clear form
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary px-4"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm me-2"
                                                aria-hidden="true"
                                            ></span>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            Save customer
                                            <i className="bi bi-arrow-right ms-1"></i>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </section>

            <p className="text-secondary small mt-3 mb-0">
                <i className="bi bi-shield-check me-2 text-success"></i>
                Your customer records are managed through your connected backend.
            </p>
        </main>
    );
}
