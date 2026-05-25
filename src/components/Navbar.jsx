import { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showMenu, setShowMenu] = useState(false);
  const [token, setToken] = useState(true);

  // safe check for assets
  const logo = assets?.logo || "";
  const profilePic = assets?.profile_pic || "";
  const dropdownIcon = assets?.dropdown_icon || "";

  const isActive = (path) => {
    if (path === "/doctors" && location.pathname.startsWith("/doctors")) {
      return true;
    }
    return location.pathname === path;
  };

  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-400">

      {/* LOGO */}
      {logo ? (
        <img
          src={logo}
          alt="logo"
          className="w-44 cursor-pointer"
          onClick={() => navigate("/")}
        />
      ) : (
        <h2 className="text-xl font-bold cursor-pointer" onClick={() => navigate("/")}>
          LOGO
        </h2>
      )}

      {/* NAV LINKS */}
      <ul className="hidden md:flex items-center gap-5 font-medium">

        <NavLink to="/" className="flex flex-col items-center">
          <li className="py-1">Home</li>
          <hr
            className={`h-0.5 w-3/5 bg-primary ${
              isActive("/") ? "block" : "hidden"
            }`}
          />
        </NavLink>

        <NavLink to="/doctors" className="flex flex-col items-center">
          <li className="py-1">All Doctors</li>
          <hr
            className={`h-0.5 w-3/5 bg-primary ${
              isActive("/doctors") ? "block" : "hidden"
            }`}
          />
        </NavLink>

        <NavLink to="/about" className="flex flex-col items-center">
          <li className="py-1">About</li>
          <hr
            className={`h-0.5 w-3/5 bg-primary ${
              isActive("/about") ? "block" : "hidden"
            }`}
          />
        </NavLink>

        <NavLink to="/contact" className="flex flex-col items-center">
          <li className="py-1">Contact</li>
          <hr
            className={`h-0.5 w-3/5 bg-primary ${
              isActive("/contact") ? "block" : "hidden"
            }`}
          />
        </NavLink>

      </ul>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">
        {!token ? (
          <button
            onClick={() => navigate("/login")}
            className="bg-primary text-white px-5 py-2 rounded-full font-light hidden md:block"
          >
            Create account
          </button>
        ) : (
          <div className="relative">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setShowMenu(!showMenu)}
            >
              {profilePic ? (
                <img
                  className="w-8 rounded-full"
                  src={profilePic}
                  alt="profile"
                />
              ) : (
                <div className="w-8 h-8 bg-gray-300 rounded-full" />
              )}

              {dropdownIcon ? (
                <img
                  className="w-2.5"
                  src={dropdownIcon}
                  alt="dropdown"
                />
              ) : (
                <span>▼</span>
              )}
            </div>

            {showMenu && (
              <div className="absolute top-10 right-0 bg-white shadow-lg rounded-md py-2 w-32 z-50">
                <p
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => navigate("/my-profile")}
                >
                  Profile
                </p>
                <p
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => navigate("/my-appointments")}
                >
                  Appointments
                </p>
                <p
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setToken(false)}
                >
                  Logout
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;