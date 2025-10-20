import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {

  const [error, setError] = useState("");
  const{signIn} = use(AuthContext)

  const location = useLocation();
  const navigate = useNavigate();
  // console.log(location);

  const handleLogin = (e)=>{
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log(email, password);
    signIn(email, password)
    .then(result =>{
      // console.log(result.user);
    })

    navigate(`${location.state? location.state : "/"}`)
     .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // alert(errorMessage, errorCode)
    setError(errorCode);
  });

  }
    return (
       <div className='flex justify-center'>
         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
            <h2 className='text-2xl text-center font-semibold'>Login your accountt</h2>
      <form onSubmit={handleLogin} className="card-body">
        <fieldset className="fieldset">
          {/* email */}
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" required />
          {/* password */}
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" required />
          <div><a className="link link-hover">Forgot password?</a></div>
           
           {
            error && <p className='text-red-400 text-xl'>{error}</p>
           }
          <button className="btn btn-neutral mt-4">Login</button>
            <p className='font-semibold text-center pt-5'>Don't have an account? <Link className='text-secondary' to="/auth/register">Register</Link> </p>
        </fieldset>
      </form>
    </div>
       </div>
    );
};

export default Login;