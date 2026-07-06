import React, { useState } from "react";

const Signup = ({ setShowSignup }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    // Check if email already exists
    const existingUser = employees.find(
      (emp) => emp.email === email
    );

    if (existingUser) {
      alert("Email already registered!");
      return;
    }

    const newUser = {
      id: Date.now(),
      firstName: name,
      email: email,
      password: password,
      taskCounts: {
        active: 0,
        newTask: 0,
        completed: 0,
        failed: 0,
      },
      tasks: [],
    };

    employees.push(newUser);

    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );

    alert("Account Created Successfully!");

    setName("");
    setEmail("");
    setPassword("");

    // Login page pe wapas bhej do
    setShowSignup(false);
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 rounded-xl border-emerald-600 p-20">

        <h1 className="text-white text-3xl font-bold text-center mb-8">
          Create Account
        </h1>

        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center justify-center"
        >

          <input
            type="text"
            placeholder="Enter your name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 w-full"
          />

          <input
            type="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 mt-3 w-full"
          />

          <input
            type="password"
            placeholder="Enter password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 mt-3 w-full"
          />

          <button
            className="mt-7 text-white hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full"
          >
            Create Account
          </button>

        </form>

        <p className="text-gray-400 mt-5 text-center">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => setShowSignup(false)}
            className="text-emerald-400 hover:underline"
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
};

export default Signup;