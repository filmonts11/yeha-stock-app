// components/UserList.jsx
import { useState, useEffect } from 'react';
import { userAPI } from '../services/api';

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    userAPI.getUsers().then(response => {
      setUsers(response.data);
    });
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Users</h2>
      {users.map(user => (
        <div key={user.id} className="border p-2 mb-2">
          {user.name} - {user.email}
        </div>
      ))}
    </div>
  );
}