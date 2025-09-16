import React, { useEffect } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
const API = import.meta.env.VITE_API_URL;
const UpdateUser = () => {
  const users = {
    name: "",
    email: "",
    address: "",
  };
  const [user, setUser] = useState(users);
  const navigate = useNavigate();
  const { id } = useParams();
  const inputHandler = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setUser({ ...user, [name]: value });
  };

  useEffect(() => {
    axios
      .get(`${API}/api/user/${id}`)
      //.get(`http://localhost:8000/api/user/${id}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  const submitForm = async (e) => {
    e.preventDefault();
    await axios
      .put(`${API}/api/update/user/${id}`, user)
      //.put(`http://localhost:8000/api/update/user/${id}`, user)
      .then((response) => {
        toast.success(response.data.message, { position: "top-right" });
        // console.log("User created successfully");
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <form className="container max-w-md mx-auto mt-5" onSubmit={submitForm}>
        <Card>
          <CardHeader>
            <CardTitle>Update user</CardTitle>
            <CardDescription>Card Description</CardDescription>
            <CardAction>
              <Link to="/">Go Back</Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="leading-7 [&:not(:first-child)]:mt-6">Name</p>
            <Input
              type="text"
              placeholder="Name"
              value={user.name}
              autoComplete="off"
              name="name"
              id="name"
              onChange={inputHandler}
            />
            <p className="leading-7 [&:not(:first-child)]:mt-6">Email</p>
            <Input
              type="email"
              placeholder="Email"
              autoComplete="off"
              name="email"
              value={user.email}
              id="email"
              onChange={inputHandler}
            />
            <p className="leading-7 [&:not(:first-child)]:mt-6">Address</p>
            <Input
              type="text"
              placeholder="address"
              value={user.address}
              autoComplete="off"
              name="address"
              id="address"
              onChange={inputHandler}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit">Submit</Button>
          </CardFooter>
        </Card>
      </form>
    </>
  );
};

export default UpdateUser;
