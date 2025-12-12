import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, deleteTask, markComplete, resetAll } from "../store/todoSlice";

export default function ReduxTodo() {
  const [text, setText] = useState("");
  const items = useSelector(state => state.todos.items);
  const completed = useSelector(state => state.todos.completed);
  const dispatch = useDispatch();

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addTask(text.trim()));
    setText("");
  };

  return (
    <div>
      <h2>Redux To-Do</h2>
      <form onSubmit={submit} className="mb-3">
        <div className="input-group">
          <input value={text} onChange={(e) => setText(e.target.value)} className="form-control" placeholder="New task"/>
          <button className="btn btn-primary" type="submit">Add</button>
        </div>
      </form>

      <h5>Tasks</h5>
      {items.length === 0 && <p>No tasks.</p>}
      <ul className="list-group mb-3">
        {items.map(task => (
          <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <input type="checkbox" className="form-check-input me-2" id={`chk-${task.id}`} />
              <label htmlFor={`chk-${task.id}`}>{task.text}</label>
            </div>
            <div>
              <button className="btn btn-success btn-sm me-2" onClick={() => dispatch(markComplete(task.id))}>Complete</button>
              <button className="btn btn-danger btn-sm" onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      <h5>Completed</h5>
      <ul className="list-group">
        {completed.map(t => (
          <li key={t.id} className="list-group-item">{t.text}</li>
        ))}
      </ul>

      <div className="mt-3">
        <button className="btn btn-outline-secondary" onClick={() => dispatch(resetAll())}>Reset All</button>
      </div>
    </div>
  );
}
