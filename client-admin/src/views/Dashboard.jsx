import React from 'react'
import '../views/dashboard.css'
import {Link} from 'react-router-dom'
import {Outlet, useNavigate} from 'react-router-dom';
import Swal from 'sweetalert2';
function Dashboard() {
  const navigate = useNavigate();
  const HandleLogout = (e) => {
    e.preventDefault();
    localStorage.clear();
    navigate("/login");
    Swal.fire({
      title: "LOG OUT!",
      text: "Youve been out",
      icon: "success",
    });
  };
  return (
    <section id="dashboard">
    <div className="container">
      <div className="navigation">
        <ul>
          <li>
            <Link to={'/'}>
              <span className="icon">
                <ion-icon name="restaurant-outline"></ion-icon>
              </span>
              <span className="title">Shiro Sushi</span>
            </Link>
          </li>

          <li>
            <Link to={'/'}>
              <span className="icon">
                <ion-icon name="home-outline"></ion-icon>
              </span>
              <span className="title">Home</span>
            </Link>
          </li>
          <li>
            <Link to={'/CategoryList'}>
              <span className="icon">
              <ion-icon name="albums"></ion-icon>
              </span>
              <span className="title">Category List</span>
            </Link>
          </li>
          <li>
            <Link to={'/AddFood'}>
              <span className="icon">
                <ion-icon name="add-circle-outline"></ion-icon>
              </span>
              <span className="title">Add New Food</span>
            </Link>
          </li>
          <li>
          <Link to={'/AddAdmin'}>
              <span className="icon">
              <ion-icon name="person-add"></ion-icon>
              </span>
              <span className="title">Add New Admin</span>
            </Link>
          </li>

          <li>
            <a href="/" onClick={HandleLogout}>
              <span className="icon">
                <ion-icon name="log-out-outline"></ion-icon>
              </span>
              <span className="title">Sign Out</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="main">
        <div className="topbar">
          <div className="toggle">
            <ion-icon name="menu-outline"></ion-icon>
          </div>

          <div className="profile-user">
            <p>Hello Admin</p>
          </div>
        </div>
        <Outlet></Outlet>
      </div>
    </div>
  </section>
  )
}

export default Dashboard