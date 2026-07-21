'use client'
import React from 'react'
import { useState } from 'react'

const login = () => {
  const [value1, setValue1] = useState(""); 
  const [value2, setValue2] = useState("");

const change1 = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue1(e.target.value);
}

const change2 = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue2(e.target.value);
}
console.log(value1, value2)

  return (
    <div className="flex flex-col justify-center items-center h-screen">
        <form action="login" className="rounded-md border p-12">
        <h2 className="text-center">Login Page</h2>
            <label htmlFor="name">Name: </label> <br />
            <input type="text" id="name" name="name" value={value1} onChange={change1} className="border rounded-md  py-1 px-3 " />
            <br />
            <label htmlFor="password">Password: </label> <br />
            <input type="password" id="password"value={value2} onChange={change2}  name="password" className="border rounded-md  py-1 px-3 mb-2" />
            <br />
            <button className='ml-15 cursor-pointer border mt-4 px-8 py-1 rounded-md bg-green-600 hover:bg-green-700 hover:transform hover:translate-y-[-10px] transition-all hover:transition-all' type="submit">Login</button> 
        </form>
        <p>if you don&apos;t have an account, <a href="/register" className="text-blue-500 hover:underline">register here</a></p>
    </div>
  )
}
export const Values = {
  value1, 
  value2
}
export default login