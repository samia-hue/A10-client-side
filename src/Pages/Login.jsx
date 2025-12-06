import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import React, { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { auth } from "../firebase/firebase.config";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {


  const [error, setError] = useState("");
  const [ showPassword, setShowPassword] = useState(false)
  
  const emailRef = useRef();
  const location = useLocation();
  const nevigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);

    setError("");

    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);

        nevigate(`${location.state ? location.state : '/'}`)
      })
      .catch((error) => {
        setError(error.message);
      });


      signInWithEmailAndPassword(email, password).then(
      result =>{
        const user = result.user;
        alert("User SignIn", user)
        

      }
    ).cath((error) => {
      const errorCode = error.code;
      setError(errorCode)
    })
  };

  const handleForgetPassword = (e) => {
    e.preventDefault();
    // console.log("forgot password clicked", emailRef.current)

    const email = emailRef.current.value;
    console.log("forgot password", email);
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("please check your email");
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  const handleTooglePassword = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">
          Login your Account
        </h2>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
            {/* email */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              required
            />

            {/* password */}
            <label className="label">Password</label>
            <div className="relative">
              <input
                name="password"
                type="password"
                className="input"
                placeholder="Password"
                required
              />
              <button
                onClick={handleTooglePassword}
                className="absolute flex items-center justify-center   top-3 right-6"
              >
                {" "}
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <div onClick={handleForgetPassword}>
              <a className="link link-hover">Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-neutral mt-4">
              Login
            </button>

            <p className="text-center font-semibold p-2 ">
              Don't have an account?{" "}
              <Link to="/register" className="text-secondary ">
                Register
              </Link>{" "}
            </p>
          </fieldset>

          {error && <p className="text-red-500">{error} </p>}
        </form>
      </div>
    </div>
  );
};

export default Login;
