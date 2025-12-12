import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CrudAxios() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState("");

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts?_limit=6");
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  const createPost = async () => {
    if (!title.trim()) return;
    const payload = { title, body: "demo", userId: 1 };
    const res = await axios.post("https://jsonplaceholder.typicode.com/posts", payload);
    // jsonplaceholder returns fake created object; add locally
    setPosts(prev => [res.data, ...prev]);
    setTitle("");
  };

  const updatePost = async (id) => {
    const res = await axios.put(`https://jsonplaceholder.typicode.com/posts/${id}`, { title, body: "updated", userId: 1 });
    setPosts(prev => prev.map(p => p.id === id ? res.data : p));
    setEditing(null);
    setTitle("");
  };

  const deletePost = async (id) => {
    await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div>
      <h2>CRUD (Axios) - jsonplaceholder</h2>
      <div className="mb-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="form-control" placeholder="Title"/>
        <div className="mt-2">
          {editing ? (
            <>
              <button className="btn btn-primary me-2" onClick={() => updatePost(editing)}>Save</button>
              <button className="btn btn-secondary" onClick={() => { setEditing(null); setTitle(""); }}>Cancel</button>
            </>
          ) : (
            <button className="btn btn-success" onClick={createPost}>Create Post</button>
          )}
        </div>
      </div>

      {loading ? <p>Loading...</p> : (
        <ul className="list-group">
          {posts.map(p => (
            <li key={p.id} className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>{p.title}</strong>
                <div className="small text-muted">ID: {p.id}</div>
              </div>
              <div>
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => { setEditing(p.id); setTitle(p.title); }}>Edit</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => deletePost(p.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
