
import React from "react";
import { NavLink } from "react-router-dom";

export default function Nav() {
    const linkClass = ({ isActive }) =>
        `nav-link px-3 rounded ${
            isActive
                ? "active bg-primary text-white"
                : "text-white"
        }`;

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
            <div className="container">

                <NavLink
                    to="/"
                    end
                    className="navbar-brand d-flex align-items-center gap-2 fw-bold"
                >
                    <span className="badge bg-primary fs-5 rounded-3">
                        K
                    </span>

                    <span>Kinexa</span>
                    <span className="text-info">ClientSphere</span>
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#kinexaNavbar"
                    aria-controls="kinexaNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="kinexaNavbar"
                >
                    <div className="navbar-nav ms-auto gap-lg-2 mt-3 mt-lg-0">

                        <NavLink
                            to="/"
                            end
                            className={linkClass}
                        >
                            <i className="bi bi-person-plus me-2"></i>
                            Add Customer
                        </NavLink>

                        <NavLink
                            to="/get"
                            className={linkClass}
                        >
                            <i className="bi bi-people me-2"></i>
                            Customers
                        </NavLink>

                    </div>
                </div>
            </div>
        </nav>
    );
}
