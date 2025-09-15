import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import User from "./getuser/User.jsx";
import AddUser from "./adduser/addUser.jsx";
import UpdateUser from "./updateUser/updateUser.jsx";
function App() {
  const route = createBrowserRouter([
    {
      path: "/",
      element: <User />,
    },
    {
      path: "/add",
      element: <AddUser />,
    },
    {
      path: "/update/:id",
      element: <UpdateUser />,
    },
  ]);
  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  );
}

export default App;
