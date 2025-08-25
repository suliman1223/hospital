import React from 'react'
import '../css/Navbar.css'
import { Link } from 'react-router-dom'
function Navbar() { 
  return (
    <div className="Navbar">
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#"><img src="/images/HospitalLogo.png" alt="Hospital Logo" height={60} width={60}/></a>
    <a className="navbar-brand" href="#"><h1 className="h1">BUNER HOSPITAL</h1></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
       <Link className="nav-link active" aria-current="page" to="/"><h2 className='h2'>Home</h2></Link>
        </li>
        <li className="nav-item">
            <Link className="nav-link" to="/firstAid"><h2 className='h2'>First Aid</h2></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/blood-group"><h2 className='h2'>Blood Group</h2></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/medicine"><h2 className='h2'>Medicine</h2></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/doctors"><h2 className='h2'>Doctors</h2></Link>
        </li>
       
        <li className="nav-item">
          <Link className="nav-link" to="/contact"><h2 className='h2'>Contact</h2></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/welfare"><h2 className='h2'>Welfare</h2></Link>
        </li>
      </ul>
    
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar
