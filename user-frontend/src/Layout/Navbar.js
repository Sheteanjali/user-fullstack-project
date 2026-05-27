import React from "react";
import {Link} from "react-router-dom";

export default function Navbar() {
    return (
        <div>
            <nav className="navbar navbar-expand=lg navbar-dark bg-primary">
                <div className="container-fuild">
                    <Link className="navbar-brand" to="/">
                    Full Stack Application
                    </Link>
                    <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="navbarSupportedcontent"
                    aria-control="navbarSupportedcontent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                    >
                        <spam className="navbar-toggler-icon"></spam>
                    </button>

                    <Link className="btn btn-outline-light" to="/adduser">
                    Add User
                    </Link>
                </div>
            </nav>
        </div>
    )
}
