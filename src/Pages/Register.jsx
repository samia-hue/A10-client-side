import { createUserWithEmailAndPassword,  sendEmailVerification,  updateProfile } from 'firebase/auth';
import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { auth } from '../firebase/firebase.config';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';





const Register = () => {

    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const [ showPassword, setShowPassword] = useState(false)

    const handleOnSubmit = (e)=>{
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        const photo = form.photo.value;
        console.log(email, name, password)


      
    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("after create a new user", result.user);

        setSuccess(true);
        e.target.reset();

        // update user profile
        const profile = {
          displayName : name,
          photoURL :photo,
        }
        updateProfile(result.user, profile).then(()=>{}).catch(error =>{
          setError(error.message)
        })

        // send verification email
        sendEmailVerification(result.user).then(() =>{
          toast.info("Please login to your email and verify email");
          navigate("/login")
        })

      })
      .catch((error) => {
        setError(error.message);
        toast.error(error.message)
      });

    }

    const handleTooglePassword = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };




    return (
         <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">
          Register Now!
        </h2>
        <form onSubmit={handleOnSubmit} className="card-body">
          <fieldset className="fieldset">


            {/*Name  */}
             <label className="label">Name</label>
            <input name='name' type="text" className="input" placeholder="Your Name" required />


            {/* photo url */}
            <label className="label">Photo URL</label>
            <input name='photo' type="text" className="input" placeholder="Photo URL" required />



            {/* email */}
            <label className="label">Email</label>
            <input name='email' type="email" className="input" placeholder="Email" required />

            {/* password */}

            <label className="label">Password</label>
            <div className='relative'>
                
                <input name='password'  type={showPassword ? "text" : "password"} className="input " placeholder="Password" required/>

                <button
                    onClick={handleTooglePassword}
                    className="absolute flex items-center justify-center   top-3 right-6"
                  >
                    {" "}
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
            </div>
            
            <button type='submit' className="btn btn-neutral mt-4">Register</button>

              <p className="text-center font-semibold p-2.5 ">
               Already have an account?{" "}
                <Link to="/login" className="text-secondary ">
                  Login
                </Link>{" "}
              </p>
            
          </fieldset>
          {success && (
                <p className="text-green-800"> Account Created Successfully</p>
              )}

                {error && <p className="text-red-800"> {error} </p>}
        </form>
      </div>
      
    </div>
    );
};

export default Register;