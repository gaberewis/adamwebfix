
import { Link } from "react-router-dom";
import { useState } from "react";

import Stl from "../css-pocket/navbars";
import { DashboardContext } from "../pages/Dashboard";

import {
  RiUserSettingsFill,
  RiAccountPinCircleFill,
  RiLogoutCircleRLine,
} from "react-icons/ri";

const Navbar = ({
  userId,
  isHome = false,
  logout,
  dashboard = false,
}) => {
  const user = DashboardContext()?.user || null;

  const [showItem, setShowItem] = useState(false);

  const toggleList = () => {
    setShowItem((pre) => !pre);
  };

  return (
    <Stl>
      <div className={`main ${dashboard ? "dashboard" : ""}`}>

        <div>
          <Link to="/">
            <img src="/logo.png" alt="colored-logo" />
            <span>AdamWebFix</span>
          </Link>
        </div>

        <div>
          {isHome && (
            <div className="contact">

              {userId ? (
                <Link to="/dashboard">Dashboard</Link>
              ) : (
                <Link to="/login">Login</Link>
              )}

              <Link
                to="/"
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                | Contact Us
              </Link>

            </div>
          )}

          {dashboard && (
            <div className="user-list">

              <div onClick={toggleList}>
                <span>Hi {user?.userName}</span>
                <RiAccountPinCircleFill size={25}  color="#2563EB" />
              </div>

              <div className={`hidden ${showItem ? "show-list" : ""}`}>
                <Link to={`/dashboard/edit-user/${user?.userId}`}>
                  <span onClick={()=> setShowItem(pre => !pre)}> 
                    Account <RiUserSettingsFill color="#2563EB" />
                  </span>
                </Link>

                <span className="logout" onClick={logout}>
                  Logout <RiLogoutCircleRLine  color="#2563EB"/>
                </span>
              </div>

            </div>
          )}
        </div>

      </div>
    </Stl>
  );
};

export default Navbar;
