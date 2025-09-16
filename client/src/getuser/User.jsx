import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
const API = import.meta.env.VITE_API_URL;
const User = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API}/api/users`);
        // const response = await axios.get("http://localhost:8000/api/users");
        setUsers(response.data);
      } catch (error) {
        console.log("Error in fetching data", error);
      }
    };
    fetchData();
  }, []);

  const deleteUser = async (userId) => {
    await axios
      .delete(`${API}/api/delete/user/${userId}`)
      //.delete(`http://localhost:8000/api/delete/user/${userId}`)
      .then((response) => {
        setUsers((prevUser) => prevUser.filter((user) => user._id !== userId));
        toast.success(response.data.message, { position: "top-right" });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="text-center mt-5">
      <Button asChild>
        <Link to="/add">Add User</Link>
      </Button>

      {users.length === 0 ? (
        <>
          <h2>No data to display</h2>
          <p>Please add new user</p>
        </>
      ) : (
        <table className="table-auto border-collapse border-spacing-2 border border-gray-400 dark:border-gray-500 m-auto mt-5">
          <thead>
            <tr>
              <th className="border p-4 border-gray-300 dark:border-gray-600">
                S. No.
              </th>
              <th className="border p-4 border-gray-300 dark:border-gray-600">
                Name
              </th>
              <th className="border p-4 border-gray-300 dark:border-gray-600">
                Email
              </th>
              <th className="border p-4 border-gray-300 dark:border-gray-600">
                Address
              </th>
              <th className="border p-4 border-gray-300 dark:border-gray-600">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              return (
                <tr key={index}>
                  <td className="border p-4 border-gray-300 dark:border-gray-600">
                    {index + 1}
                  </td>
                  <td className="border p-4 border-gray-300 dark:border-gray-600">
                    {user.name}
                  </td>
                  <td className="border p-4 border-gray-300 dark:border-gray-600">
                    {user.email}
                  </td>
                  <td className="border p-4 border-gray-300 dark:border-gray-600">
                    {user.address}
                  </td>
                  <td className="border p-4 border-gray-300 dark:border-gray-600">
                    <Button variant="outline" asChild>
                      <Link to={`/update/` + user._id}>Edit</Link>
                    </Button>
                    <Button
                      onClick={() => deleteUser(user._id)}
                      variant="secondary"
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default User;
