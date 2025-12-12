import React, { useEffect, useState } from "react";
import { gql, useQuery, useMutation } from "@apollo/client";

/* Queries and mutations */
const GET_USERS = gql`
  query GetUsers {
    users(options: { paginate: { page: 1, limit: 5 } }) {
      data {
        id
        name
        email
      }
    }
  }
`;

const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $name: String!) {
    updateUser(id: $id, input: { name: $name }) {
      id
      name
      email
    }
  }
`;

const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`;

export default function GraphQLDemo() {
  const { loading, error, data } = useQuery(GET_USERS);
  const [users, setUsers] = useState([]);
  const [updateUser, { loading: updating }] = useMutation(UPDATE_USER);
  const [deleteUser, { loading: deleting }] = useMutation(DELETE_USER);

  useEffect(() => {
    if (data?.users?.data) setUsers(data.users.data);
  }, [data]);

  const handleUpdate = async (id) => {
    const newName = window.prompt("Enter new name:", "Updated Name");
    if (!newName) return;
    try {
      await updateUser({ variables: { id, name: newName } });
      setUsers(prev => prev.map(u => (u.id === id ? { ...u, name: newName } : u)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await deleteUser({ variables: { id } });
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && users.length === 0) return <p>Loading users...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>GraphQL + Apollo Demo</h2>
      {updating && <div className="alert alert-info">Updating...</div>}
      {deleting && <div className="alert alert-warning">Deleting...</div>}
      <ul className="list-group">
        {users.map(u => (
          <li key={u.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{u.name}</strong><div className="small">{u.email}</div>
            </div>
            <div>
              <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleUpdate(u.id)}>Update</button>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
