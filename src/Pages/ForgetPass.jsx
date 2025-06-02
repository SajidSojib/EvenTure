import React, { use } from 'react';
import { useLocation } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { MdOutlinePublishedWithChanges } from "react-icons/md";
import { toast } from 'react-toastify';

const ForgetPass = () => {
    const mailState=useLocation();
    const mail=mailState.state.email;
    console.log(mail);
    const {resetPassword}=use(AuthContext);
    const handleSubmit=(e)=>{
        e.preventDefault();
        // mail || mail=e.target.email.value;
        resetPassword(mail)
        .then(()=>{
            toast.success('Check your email for reset password link')
            window.location.href = "https://mail.google.com/mail/u/0/#inbox";
        }).catch(err=>console.log(err))
    }
    return (
      <div
        data-aos="zoom-in"
        className="w-11/12 mb-20 lg:mb-0 md:w-10/12 mx-auto flex flex-col lg:flex-row justify-center gap-18 items-center"
      >
        <img className="max-w-md" src="/forget-pass.svg" alt="" />
        <div className=" min-h-[calc(100vh-250px)] flex items-center justify-center">
          <form
            onSubmit={handleSubmit}
            className="card bg-base-100 w-full max-w-sm shrink-0 shadow-primary shadow-2xl p-8 sm:transform sm:scale-105 rounded-3xl"
          >
            <h1 className="text-5xl text-primary">Forget Password!</h1>
            <div className="card-body">
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input"
                  placeholder="Email"
                  defaultValue={mail}
                />

                {/* login btn */}
                  <button
                    type="submit"
                    className="mt-3 justify-center relative inline-flex items-center px-8 py-1 overflow-hidden text-base font-medium text-primary border-3 border-primary rounded-sm hover:text-white group hover:bg-gray-50 group cursor-pointer"
                  >
                    <span className="absolute left-0 block w-full h-0 transition-all bg-primary opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
                    <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:-translate-x-8 ease">
                      <MdOutlinePublishedWithChanges size={25} />
                    </span>
                    <span className="relative">Reset Password</span>
                  </button>
              </fieldset>
            </div>
          </form>
        </div>
      </div>
    );
};

export default ForgetPass;