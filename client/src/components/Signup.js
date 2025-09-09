import { Link, useNavigate } from "react-router-dom"
import API from "../Api"
import { useState } from "react"


export default function Signup() {

const[data,setData]=useState({firstName:"",lastName:"",email:"",password:""});

 const[errors,setErrors]=useState("");
 const navigate=useNavigate();
 const handleChange=(e)=>{
    setData(prev=>({...prev,[e.target.name]:e.target.value}))
 }
  
 const handleSubmit=async(e)=>{
    e.preventDefault()

    setErrors('')
    try{
        await API.post('/api/users',data);
        navigate('/login')
    }
    catch(err){
    const msg=err?.response?.data || err?.response?.message || 'signup failed'
    setErrors(typeof msg==='string'?msg:'signup failed')
 }
 }


  return (
    <div className='container py-5'>  
      <div className='row justify-content-center'>
        <div className='col-12 col-sm-10 col-md-8 col-lg-6'>
            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <h3 className="mb-4 text-center">Create Account</h3>
                    {errors && <div className="alert alert-danger">{errors}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">First Name</label>
                                <input className="form-control" name="firstName" type="text" placeholder="enter firstname" required onChange={handleChange}></input>
                            </div>
                            <div className="col-md-6 mb-3 mt-2">
                                <label>Last Name</label>
                                <input className="form-control" name="lastName" type="text" placeholder="enter lastname" required  onChange={handleChange}></input>
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input className="form-control" name="email" type="email" placeholder="enter email" required onChange={handleChange}></input>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input className="form-control" name="password" type="password" placeholder="enter password" required onChange={handleChange}></input>
                        </div>
                        <button type="submit" className="btn btn-dark w-100">Sign Up</button>
                    </form>
                    <div className="text-center mt-3">
                        <span>Already having an Account?</span>
                        <Link to='/login'>Sign In</Link>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

