import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>
        Users Profile List
      </h1>

      <table border="2" cellPadding="10" align="center">
        <thead>
          <tr>
            <th>ID</th>
            <th>Profile</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Phone</th>
            <th>City</th>
            <th>Company</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>

              <td>
                <img
                  src={user.image}
                  alt={user.firstName}
                  width="60"
                  height="60"
                  style={{ borderRadius: "12px" }}
                />
              </td>

              <td>
                {user.firstName} {user.lastName}
              </td>

              <td>{user.age}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.address.city}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
