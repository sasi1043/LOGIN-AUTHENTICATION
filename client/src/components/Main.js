import { useNavigate } from "react-router-dom"

export default function Main() {


  
  const navigate=useNavigate();
  function logout(){
    localStorage.removeItem('token');
    window.location.href='/login';

   navigate('/signup')
  }
  return (
      <div className="container py-5">
        <nav className="d-flex justify-content-between  align-items-center mb-4">
            <h3 className="m-0">Instagram</h3>
            <button className="btn btn-outline-danger" onClick={logout}>Logout</button>
        </nav>
        <div className="text-center">
            <h4>Welcome User</h4>
            {/* jwt-javascript web tokents */}
            <p className="text-muted">You are logged in. the page is protected by your JWt</p>
        </div>
      </div>
  )
}
