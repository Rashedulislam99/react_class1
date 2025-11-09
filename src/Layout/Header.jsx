
import React from 'react'

const Header = () => {
  return (
    <>
    <nav
  className="navbar navbar-expand-lg navbar-dark"
  style={{
    background: "linear-gradient(90deg, #000000ff, #9b8c94ff)", // orange-pink gradient
  }}
>
  <div className="container-fluid">
    <a className="navbar-brand fw-bold" href="#">
      MyBrand
    </a>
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
          <a
            className="nav-link active"
            aria-current="page"
            href="#"
            style={{ color: "#fff" }}
          >
            Home
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#" style={{ color: "#fff" }}>
            Link
          </a>
        </li>
        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="navbarDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style={{ color: "#fff" }}
          >
            Dropdown
          </a>
          <ul
            className="dropdown-menu"
            aria-labelledby="navbarDropdown"
            style={{
              background: "linear-gradient(180deg, #221e1cff, #caa7b8ff)",
            }}
          >
            <li>
              <a className="dropdown-item text-white" href="#">
                Action
              </a>
            </li>
            <li>
              <a className="dropdown-item text-white" href="#">
                Another action
              </a>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <a className="dropdown-item text-white" href="#">
                Something else here
              </a>
            </li>
          </ul>
        </li>
        <li className="nav-item">
          <a
            className="nav-link disabled"
            href="#"
            tabIndex={-1}
            aria-disabled="true"
            style={{ color: "#ddd" }}
          >
            Disabled
          </a>
        </li>
      </ul>
      <form className="d-flex">
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search"
          aria-label="Search"
        />
        <button className="btn btn-outline-light" type="submit">
          Search
        </button>
      </form>
    </div>
  </div>
</nav>

    
    
    
    
    
    
    
    
    </>
  )
}

export default Header