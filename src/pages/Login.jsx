import React from 'react'
import logo from '../images/logo.png'
import { Link } from 'react-router-dom';
import { apiBaseUrl } from '../helper';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';


const Login = () => {

 
 const [Email, setEmail] = React.useState("");
 const [Password, setPassword] = React.useState("");
 const navigate = useNavigate();

 const submitform = (e) => {
    e.preventDefault();
    fetch(apiBaseUrl+'/login',{
      method:"POST",
      mode:"cors",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: Email,
        password: Password
      })
    }).then(res=>res.json()).then(data=>{
      if(data.success) {
        localStorage.setItem('token',data.token);
        localStorage.setItem('userId',data.userId);
       navigate('/');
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
        <p className='text-[14px] text-[gray] self-start'>Don't have an account <Link to="/signup" className='text-[#3797EF]'>Sign Up</Link></p>
        <button className="btnNormal w-full mt-0 " type="submit"> Login
        </button>

      </form>
    </div>
  )
}

export default Login
