
// Import React library
import React from "react";

// Import useForm hook from React Hook Form
// useForm() is used to manage form inputs and form submission
import { useForm } from "react-hook-form";

// Import useNavigate hook from React Router
// useNavigate() is used to navigate from one page to another
import { useNavigate } from "react-router-dom";

// Create Login functional component
function Login() {

  // useForm() provides three methods
  // register - Connects input fields to React Hook Form
  // handleSubmit - Handles form submission and validation
  // reset - Clears the form fields
  let { register, handleSubmit, reset } = useForm();

  // Create navigate function to move between pages
  let navigate = useNavigate();

  // Create loginLogics function
  // loginData contains the entered email and password
  let loginLogics = (loginData) => {

    // Get registered users from localStorage
    // JSON.parse() converts JSON string into JavaScript array
    // || [] creates an empty array if no users are available
    const registeredUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    // Check whether entered email and password
    // match with any registered user
    // find() returns the matching user if available
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    // Check whether valid user is found or not
    if (validUser) {

      // Store logged-in user details in localStorage
      // JSON.stringify() converts object into JSON string
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      // Navigate to Veg page after successful login
      navigate("/veg");

      // Refresh the page
      window.location.reload();

    } else {

      // Display error message if login details are incorrect
      alert("Login Failed! Please check your email and password.");

    }
  };

  // Return JSX code to display Login form
  return (

    // Form submission is handled by handleSubmit()
    // loginLogics function executes after successful validation
    <>

      <form onSubmit={handleSubmit(loginLogics)}>

        {/* Email input field */}
        <input
          type="email"
          placeholder="Email"

          // Register email input with React Hook Form
          // required: true makes this field mandatory
          {...register("email", { required: true })}
        />

        {/* Password input field */}
        <input
          type="password"
          placeholder="Password"

          // Register password input with React Hook Form
          // required: true makes this field mandatory
          {...register("password", { required: true })}
        />

        {/* Submit button to perform Login */}
        <button type="submit">
          Login
        </button>

      </form>

    </>
  );
}

// Export Login component so it can be used in App.jsx
export default Login;
