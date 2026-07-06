import React, { useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";

const App = () => {
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (loggedInUser) {
      setUser(loggedInUser.role);
      setLoggedInUserData(loggedInUser.data);
    }
  }, []);

  const handleLogin = (email, password) => {
    // Admin Login
    if (email === "admin@me.com" && password === "123") {
      setUser("admin");

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "admin",
        })
      );

      return;
    }

    // Employee Login
    const employees =
      JSON.parse(localStorage.getItem("employees")) || [];

    const employee = employees.find(
      (emp) =>
        emp.email === email &&
        emp.password === password
    );

    if (!employee) {
      alert("Invalid Credentials");
      return;
    }

    setUser("employee");
    setLoggedInUserData(employee);

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({
        role: "employee",
        data: employee,
      })
    );
  };

  return (
    <>
      {!user &&
        (showSignup ? (
          <Signup setShowSignup={setShowSignup} />
        ) : (
          <Login
            handleLogin={handleLogin}
            setShowSignup={setShowSignup}
          />
        ))}

      {user === "admin" && (
        <AdminDashboard changeUser={setUser} />
      )}

      {user === "employee" && (
        <EmployeeDashboard
          changeUser={setUser}
          data={loggedInUserData}
        />
      )}
    </>
  );
};

export default App;