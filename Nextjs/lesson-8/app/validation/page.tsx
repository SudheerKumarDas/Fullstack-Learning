"use client";
import { z } from "zod";

const userSchema = z.object({
    name: z.string().min(3, "Name must have at least 3 characters"),
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Password must have at least 8 characters"),
})

const ZodValidation = () => {
    function validateUser(){
        const user = {
            name: "Sam",
            email: "samratgmail.com",
            password: "12345678",
        }

        const result = userSchema.safeParse(user);

        if(!result.success){
            console.log(result.error.issues);
            return;
        }
        console.log("valid user: ", result.data);
    }
  return (
    <button onClick={validateUser}>
        validate user
    </button>
  )
}

export default ZodValidation