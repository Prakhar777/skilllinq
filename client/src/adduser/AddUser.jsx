import React from "react";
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
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
const API = import.meta.env.VITE_API_URL;
const AddUser = () => {
  const users = {
    name: "",
    email: "",
    address: "",
  };
  const [user, setUser] = useState(users);
  const navigate = useNavigate();
  const inputHandler = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setUser({ ...user, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    await axios
      .post(`${API}/api/user`, user)
      //.post("http://localhost:8000/api/test", user)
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
            <CardTitle>Add New user</CardTitle>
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
              id="email"
              onChange={inputHandler}
            />
            <p className="leading-7 [&:not(:first-child)]:mt-6">Address</p>
            <Input
              type="text"
              placeholder="address"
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

export default AddUser;
