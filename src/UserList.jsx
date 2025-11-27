import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log("Error fetching users:", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User List</h1>
      <ul>
        {listOfUser.map((user) => (
          <li key={user.id} style={{ marginBottom: "10px" }}>
            <strong>{user.name}</strong> <br />
            Email: {user.email} <br />
            City: {user.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
