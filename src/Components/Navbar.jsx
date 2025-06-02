import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from "react-router";
import { Spin as Hamburger } from "hamburger-react";
import { IoLogInSharp } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { use } from 'react';
import { AuthContext } from '../Provider/AuthProvider';

const Navbar = () => {
  const [isOpen, setOpen] = useState(false);
  const {user, signOutUser}=use(AuthContext);
  const navigate=useNavigate();
  
  
  return (
    <div className="border-b-3 border-[#5aa48d] overflow-hidden">
      <nav className="navbar justify-between bg-base-100 items-center w-11/12 lg:w-10/12 mx-auto">
        {/* nav title */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logoRound.jpeg"
            alt="nav logo"
            className="w-10 rounded-full border-0"
          />
          <h1 className="hidden sm:block text-3xl cinzel font-bold text-[#5aa48d]">
            Eventure
          </h1>
        </Link>

        {/* nav links */}
        <div className="hidden lg:block">
          <ul className="menu menu-horizontal space-x-2 px-1">
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-lg border-b-5 border-[#5aa48d]" : "text-lg"
                }
                to={"/"}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-lg border-b-5 border-[#5aa48d]" : "text-lg"
                }
                to={"/profile"}
              >
                My Profile
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-lg border-b-5 border-[#5aa48d]" : "text-lg"
                }
                to={"/upgrade"}
              >
                Upgrade
              </NavLink>
            </li>
          </ul>
        </div>

        {/* nav button */}
        <div>
          <div className="cursor-pointer flex items-center gap-2">
            {user?.photoURL ? (
              <div className='tooltip tooltip-left tooltip-primary' data-tip={user?.displayName}>
                <img
                  onClick={() => navigate("/profile")}
                  className="w-10 h-10 p-1 rounded-full ring-2 ring-gray-300"
                  src={user?.photoURL}
                  alt=""
                />
              </div>
            ) : (
              <FaUserCircle onClick={() => navigate("/profile")} size={38} color="#5aa48d" />
            )}

            <Link to={user ? "" : "/login"}>
              <button
                onClick={user ? signOutUser : () => {}}
                className="relative inline-flex items-center px-8 py-1 overflow-hidden text-lg font-medium text-primary border-3 border-primary rounded-full hover:text-white group hover:bg-gray-50 group cursor-pointer"
              >
                <span className="absolute left-0 block w-full h-0 transition-all bg-primary opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
                <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-2 ease">
                  <IoLogInSharp size={25} />
                </span>
                <span className="relative">{user ? "Logout" : "Login"}</span>
              </button>
            </Link>
            <div className="lg:hidden flex gap-2 items-center justify-center">
              <Hamburger toggled={isOpen} toggle={setOpen} color="#5aa48d" />
            </div>
          </div>

          <ul
            tabIndex={0}
            className={`menu menu-sm dropdown-content bg-base-100 rounded-box z-1 w-52 py-2 px-0 shadow absolute new:hidden  duration-250 right-0 ${
              isOpen ? "top-16 opacity-100" : "-top-64 opacity-0"
            }`}
          >
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-lg mx-auto border-b-3 border-[#5aa48d]"
                    : "mx-auto text-lg"
                }
                to={"/"}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-lg mx-auto border-b-3 border-[#5aa48d]"
                    : "text-lg mx-auto"
                }
                to={"/profile"}
              >
                My Profile
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-lg mx-auto border-b-3 border-[#5aa48d]"
                    : "text-lg mx-auto"
                }
                to={"/upgrade"}
              >
                Upgrade
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;