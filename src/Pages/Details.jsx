import React, { use } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { MdSecurityUpdateGood } from "react-icons/md";
import { updateProfile } from "firebase/auth";
import { auth } from "../firebase.init";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";
import { FaUserCircle } from "react-icons/fa";

const Details = () => {
  const { user, setUser } = use(AuthContext);

  const handleChange = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const photo = event.target.photo.value;

    updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    }).then(() => {
        return auth.currentUser.reload().then(()=>{
            setUser({...auth.currentUser})
            toast.success('Profile Updated Successfully!')
        })
    })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <>
      <Helmet>
        <title>Profile | Eventure</title>
      </Helmet>
      <div className="overflow-hidden w-11/12 md:w-10/12 mx-auto flex flex-col md:flex-row justify-center items-center gap-14 md:gap-20 text-center pt-16 pb-28">
        {user.photoURL ? (
          <img
            data-aos="fade-right"
            className="w-65 h-65 md:w-80 md:h-80 object-cover rounded-full"
            src={user.photoURL}
            alt=""
          />
        ) : (
          <FaUserCircle className="w-65 h-65 md:w-80 md:h-80 object-cover rounded-full text-primary" />
        )}

        <div data-aos="fade-left" className="space-y-4">
          <p className="text-lg text-gray-600">Profile Details</p>
          <p className="text-5xl text-primary font-bold cinzel">
            {user.displayName}
          </p>
          <p className="text-xl sm:text-2xl text-primary font-semibold">
            {user.email}
          </p>
          <p className="text-primary text-sm sm:text-base break-all max-w-xl">
            Photo URL: {user.photoURL ? user.photoURL : "N/A"}
          </p>

          <div className="mt-8 flex justify-center gap-4 items-center">
            <button className="flex items-center gap-2 btn bg-white rounded-4xl border-2 border-primary text-primary">
              <span>Phone: </span>
              <span>{user.phoneNumber ? user.phoneNumber : "N/A"}</span>
            </button>
            <button className="flex items-center gap-2 btn bg-primary rounded-4xl border-2 border-primary text-white">
              <span>Email Varified: </span>
              <span>{user.emailVerified ? "Yes" : "No"}</span>
            </button>
          </div>
        </div>
      </div>

      <form
        data-aos="fade-up"
        onSubmit={handleChange}
        className="mb-28 card bg-base-100 mx-auto w-full max-w-xl shrink-0  p-8 sm:transform sm:scale-105 shadow-primary shadow-2xl rounded-3xl"
      >
        <h1 className="text-5xl text-primary text-center">Update Profile!</h1>
        <div className="card-body">
          <fieldset className="fieldset flex-col flex items-center">
            {/* <label className="label">Name</label> */}
            <input
              required
              name="name"
              type="text"
              className="input"
              placeholder="New Name"
            />
            {/* <label className="label">Photo URL</label> */}
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="New Photo URL"
            />
            <button
              type="submit"
              className="btn-wide mt-3 justify-center relative inline-flex items-center px-8 py-1 overflow-hidden text-base font-medium text-primary border-3 border-primary rounded-sm hover:text-white group hover:bg-gray-50 group cursor-pointer"
            >
              <span className="absolute left-0 block w-full h-0 transition-all bg-primary opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
              <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:-translate-x-14 ease">
                <MdSecurityUpdateGood size={25} />
              </span>
              <span className="relative">Update</span>
            </button>
          </fieldset>
        </div>
      </form>
    </>
  );
};

export default Details;
