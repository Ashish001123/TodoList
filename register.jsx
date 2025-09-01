
import React from "react";
import "../components/register.css"
function Register(props) {
  return (
    <div>
      <h2>{props.isRegistered ? "Login" : "Register"}</h2>
      <form>
        <input type="text" placeholder="Username" required />
        <input type="password" placeholder="Password" required />
        {props.isRegistered === false && (
            <input type="password" placeholder="Confirm Password" required />
        ) }
        <button type="submit">
            {props.isRegistered ? "Login" : "Register"}
        </button>
      </form>
    </div>
  );
}
export default Register;
