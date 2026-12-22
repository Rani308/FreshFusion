
// Import React library
import React from "react";

// Import useForm hook from React Hook Form
// useForm() is used to manage form inputs and form submission
import { useForm } from "react-hook-form";

// Import useNavigate hook from React Router
// useNavigate() is used to navigate from one page to another
import { useNavigate } from "react-router-dom";

// Create Register functional component
function Register() {

  // useForm() provides three methods
  // register - Connects input fields to React Hook Form
  // handleSubmit - Handles form submission and validation
  // reset - Clears the form fields
  const { register, handleSubmit, reset } = useForm();

  // Create navigate function to move between pages
  let navigate = useNavigate();

  // Create registerLogics function
  // userdata contains the details entered by the user
  let registerLogics = (userdata) => {

    // Get existing registered users from localStorage
    // JSON.parse() converts JSON string into JavaScript array
    // || [] creates an empty array if no users are available
    let users =
      JSON.parse(localStorage.getItem("users")) || [];

    // Add new user details to the existing users array
    users.push(userdata);

    // Save updated users array in localStorage
    // JSON.stringify() converts JavaScript array into JSON string
    localStorage.setItem("users", JSON.stringify(users));

    // Display successful registration message
    alert("Registration successful!");

    // Navigate to Login page after registration
    navigate("/login");

    // Clear all form input fields
    reset();
  };

  // Return JSX code to display Registration form
  return (

    // Empty fragment used to group JSX elements
    <>

      {/* Form submission is handled by handleSubmit() */}
      {/* registerLogics function executes after validation */}
      <form onSubmit={handleSubmit(registerLogics)}>

        {/* User Name input field */}
        <input
          type="text"
          placeholder="Enter User name"

          // Register name input with React Hook Form
          // required: true makes this field mandatory
          {...register("name", { required: true })}
        />

        <br></br>

        {/* Password input field */}
        <input
          type="password"
          placeholder="Enter Password"

          // Register password input with React Hook Form
          {...register("password", { required: true })}
        />

        <br></br>

        {/* Email input field */}
        <input
          type="email"
          placeholder="Enter Email Address"

          // Register email input with React Hook Form
          {...register("email", { required: true })}
        />

        <br></br>

        {/* Phone Number input field */}
        <input
          type="number"
          placeholder="Phone Number"

          // Register phone input with React Hook Form
          {...register("phone", { required: true })}
        />

        <br></br>

        {/* Submit button to register the user */}
        <button type="submit">
          Register
        </button>

      </form>

    </>
  );
}

// Export Register component so it can be used in App.jsx
export default Register;
