import React from "react";
import { FcGoogle } from "react-icons/fc";
import { SiGithub } from "react-icons/si";

const SocialLogin = () => {
  return (
    <div>
      <h1 className="font-bold ">Login With</h1>
      <div className="space-y-3">
        <button className="btn btn-outline btn-secondary w-full  ">
         <FcGoogle size={24} /> Login with Google
        </button>
        <button className="btn btn-outline btn-primary w-full ">
          <SiGithub size={24} /> Login with Github
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
