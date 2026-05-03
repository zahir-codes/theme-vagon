import React from 'react'
import {Link} from "react-router-dom"

const Header = () => {
  return (
    <div className="row">
        <div className="col-sm-12 mx-auto">
            <div className="row">
                <div className="col-sm-1 fs-4 pt-2 fw-bold">Launch</div>
                <div className="col-sm-11 mx-auto">
                    {/* menu start */}
                    <nav className="navbar ms-4 navbar-expand-lg">
  <div className="container-fluid">
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link ps-3" to="/features">
            Features
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link ps-3" to="/pricing">
            Pricing
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link ps-3" to="/about">
            About
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link ps-3" to="/contact">
            Contact
          </Link>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <button className="btn btn-outline-secondary rounded-5 signinbtn px-3" type="submit">
          Sign in
        </button>
        <button className="btn btn-outline-light bg-primary rounded-5 px-4 ms-1" type="submit">
          Register
        </button>
      </form>
    </div>
  </div>
</nav>

                    {/* menu end */}
                </div>
                {/* <div className="col-sm-2 mx-auto"></div> */}
            </div>
        </div>
    </div>
  )
}

export default Header
