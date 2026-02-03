import React from 'react'
import logo from '../images/logo.png'
import { Link } from 'react-router-dom';
import { apiBaseUrl } from '../helper';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {

 const [Username, setUsername] = React.useState("");
 const [Name, setName] = React.useState("");
 const [Email, setEmail] = React.useState("");
 const [Password, setPassword] = React.useState("");
 

 const navigate = useNavigate();
 const submitform = (e) => {
    e.preventDefault();
    fetch(apiBaseUrl+'/signup',{
      method:"POST",
      mode:"cors",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        username: Username,
        name: Name,
        email: Email,
        password: Password
      })
    }).then(res=>res.json()).then(data=>{
      if(data.success) {
      navigate('/login');
      }
      else{
        toast.error(data.message);
      }
    })
 }
  return (
    <div className="flex items-center justify-center h-screen">
      <form onSubmit={submitform} className="w-full max-w-sm px-[10px] flex flex-col items-center justify-center gap-2">
        
        <img
          className="w-[150px] object-cover mb-8"
          src={logo}
          alt="Logo"
        />

        <div className="inputBox w-full">
          <input onChange={(e)=>{setUsername(e.target.value)}} value={Username}
            type="text"
            placeholder="Username"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="inputBox w-full">
          <input onChange={(e)=>{setName(e.target.value)}} value={Name}
            type="text"
            placeholder="Name"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="inputBox w-full">
          <input onChange={(e)=>{setEmail(e.target.value)}} value={Email} 
            type="email"
            placeholder="Email"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="inputBox w-full">
          <input onChange={(e)=>{setPassword(e.target.value)}} value={Password}
            type="password"
            placeholder="Password"
            required
            className="w-full border p-2 rounded"
          />
        </div>
        <p className='text-[14px] text-[gray] self-start'>Already have an account <Link to="/login" className='text-[#3797EF]'>Login</Link></p>
        <button className="btnNormal w-full mt-0 " type="submit"> Sign Up
        </button>

      </form>
    </div>
  )
}

export default SignUp
