"use client"
import { useState } from "react";

const Register = () => {
    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const [error,setError] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!email.includes("@")){
            setError("Please Enter a valid Email");
            return;
        }
        console.log(name,email,password);
    }
    
  return (
    <div className="min-h-screen flex justify-center items-center">
        <form onSubmit={handleSubmit}>

            <input 
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                className="border p-2 m-2"
            />

            <br />

            <input 
                type="text" 
                placeholder="Enter your email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className="border p-2 m-2"
            />

            { error && 
                <h1>{error}</h1>
            }
            <br />

            <input 
                type="text" 
                placeholder="Enter your password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className="border p-2 m-2"
            />
            <br />

            <button type="submit" className="border p-2 m-2 cursor-pointer">submit</button>
        </form>
    </div>
  )
}

export default Register;