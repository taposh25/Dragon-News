import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {

  const [nameError, setNameError] = useState("");

const{createUser, setUser, updateUser} = use(AuthContext);

const navigate = useNavigate();

  const handleRegister = (e) =>{
    e.preventDefault();
    // console.log(e.target);

    const name = e.target.name.value;

    if(name.length <5 ){
      setNameError('Name should be more than five character');
      return;
    }
    else{
      setNameError("")
    }
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    // console.log(name, photo, email, password);
    createUser(email, password)
    .then(result =>{
    //  console.log(result.user)
      setUser(result);

     updateUser({displayname: name, photoURL: photo})
     .then(()=>{
       setUser({...result, displayname: name, photoURL: photo});
       navigate("/");
     })
    
     .catch((error) => {
     console.log(error);
     setUser(result);
});

     
    })
     .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage, errorCode)
    
  });

  }
    return (
          <div className='flex justify-center'>
         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
            <h2 className='text-2xl text-center font-semibold'>Register your accountt</h2>
      <form onSubmit={handleRegister} className="card-body">
        <fieldset className="fieldset">
            {/* name */}
          <label className="label">Name</label>
          <input type="name" name='name' className="input" placeholder="Name" />

          {
            nameError && <p className='text-red-400 text-xl'>{nameError}</p>
          }
          {/* photo url */}
           <label className="label">photo url</label>
          <input type="photo url" name='photo' className="input" placeholder="Photo URL" />
          {/* email */}
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          {/* password */}
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          
        
          <button type='submit' className="btn btn-neutral mt-4">Register</button>
            <p className='font-semibold text-center pt-5'>Already have an account? <Link className='text-secondary' to="/auth/login">Login</Link> </p>
        </fieldset>
      </form>
    </div>
       </div>
    );
};

export default Register;