import React from "react";

const login = () => {
  return (
    <div id="background" className="flex items-center justify-center flex-col h-screen ">
    
      <div className="flex flex-col h-[35%] w-[50%]  items-center border p-8 rounded-2xl bg-white/20  border-white/30 backdrop-blur-md shadow-xl relative text-white  gap-2">
      <h2 className=" text-2xl">Login</h2>
      <form action="login" className="mt-3">
        <label className="text-lg" htmlFor="name">Name</label> <br />
       
        <input className="px-2 border my-1.5 border-black rounded-md focus:outline-none" type="text" name="" id="" /> <br />
    
        <label className="text-lg" htmlFor="password">Password</label> <br />
        <input className="px-2 border my-1.5 border-black  rounded-md focus:outline-none" type="password" name="" id="" />
      </form>
    </div>
    </div>
  );
};

export default login;
