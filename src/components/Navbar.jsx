import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <NavLink className="navbar-brand" to="/">Portfolio</NavLink>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-expanded="false">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/redux-todo">Redux Todo</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/crud">CRUD (Axios)</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/graphql-demo">GraphQL</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/photo-gallery">Photo Gallery</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
