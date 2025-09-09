import { useState } from "react"
import {  Link, useNavigate } from "react-router-dom"
import API from "../Api";

export default function Login() {
  
  const[login,setLogin]=useState({email:"",password:""});

  const[error,setError]=useState("");
  const navigate=useNavigate();

  const handleChange=(e)=>{
    setLogin(prev=>({...prev,[e.target.name]:e.target.value}));
  }

  const handleSubmit= async(e)=>{
    e.preventDefault();

    setError('')
    try {
      const{data:res} = await API.post('/api/auth',login);
      localStorage.setItem('token',res.token)
      navigate('/main')
      
    } catch (err) {
      const msg=err?.response?.data || err?.response?.message || 'signin failed'
    setError(typeof msg==='string'?msg:'signin failed')
    }
  }




  return (
    <div className='container'>
      <div className='row justify-content-center mt-4'>
        <div className='col-12 col-sm-10 col-md-8 col-lg-6'>
            <div className='card'>
                <div className='card-body'>
                    <h3 className='text-center  mb-2'>Login Here</h3>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label className='form-label'>Email</label>
                            <input className='form-control mb-3' type='email' name='email' placeholder='enter email' required onChange={handleChange}></input>
                        </div>
                        <div>
                            <label className='form-label'>Password</label>
                            <input className='form-control mb-3' type='password' name='password' placeholder='enter password' required onChange={handleChange}></input>
                        </div>
                        <button type='submit' className='btn btn-dark w-100'>Sign In</button>

                    </form>
                    <div className="text-center mt-3">
                        <span>Not Registered ?</span>
                         <Link to='/signup'>Sign Up</Link> 
                    </div>
                </div>
            </div>
        </div>
      </div>
      
    </div>
  )
}
