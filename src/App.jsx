import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import ReduxTodo from "./components/ReduxTodo";
import CrudAxios from "./components/CrudAxios";
import GraphQLDemo from "./components/GraphQLDemo";
import PhotoGallery from "./components/PhotoGallery";
import ContactForm from "./components/ContactForm";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/redux-todo" element={<ReduxTodo />} />
          <Route path="/crud" element={<CrudAxios />} />
          <Route path="/graphql-demo" element={<GraphQLDemo />} />
          <Route path="/photo-gallery" element={<PhotoGallery />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}
